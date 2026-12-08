// 소스 문구·스타일을 수정한 뒤 배포용 단일 HTML을 다시 만듭니다.
// 패키지 설치 없이 Node.js만으로 실행합니다: node build.cjs
const fs=require('node:fs');
const path=require('node:path');
const root=__dirname;
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
let html=read('index.source.html');
const code=read('screenshots.js')+'\n'+read('lessons.js')+'\n'+read('app.js');
html=html.replace('<link rel="stylesheet" href="styles.css">','<style>\n'+read('styles.css')+'\n'+read('screenshots.css')+'\n</style>');
html=html.replace(/\s*<script src="(?:screenshots|lessons|app)\.js" defer><\/script>/g,'');
html=html.replace('<link rel="stylesheet" href="screenshots.css">','');
html=html.replace('</body>','<script>\n'+code.replace(/<\/script/gi,'<\\/script')+'\n</script>\n</body>');
fs.writeFileSync(path.join(root,'index.html'),html,'utf8');
console.log('단일 HTML 생성 완료');
