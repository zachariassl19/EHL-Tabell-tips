"""Run with Python, Playwright and local Chromium. Every request is intercepted."""
import json, copy, os, sys, datetime, re
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE=Path(__file__).resolve().parent
BASE=Path(sys.argv[1]).resolve() if len(sys.argv)>1 and not sys.argv[1].startswith('--') else HERE.parent
OLD=BASE!=HERE.parent
OUT=HERE.parent/'docs'/'bilder'
OUT.mkdir(parents=True,exist_ok=True)
TEAMS=['Frisk Asker','Lillehammer','Narvik Hockey','Nidaros Hockey','Ringerike','Stavanger Oilers','Stjernen Hockey','Storhamar','Vålerenga']
NOW='2026-12-16T09:00:00Z'
FUTURE='2027-03-12T21:00:00Z'
def data(admin=False):
    tasks=json.loads((HERE/'questions.json').read_text())
    games=json.loads((HERE/'fixtures.json').read_text())
    ids=[695546,852911,708282,770066,189962,220882,695363,708311,527810]
    for g in games:
        g.update(time=f"{g['start']//100:02d}:{g['start']%100:02d}",opponent=TEAMS[ids.index(g['opp'])])
    for t in tasks:
        if t['id']==23: t['deadline']='2026-12-26T17:00:00Z'
        t.update(is_open=t['id'] in [4,7,8,9,23],updated_at=NOW)
    picks=[dict(task_id=i,value=v,points=pts) for i,v,pts in [(24,13,0),(25,2,0),(26,'Ja',3),(27,'Nei',0),(9,'Spiller 1',0),(8,'Spiller 1',0)]]
    user=dict(name='Testadmin' if admin else 'Spiller A',slug='admin' if admin else 'test-a',is_admin=admin)
    players=[dict(id=i,name='Spiller '+str(i+1),kind='player',team=t,is_new_signing=True) for i,t in enumerate(TEAMS)]
    board=[dict(name='Spiller '+c,table=20-i,seasonOnly=10,seasonBonus=8,monthly=9,nm=0,easter=0,points=47-i,base=30-i,bonus=17,submitted=True) for i,c in enumerate('ABCDE')]
    tip=dict(table_tip=TEAMS,coach_pick='Ingen trener får sparken',points_pick='Spiller 1 — Frisk Asker',worst_pick='Spiller 2 — Lillehammer',positive_pick=TEAMS[3])
    return dict(user=user,settings=dict(season='2026/27',deadline='2026-12-10T11:24:00Z',nm_unlock_at=FUTURE,nm_deadline=None),serverNow=NOW,
        teams=TEAMS,people=players,tip=None if admin else tip,noCoach='Ingen trener får sparken',leaderboard=board,bonusTasks=tasks,bonusPicks=[] if admin else picks,monthlyFixtures=games,
        actual=dict(table_actual=TEAMS) if admin else None,scoring=dict(exact=3,oneOff=1,top3=2,perfectTop3=5,champBonus=3,coach=10,points=10,worst=8,positive=8,nm=20,playoffPoints=10,mvp=10,clubPoints=3,clubWorst=3,clubPlayoff=3,clubMvp=3),
        nmOpen=admin,nmBracket=dict(quarter_pairs=[],quarter_winners=[],semi_pairs=[],finalists=[],champion=''),nmBracketPick=None,resetRequests=[],live=dict(schedule='about:blank',statistics='about:blank',hockeylive='about:blank'))
