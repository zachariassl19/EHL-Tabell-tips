"""Browser regression cases. All network traffic goes to Case.route."""
from browser import *
from playwright.sync_api import expect
def count(p,n):
    text=['ingen ubesvarte','1 ubesvart','2 ubesvarte','3 ubesvarte','4 ubesvarte'][n]
    expect(p.locator('#inboxToggle')).to_contain_text(text,timeout=2500)
def jump(p,i):
    p.click('#inboxToggle')
    p.click('[data-todo="%s"]'%i)
    expect(p.locator('[data-task-id="%s"] select'%i)).to_be_focused()
def select(p,i,v):
    p.locator('[data-task-id="%s"] select'%i).select_option(str(v))
def saved(p,i):expect(p.locator('[data-task-id="%s"] .bonusSaveMsg'%i)).to_have_text('✓ Lagret')
def back(p):
    p.click('text=Tilbake til listen')
    p.wait_for_selector('#todoList:visible')
    p.click('#inboxToggle')
    p.wait_for_selector('#todoList',state='hidden')
def size(p,w):
    width=p.evaluate("document.documentElement.scrollWidth")
    assert width<=w+1,(w,width,p.evaluate("""[...document.querySelectorAll('body *')].filter(x=>x.getBoundingClientRect().right>innerWidth+1).slice(0,6).map(n=>n.id||n.className)"""))
def main(b,w):
    c=Case(b,w);p=c.start(True)
    count(p,3)
    for v in ['bonus','live','tips','leaderboard','rules','nm']:
        c.tab(v);size(p,w)
        assert p.locator('.tabs .tab:visible').count()==6
        assert not p.locator('#adminLink').is_visible()
        jump(p,4);back(p)
        expect(p.locator('#'+v+'View')).to_be_visible()
    print(w,'six tabs to #4 and back',flush=True)
    c.tab('bonus')
    p.locator('.packTile').filter(has_text='Desember').click()
    y=p.evaluate('window.scrollY')
    jump(p,7);p.evaluate('history.back()');p.wait_for_selector('#todoList:visible')
    p.evaluate('history.back()');p.wait_for_selector('.packExpanded h3:visible')
    expect(p.locator('.packExpanded h3')).to_contain_text('Desember')
    # Keep the actual position at the moment the shortcut opens.
    assert p.evaluate('window.scrollY')<100
    c.tab('leaderboard')
    if w==390:c.shot('sti-1')
    p.click('#inboxToggle')
    if w==390:c.shot('sti-2')
    p.click('[data-todo="23"]')
    c.mode='hold';select(p,23,1);select(p,23,2);select(p,23,0);count(p,3)
    p.wait_for_timeout(100)
    assert len(c.held)==1
    c.mode='';c.held.pop()();saved(p,23);count(p,2)
    p.click('text=Neste ubesvarte')
    expect(p.locator('[data-task-id="4"] select')).to_be_focused()
    c.mode='fail';select(p,4,TEAMS[3])
    expect(p.locator('[data-task-id="4"] .err')).to_contain_text('Prøv igjen')
    count(p,2);c.mode='';p.click('[data-task-id="4"] button:has-text("Prøv igjen")')
    saved(p,4);count(p,1)
    select(p,4,TEAMS[0]);saved(p,4);count(p,1)
    p.click('text=Neste ubesvarte')
    c.mode='empty';select(p,7,'Spiller 2')
    expect(p.locator('[data-task-id="7"] .err')).to_contain_text('Prøv igjen')
    count(p,1);c.mode='';p.click('[data-task-id="7"] button:has-text("Prøv igjen")')
    saved(p,7);count(p,0)
    expect(p.locator('.returnActions')).to_contain_text('Du er à jour')
    if w==390:c.shot('sti-3')
    back(p);expect(p.locator('#leaderboardView')).to_be_visible()
    p.reload();count(p,0)
    p.click('#inboxToggle');expect(p.locator('#todoList')).to_contain_text('Alt besvart')
    c.mode='badread';p.evaluate('ehlNav.refresh()')
    expect(p.locator('#inboxToggle')).to_contain_text('Kunne ikke hente')
    expect(p.locator('#lb')).to_contain_text('47 p')
    c.mode='';p.click('#inboxToggle');count(p,0)
    assert not any(a in c.calls for a in ['ehl-admin-analytics','ehl-signing-rankings','admin_draw_missing'])
    c.close();print(w,'3-2-1-0, 0, failed read/write and return passed',flush=True)
    c=Case(b,w,True);p=c.start()
    p.select_option('#drawPlayer','a');expect(p.locator('#drawState')).to_contain_text('4 åpne · 4')
    p.click('button:has-text("Frister")')
    card=p.locator('details.monthlyAdminCard[data-package="2026-12"]')
    card.locator('summary').first.click()
    expect(card.locator('.bonusLockTools .monthlyAdminSmall')).to_contain_text('Flere frister')
    card.locator('.bonusLockTools select').select_option('24')
    expect(card.locator('.bonusLockTools [type=datetime-local]')).to_have_value('2026-12-03T18:30')
    card.locator('.bonusLockTools [type=datetime-local]').fill('')
    card.locator('.bonusLockTools button:has-text("Lagre egen")').click()
    expect(card.locator('.bonusLockTools [role=status]')).to_contain_text('Velg dato')
    size(p,w)
    assert 'admin_draw_missing' not in c.calls and 'admin_bonus_lock_control' not in c.calls
    c.close();print(w,'admin draw preview & December read only',flush=True)
