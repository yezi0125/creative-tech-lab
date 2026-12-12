"""Browser regression suite. Run python tests/test_lab.py [--capture]."""
import csv, io, json, os, sys, wave
from pathlib import Path
from tempfile import TemporaryDirectory
import xml.etree.ElementTree as ET
from playwright.sync_api import sync_playwright
from PIL import Image

root = Path(__file__).resolve().parents[1]
capture = '--capture' in sys.argv
errors = []

def check(p, name):
    def fill(key, val):
        p.fill('#' + key, val)
    def click(label):
        p.get_by_role('button', name=label, exact=True).click()
    def output():
        return p.inner_text('#out')
    def result():
        return p.evaluate('result')
    if name == 'shotline':
        fill('story','特写，车票。\n女孩：“你好。”')
        rows = list(csv.reader(io.StringIO(result().lstrip('\ufeff'))))
        assert rows[1][1] == '特写' and rows[1][4] == rows[2][3]
    elif name == 'inkmap':
        assert p.locator('#out svg rect').count()==6
        assert result()['traps'] == ['渡口', '雾桥']
        fill('graph','A > B\nB >')
        assert not result()['traps'] and not result()['broken']
        p.locator('#out button').first.click()
        assert '抵达结局' in output()
    elif name == 'last-train':
        assert p.locator("#out svg rect").count()==44
        for a,b,ending in [(0,0,'回声'),(0,1,'环线'),(1,0,'放晴')]:
            click('再次乘车')
            p.locator('#out button').nth(a).click()
            p.locator('#out button').nth(b).click()
            assert ending in output()
    elif name == 'panelpress':
        p.select_option('#layout',label='四格均分')
        p.locator('canvas').click(position={'x':320,'y':400})
        assert '第 4 格' in output()
        p.set_input_files('#pic', root/'screens'/'shotline.jpg')
        p.wait_for_function('!!imgs[3]')
    elif name == 'cuecheck':
        assert '时间重叠' in output()
        p.check('#fix')
        assert '已缩短' in output() and '02,500' in result()
        fill('offset','-10000')
        assert p.is_disabled('#save')
        fill('offset','0')
    elif name == 'promptbench':
        assert result()['scoreA']==25 and result()['scoreB']==75
        fill('b','银饰 对歌 扫码')
        assert result()['scoreB']==100
    elif name == 'nodewire':
        assert result()['broken']==[['9','4']]
        fill('wf', json.dumps({'nodes':[{'id':k,'type':'T'} for k in [1,2,3]],'links':[[1,1,0,2],[2,2,0,1],[3,2,0,3]]}))
        assert result()['cycles']==['1','2'] and len(result()['blocked'])==3
        fill('wf','{')
        assert p.is_disabled('#save')
        fill('wf','{"1":{"class_type":"X","inputs":{}}}')
    elif name == 'shelf':
        fill('query','银饰')
        assert len(result()['matches'])==2
        fill('query','unknown')
        assert not result()['matches']
    elif name == 'promptloom':
        fill('v0','小猫')
        click('生成下一组')
        assert result().count('小猫')==3 and len(set(result().split('\n\n')))==3
    elif name == 'contextcut':
        text='🌊听海。'*51
        fill('text',text)
        chunks=[json.loads(x) for x in result().splitlines()]
        assert chunks[-1]['end']==len(text)
        assert all(text[c['start']:c['end']]==c['text'] for c in chunks)
        assert all(a['end']-b['start']==10 for a,b in zip(chunks,chunks[1:]))
    elif name == 'chromafield':
        buf=io.BytesIO()
        Image.new('RGB',(20,20),'#aabbcc').save(buf,format='PNG')
        p.set_input_files('#img',{'name':'solid.png','mimeType':'image/png','buffer':buf.getvalue()})
        p.wait_for_function("result.includes('#aabbcc')")
        assert '100.0%' in output()
    elif name == 'typecheck':
        click('采用普通文字 AA 建议色')
        assert p.evaluate("ratio(val('fg'),val('bg'))")>=4.5
        assert p.evaluate("ratio('#000000','#ffffff')")==21
    elif name == 'orbitprint':
        fill('headline','A&B<')
        svg=ET.fromstring(result())
        assert len(svg.findall('.//{*}ellipse'))==64 and 'A&B<' in ''.join(svg.itertext())
    elif name == 'dotpet':
        click('切换帧')
        p.locator('#edit canvas').click(position={'x':4,'y':4})
        assert p.evaluate('frames[1][0]')=='#262039'
    elif name == 'waveclip':
        p.eval_on_selector('#end',"(e)=>{e.value=10;e.dispatchEvent(new Event('input',{bubbles:true}))}")
        assert p.is_disabled('#save')
        p.eval_on_selector('#end',"(e)=>{e.value=62;e.dispatchEvent(new Event('input',{bubbles:true}))}")
        assert '2.00 s' in output()
    elif name == 'recall':
        click('翻面')
        click('再练')
        assert result()['cards'][0]['due']==2
        click('翻面')
        click('记住了')
        assert result()['cards'][1]['due']==3
    elif name == 'pitchdeck':
        fill('response','An interactive story inspired by Miao culture')
        assert '2 / 2' in output()
        click('下一题')
        assert 'Can I try' in output()
    elif name == 'walkway':
        assert len(result()['accessible'])>len(result()['normal'])==10
        click('清空地图')
        assert len(result()['accessible'])==10
    elif name == 'echoes':
        fill('raw','卡顿 卡顿\n卡顿 入口\n其他')
        assert result()['topics'][0]==['性能',2] and len(result()['pairs'])==1
    elif name == 'cohort':
        fill('events','x,2026-11-09\nx,2026-11-10\nx,2026-11-10\ny,2026-11-09')
        assert '50.0%' in output() and '—' in output()
    else:
        raise AssertionError(name)

