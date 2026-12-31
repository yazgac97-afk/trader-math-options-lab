# runs test/prop_q.js in the browser
import ui20
import subprocess,sys,os,json
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..')); subprocess.run(['npx','esbuild','test/prop_q.js','--bundle','--format=iife','--outfile=/tmp/prop_q.out.js','--log-level=error'],cwd=R,check=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('file://'+R+'/dist/index.html'); g.add_script_tag(path='/tmp/prop_q.out.js'); g.wait_for_function('window.__r',timeout=300000) if not er else None; r=g.evaluate('window.__r') or {'ok':0,'bad':er,'fm':{},'seen':[]}; b.close()
for x in r['bad'][:20]: print('FAIL',x)
if '-v' in sys.argv: print(r['fm']); print('\n'.join(r['seen']))
print(r['ok'],'passed,',len(r['bad']),'failed'); sys.exit(bool(r['bad']))