def finals(b,w):
    d=data();d['settings'].update(nm_unlock_at='2026-12-15T10:00:00Z',nm_deadline=FUTURE);d['nmOpen']=True
    d['nmBracket']['quarter_pairs']=[TEAMS[i:i+2] for i in range(0,8,2)]
    d['bonusPicks'] += [dict(task_id=i,value=v,points=0) for i,v in [(4,TEAMS[2]),(7,'Spiller 3'),(23,0)]]
    c=Case(b,w,state=d);p=c.start()
    p.click('#inboxToggle');p.click('text=Fortsett NM')
    for pair in p.locator('#bracket [data-stage=quarters] .nmBracketMatch').all():pair.locator('button').first.click()
    for i in range(2):p.locator('#bracket [data-stage=semis] .nmBracketMatch').nth(i).locator('button').nth(i).click()
    p.locator('#bracket [data-stage=final] button').first.click()
    assert 'save_nm_bracket' not in c.calls
    p.reload();count(p,0)
    expect(p.locator('#nmView progress')).to_have_attribute('value','7')
    assert p.locator('#ppTeam option').count()==10
    for k in ['pp','mvp']:
        p.select_option('#'+k+'Team',TEAMS[8]);p.select_option('#'+k,index=1)
    expect(p.locator('#nmMsg')).to_contain_text('Lagret')
    assert d['nmBracketPick']['finalists']==[TEAMS[0],TEAMS[2]]
    d['settings']['nm_deadline']='2026-12-16T04:00:00Z'
    for t in d['bonusTasks']:
        if t['id'] in [44,45]:t.update(status='open',deadline=FUTURE,opens_at=None)
    p.reload();count(p,2)
    jump(p,44);c.mode='hold';select(p,44,'Nei');p.wait_for_timeout(100)
    c.mode='';select(p,45,4);saved(p,45);c.held.pop()();saved(p,44);count(p,0)
    p.reload();count(p,0);size(p,w);c.close()
    print(w,'NM 7/9, 9/9, same-side finalists, two independent final questions passed',flush=True)
def layout(b):
    c=Case(b);p=c.start()
    for w,h,scale in [(w,850,1) for w in [320,360,390,430,768,1024,1364,1440,1920]]+[(844,390,1),(390,844,1.5),(720,450,2)]:
        p.set_viewport_size({'width':w,'height':h})
        p.evaluate('v=>document.documentElement.style.fontSize=v+"%"',100*scale)
        for v in ['tips','bonus','leaderboard','nm','rules','live']:
            c.tab(v);size(p,w)
            assert p.evaluate("[...document.querySelectorAll('.tabs .tab:not(.hidden)')].every(el=>el.offsetWidth>=44&&el.offsetHeight>=44&&el.getBoundingClientRect().right<=innerWidth+1)")
    c.close();print('viewport checks passed',flush=True)
if __name__=='__main__':
    with sync_playwright() as play:
        webkit='--webkit' in sys.argv
        b=play.webkit.launch() if webkit else play.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        for w in ([390,1150] if webkit else [360,390,1440]):
            main(b,w);finals(b,w)
        if not webkit:layout(b)
        b.close()