class Case:
    def __init__(self,browser,w=390,admin=False,h=None,state=None):
        self.page=p=browser.new_page(viewport={'width':w,'height':h or (880 if w>=900 else 844)},timezone_id='Europe/Oslo',service_workers='block')
        self.errors=[];self.calls=[];self.mode='';self.held=[];self.state=state or data(admin)
        p.on('pageerror',lambda e:self.errors.append(str(e)))
        p.set_default_timeout(3500)
        p.route('**/*',self.route)
        p.clock.set_fixed_time(datetime.datetime.fromisoformat(NOW))
        p.add_init_script("""localStorage.setItem('ehlIntroAck:test-a','1');localStorage.setItem('ehlNmWelcome2027:test-a','1');""")
    def route(self,r):
        req=r.request; url=req.url
        if url.startswith('https://fixture.invalid/'):
            path=url.split('?',1)[0].split('/',3)[3] or 'index.html'
            f=(BASE/path).resolve()
            if not f.is_relative_to(BASE) or not f.is_file():return r.fulfill(status=404)
            # Mask identifying copy already present in the historical app.
            if path=='app.html':return r.fulfill(content_type='text/html; charset=utf-8',body=f.read_text().replace('Zacharias','arrangøren'))
            return r.fulfill(path=f)
        if '/functions/v1/ehl-' not in url:return r.abort()
        headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'POST, OPTIONS'}
        def reply(v,status=200):r.fulfill(json=v,headers=headers,status=status)
        if req.method=='OPTIONS':return reply({})
        d=self.state;b=req.post_data_json or {};a=b.get('action',url.split('/')[-1])
        self.calls.append(a)
        if a=='users':return reply(dict(users=[d['user']]))
        if a=='login':return reply(dict(token='test'))
        if a=='bootstrap':
            if self.mode=='offline':return r.abort()
            if self.mode=='badread':return reply({'bonusTasks':[]})
            if self.mode=='expired':return reply({'error':'Økten er utløpt'},401)
            return reply(d)
        if a=='save_bonus':
            if self.mode=='fail':return r.abort()
            if self.mode=='empty':return reply({})
            if self.mode=='closed':return reply({'error':'Fristen er ute'},403)
            def confirm():
                d['bonusPicks']=[v for v in d['bonusPicks'] if v['task_id']!=b['task_id']]+[dict(task_id=b['task_id'],value=b['value'],points=0)]
                reply(dict(ok=True))
            if self.mode=='hold':return self.held.append(confirm)
            return confirm()
        if a=='save_tips':d['tip'].update(b['tip']);return reply(dict(ok=True))
        if a=='save_nm_bracket':
            d['nmBracketPick']={k:b[k] for k in ['quarter_winners','finalists']}
            d['tip'].update(champion_pick=b['champion'],playoff_points_pick=b['playoff_points_pick'],mvp_pick=b['mvp_pick'])
            return reply(dict(ok=True))
        if a=='ehl-live-leaderboard':return reply(dict(leaderboard=d['leaderboard'],snapshot=NOW))
        if a=='ehl-admin-analytics':return reply(dict(lastSync={'ok':True,'finished_at':NOW},players=[],standings=[],newSignings=[],submissions=[],roleOptions=[]))
        if a=='ehl-provisional-table':return reply(dict(available=False))
        if a=='admin_draw_preview':return reply(dict(members=[dict(name='Spiller A',id='a')],rows=[dict(id=i,title='Testoppgave '+str(i+1),late=i>3) for i in range(8)] if b.get('user_id') else []))
        if a=='admin_status':return reply(dict(users=[]))
        if a=='admin_get_monthly_picks':return reply(dict(members=[],picks=[],rows=[]))
        if a=='easter_step':return reply(dict(stage=0,ok=True))
        return reply(dict(ok=True,users=[],rankings=[],players=[],goalies=[],available=False))
    def start(self,login=False):
        p=self.page
        if not login:p.add_init_script("if(!sessionStorage.started){localStorage.ehlToken='test';sessionStorage.started='1'}")
        p.goto('https://fixture.invalid/')
        if login:
            p.locator('#users button').first.click()
            p.fill('#pin','000000');p.press('#pin','Enter')
        p.wait_for_selector('#app:visible')
        p.wait_for_timeout(360)
        return p
    def tab(self,v):
        self.page.locator('#adminLink' if v=='admin' and not OLD else '.tab[data-view="'+v+'"]').click()
        self.page.wait_for_timeout(80)
    def shot(self,name):
        self.page.wait_for_timeout(100)
        self.page.screenshot(path=OUT/(name+'.jpg'),quality=84,animations='disabled')
    def close(self):
        self.page.close()
        assert not self.errors,self.errors
def pictures(b):
    for w in (390,1440):
        for admin in (False,True):
            c=Case(b,w,admin);p=c.start()
            for view in (['admin'] if admin else ['bonus','leaderboard','nm']):
                c.tab(view)
                if view=='bonus':
                    p.locator('.packTile').filter(has_text='Desember').first.click()
                if admin:
                    p.locator('#drawPlayer').select_option('a')
                    p.wait_for_selector('#drawState:has-text("4 åpne")')
                p.evaluate("window.scrollTo(0,0)")
                c.shot(('for' if OLD else 'etter')+f'-{view}-{w}')
                print(view,w,p.evaluate('document.documentElement.scrollWidth'),flush=True)
            if OLD: print('baseline',c.errors);p.close()
            else: c.close()
if __name__=='__main__':
    with sync_playwright() as play:
        b=play.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        pictures(b)
        b.close()