def validate(path):
    ext=path.suffix
    assert path.stat().st_size>0
    if ext=='.png':
        with Image.open(path) as im:
            assert im.size in [(1200,1500),(32,16)]
            im.verify()
    elif ext=='.wav':
        with wave.open(str(path)) as f:
            assert f.getnframes()==2*f.getframerate() and f.getsampwidth()==2
    elif ext=='.svg':
        ET.parse(path)
    elif ext=='.json':
        json.loads(path.read_text())
    elif ext=='.jsonl':
        for line in path.read_text().splitlines():
            json.loads(line)
    elif ext=='.csv':
        assert len(list(csv.reader(path.open())))>1
    elif ext=='.srt':
        assert '-->' in path.read_text()
    elif ext=='.css':
        assert '{' in path.read_text()

def test_lab():
    with sync_playwright() as pw, TemporaryDirectory() as tmp:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        p=browser.new_page(viewport={'width':1440,'height':990})
        p.set_default_timeout(4000)
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.goto((root/'index.html').as_uri())
        if capture:
            p.screenshot(path=root/'screens'/'overview.jpg',full_page=True,quality=90)
        urls=p.locator('.card').evaluate_all('a=>a.map(x=>x.href)')
        assert len(set(urls))==20
        for b in p.locator('nav button').all()[1:]:
            b.click()
            assert p.locator('.card:visible').count()==5
        failed=[]
        for url in urls:
            name=url.split('/')[-2]
            try:
                errors.clear()
                p.set_viewport_size({'width':1366,'height':850})
                p.goto(url)
                assert not errors and not p.inner_text('#err') and not p.is_disabled('#save'), (errors,p.inner_text('#err'))
                if capture:
                    p.screenshot(path=root/'screens'/(name+'.jpg'),full_page=True,quality=85)
                check(p,name)
                assert not p.inner_text('#err') and not errors, (errors,p.inner_text('#err'))
                with p.expect_download() as download:
                    p.click('#save')
                file=Path(tmp)/download.value.suggested_filename
                download.value.save_as(file)
                validate(file)
                p.set_viewport_size({'width':390,'height':844})
                p.reload()
                assert p.evaluate('document.documentElement.scrollWidth<=390'), 'mobile overflow'
                print('PASS',name,flush=True)
            except Exception as ex:
                failed.append(name)
                print('FAIL',name,repr(ex),errors,flush=True)
        browser.close()
        assert not failed,failed

if __name__=='__main__':
    test_lab()

