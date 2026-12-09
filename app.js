const THEORY_GUIDES = [
  {
    "file": "git-guide.html",
    "group": "기초",
    "title": "Git과 Github, 그리고 용어들",
    "description": "Git 설치, AI 도구의 GitHub 연결, 스테이징과 바이브코딩 작업 흐름"
  },
  {
    "file": "vercel-guide.html",
    "group": "배포",
    "title": "Vercel로 배포하기",
    "description": "저장소 연결, 공개 주소와 자동 배포"
  },
  {
    "file": "netlify-guide.html",
    "group": "배포",
    "title": "Netlify로 배포하기",
    "description": "게시 폴더, Git 연동과 수동 배포의 차이"
  },
  {
    "file": "supabase-guide.html",
    "group": "데이터",
    "title": "Supabase 이해하기",
    "description": "테이블, SQL, 데이터 저장과 RLS"
  },
  {
    "file": "firebase-guide.html",
    "group": "데이터",
    "title": "Firebase 이해하기",
    "description": "Firestore 문서, 인증과 보안 규칙"
  },
  {
    "file": "auth-guide.html",
    "group": "로그인",
    "title": "회원가입과 로그인",
    "description": "이메일 확인, 세션과 비밀번호 재설정"
  },
  {
    "file": "security-guide.html",
    "group": "접근 권한",
    "title": "내 데이터는 나만 보게",
    "description": "인증·인가·암호화와 소유자 검사"
  },
  {
    "file": "operate-guide.html",
    "group": "운영",
    "title": "오류 수정과 재배포",
    "description": "오류 확인, 테스트와 업데이트 절차"
  }
];
// 진도는 이 기기에만 저장합니다. 계정·개인정보·서버 저장을 사용하지 않습니다.
const STORAGE_KEY = 'chobo-course-v1';
const main = document.querySelector('#main');
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let progress = readProgress();
let panel = 'concept';
let labChoice = '';
let sim = {};
let toastTimer;

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const result = { checks:{}, answers:{}, last:'git' };
    // 저장소의 손상된 값이 화면 경로나 HTML에 들어오지 않도록 허용값만 읽습니다.
    for (const lesson of LESSONS) {
      result.checks[lesson.id] = lesson.checks.map((_, i) => saved.checks?.[lesson.id]?.[i] === true);
      const value = saved.answers?.[lesson.id];
      if (Number.isInteger(value) && value >= 0 && value < lesson.quiz.options.length) result.answers[lesson.id] = value;
    }
    if (LESSONS.some(l => l.id === saved.last)) result.last = saved.last;
    return result;
  } catch { return { checks:{}, answers:{}, last:'git' }; }
}
function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
  catch { notify('브라우저 저장을 사용할 수 없어 이번 화면에서만 진도를 유지합니다.'); }
}
function done(lesson) { return lesson.checks.every((_, i) => progress.checks[lesson.id]?.[i]) && progress.answers[lesson.id] === lesson.quiz.answer; }
function countDone() { return LESSONS.filter(done).length; }
function notify(message) {
  const node = document.querySelector('#toast');
  node.textContent = message; node.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove('show'), 2800);
}
function creator() {
  return `<aside class="creator" aria-label="만든 사람"><div class="avatar" aria-hidden="true">SP</div><div><span class="kicker">만든 사람</span><h2>송동석 <span>Songpro / Dustin</span></h2><p>AI Product Builder · Educator · Data Analyst</p><p class="motto">즐거움은 더하고, 불편함은 덜고.</p></div><a class="button small" href="https://songpro.app/" target="_blank" rel="noopener noreferrer">songpro.app ↗</a></aside>`;
}
function renderHome() {
  document.title = '초보의 웹앱 교실 — 코드 관리부터 로그인까지';
  main.innerHTML = `<div class="wrap"><section class="hero"><div class="hero-copy"><p class="hero-label">처음 배우는 웹앱 제작</p><h1>내 앱을 만들고,<br>배포와 로그인까지.</h1><p class="lead">Git으로 코드를 관리하고 메모 앱을 공개합니다.<br>데이터 저장과 로그인도 직접 연결해 보세요.</p><div class="hero-actions"><a class="button orange" href="#theory">이론 안내서 읽기</a><a class="button ghost" href="#lesson/${progress.last}">${countDone()?'실습 이어 하기':'실습 시작하기'}</a></div><p class="fine">가입 없이 읽을 수 있습니다. 실제 구축은 자신의 계정으로 실습합니다.</p><div class="hero-meta"><span>이론 안내서 8편</span><span>실습 6개 단원</span><span>강사용 180분 진행안</span></div></div><div class="connection-map" aria-label="앱을 만드는 서비스 연결 구조"><div class="map-title"><span class="map-dot" aria-hidden="true"></span>우리가 만들 메모 앱</div><div class="map-app"><svg viewBox="0 0 28 28" aria-hidden="true"><rect x="6" y="4" width="16" height="20" rx="3"/><path d="M10 10h8m-8 4h8m-8 4h5"/></svg><div><strong>내 기록을 저장하는 웹앱</strong><small>코드 관리 · 공개 주소 · 로그인 · 나만의 메모</small></div></div><div class="map-steps"><a href="#lesson/git"><span class="map-index">1</span><div><b>코드 관리</b><small>Git / GitHub</small></div><span class="map-hint">버전 기록</span></a><a href="#lesson/deploy"><span class="map-index">2</span><div><b>웹 배포</b><small>Vercel / Netlify</small></div><span class="map-hint">공개 주소</span></a><a href="#lesson/database"><span class="map-index">3</span><div><b>데이터와 로그인</b><small>Supabase / Firebase</small></div><span class="map-hint">개인별 저장</span></a></div><p class="map-note">각 단계가 무슨 일을 하는지 배우고 직접 연결합니다.</p></div></section>
  <section class="theory-section" id="theory"><div class="section-title"><div><h2>주제별 이론 안내서</h2><p>목차를 따라 한 페이지에서 끝까지 읽을 수 있습니다. 인쇄하거나 PDF로 저장해 수업 자료로 활용하세요.</p></div></div><div class="theory-library">${THEORY_GUIDES.map(g=>`<a class="theory-item" href="${g.file}"><span class="theory-group">${g.group}</span><div><h3>${g.title}</h3><p>${g.description}</p></div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></a>`).join('')}</div></section>
  <section class="course-section" id="course"><div class="section-title"><div><h2>순서대로 따라 만드는 6개 단원</h2><p>개념을 읽고 모의 체험을 한 뒤 자신의 프로젝트에서 확인합니다.</p></div><div class="fine" id="home-progress">${countDone()} / 6개 단원 완료</div></div><div class="course-grid">${LESSONS.map((l,i)=>`<a class="course-card" href="#lesson/${l.id}"><span class="course-order">${String(i+1).padStart(2,'0')}</span><div class="course-copy"><h3>${l.title}</h3><p>${l.summary}</p></div><div class="course-side"><span>${l.short}</span><b class="${done(l)?'complete-badge':''}">${done(l)?'완료':l.time+'분'}</b></div></a>`).join('')}</div><div class="learning-note"><span>단원 체크리스트와 확인 퀴즈를 마치면 완료로 표시합니다.</span><span>학습 진도는 현재 브라우저에만 저장됩니다.</span></div></section>
  <section class="teacher-banner"><div><h2>강사용 연수 자료</h2><p>180분 진행 순서, 준비 사항, 참가자가 막히는 지점과 확인 질문을 정리했습니다.</p></div><a class="button" href="#teacher">연수 진행안 보기</a></section>${creator()}</div>`;
}
function sidebar(active) {
  return `<aside class="lesson-sidebar"><a class="back-home" href="#course">← 전체 학습 과정</a><div class="side-title">학습 단원</div><nav class="lesson-nav" aria-label="학습 단원">${LESSONS.map((l,i)=>`<a href="#lesson/${l.id}" ${l.id===active?'class="active" aria-current="page"':''}><span class="side-num">${String(i+1).padStart(2,'0')}</span><span>${l.short}</span>${done(l)?'<span aria-label="완료">✓</span>':''}</a>`).join('')}</nav><div class="sidebar-progress"><div class="progress-label"><span>나의 학습 진도</span><span id="progress-text">${countDone()} / 6</span></div><div class="progress-track" role="progressbar" aria-label="완료 단원 수" aria-valuemin="0" aria-valuemax="6" aria-valuenow="${countDone()}"><span style="width:${countDone()/6*100}%"></span></div></div><button class="reset-link" data-action="reset-progress">이 기기의 진도 초기화</button><p class="fine" style="margin-top:22px"><a href="git-guide.html">Git·GitHub 이론 읽기</a></p></aside>`;
}
function theoryLinks(id) {
  const map={git:['git-guide.html'],deploy:['vercel-guide.html','netlify-guide.html'],database:['supabase-guide.html','firebase-guide.html'],auth:['auth-guide.html'],security:['security-guide.html'],operate:['operate-guide.html']};
  return '<div class="theory-links"><span>이 단원의 이론 안내서</span>'+THEORY_GUIDES.filter(g=>map[id].includes(g.file)).map(g=>'<a href="'+g.file+'">'+g.title+'</a>').join('')+'</div>';
}
function renderLesson(id) {
  const lesson = LESSONS.find(l=>l.id===id);
  const index = LESSONS.indexOf(lesson);
  document.title = `${lesson.short} — 초보의 웹앱 교실`;
  main.innerHTML = `<div class="lesson-layout">${sidebar(id)}<article class="lesson-main"><header class="lesson-hero"><span class="kicker">${String(index+1).padStart(2,'0')} / 06 단원</span><h1>${lesson.title}</h1><p class="lead">${lesson.summary}</p><span class="pill">${lesson.short}</span><span class="pill">약 ${lesson.time}분</span></header>${theoryLinks(id)}<div class="tabs" role="tablist" aria-label="학습 방식">${[['concept','01 개념 이해'],['experience','02 모의 체험'],['lab','03 실제 구축'],['review','04 완료 확인']].map(([key,label])=>`<button id="tab-${key}" role="tab" data-panel="${key}" aria-selected="${panel===key}" aria-controls="lesson-panel" tabindex="${panel===key?0:-1}">${label}</button>`).join('')}</div><div id="lesson-panel" role="tabpanel" aria-labelledby="tab-${panel}" tabindex="0">${renderPanel(lesson)}</div><nav class="lesson-bottom" aria-label="앞뒤 단원">${index>0?`<a class="button ghost" href="#lesson/${LESSONS[index-1].id}">← 이전 단원</a>`:'<a class="button ghost" href="#home">← 처음으로</a>'}${index<5?`<a class="button dark" href="#lesson/${LESSONS[index+1].id}">다음 단원 →</a>`:'<a class="button dark" href="#teacher">강사용 안내 →</a>'}</nav></article></div>`;
}
function renderPanel(l) {
  if (panel==='concept') return `<section class="panel"><span class="kicker">학습 목표</span><h2>${l.goal}</h2><p>${l.intro}</p><div class="callout">${l.analogy}</div><div class="flow-diagram" role="img" aria-label="${l.flow.map(n=>n[0]).join(' → ')}">${l.flow.map((n,i)=>`${i?'<span class="flow-arrow" aria-hidden="true">→</span>':''}<div class="flow-node">${n[0]}<small>${n[1]}</small></div>`).join('')}</div><h3>알아둘 용어</h3><div class="term-grid">${l.terms.map(t=>`<div class="term"><b>${t[0]}</b><p>${t[1]}</p></div>`).join('')}</div></section><section class="panel"><h2>모의 체험으로 확인하기</h2><p>실제 계정이나 개인정보를 입력하지 않고 원리를 체험할 수 있습니다.</p><button class="button orange" data-panel="experience">모의 체험 열기 →</button></section>${renderSources(l)}`;
  if (panel==='experience') return `<section class="panel"><span class="kicker">모의 체험</span><h2>${l.task}</h2><div class="callout">모의 체험입니다. 실제 계정·서버·데이터베이스와 연결되지 않습니다. 아래 결과는 실제 서비스의 보안 검증을 대신하지 않습니다.</div><div id="simulation">${renderSim(l.sim)}</div></section><section class="panel"><h3>내 프로젝트에서 같은 과정을 실습하세요.</h3><button class="button dark" data-panel="lab">실제 구축 안내 →</button></section>`;
  if (panel==='lab') {
    const choices=Object.keys(l.labs); if(!choices.includes(labChoice))labChoice=choices[0];
    const screenKeys=l.id==='git'?['repository','clone']:l.id==='deploy'?[labChoice==='Netlify'?'netlify':'vercel']:l.id==='database'?[labChoice==='Firebase'?'firebase':'supabase']:l.id==='auth'?(labChoice==='Firebase'?['firebaseEmail','firebaseLogin']:['supabaseLogin']):l.id==='security'?[labChoice==='Firebase'?'firebaseRules':'supabaseRls']:l.id==='operate'?['vercelLogs','vercelRedeploy','netlifyErrors','netlifyRetry']:[];
    return `<section class="panel"><span class="kicker">내 계정에서 따라 하기</span><h2>작은 메모 앱, 실제로 연결하기</h2><p>내 GitHub 저장소와 선택한 서비스의 실습용 프로젝트를 사용합니다. 이 교육 사이트에는 연결값이나 개인정보를 입력하지 않습니다.</p>${choices.length>1?`<div class="sim-actions" role="group" aria-label="실습 서비스 선택">${choices.map(choice=>`<button class="button small ${labChoice===choice?'dark':''}" data-lab="${choice}" aria-pressed="${labChoice===choice}">${choice}</button>`).join('')}</div>`:''}${renderScreenshots(screenKeys)}<h3>${labChoice} 따라 하기</h3>${l.labs[labChoice].map((step,i)=>`<details class="step-details" ${i===0?'open':''}><summary>${i+1}. ${step[0]}</summary><p>${step[1]}</p></details>`).join('')}<div class="callout orange">권한 설정 전 실제 개인정보를 넣지 마세요. 예제 메모는 전송 전에 암호화하며, 로그인 비밀번호와 별도의 암구호를 사용합니다. 암구호 분실 시 메모를 복구할 수 없습니다.</div><div class="resource-links"><a class="button small" href="examples/supabase/README.md" target="_blank" rel="noopener noreferrer">Supabase 예제 안내 ↗</a><a class="button small" href="examples/firebase/README.md" target="_blank" rel="noopener noreferrer">Firebase 예제 안내 ↗</a><a class="button small dark" href="https://github.com/codersongpro/chobo/archive/refs/heads/main.zip">전체 실습 파일 ZIP ↓</a></div><p class="fine" style="margin-top:12px">ZIP을 풀고 examples에서 선택한 폴더의 파일을 자신의 저장소 루트에 올리세요. 서비스 프로젝트와 설정값을 준비해야 실제로 연결됩니다.</p></section><section class="panel"><h2>AI에게 요청할 프롬프트</h2><div class="prompt-box"><p id="lesson-prompt">${l.prompt}</p><button class="button small" data-action="copy-prompt">프롬프트 복사</button></div></section><section class="panel"><h2>막혔을 때 먼저 확인할 것</h2>${l.errors.map(e=>`<details class="step-details"><summary>${e[0]}</summary><p>${e[1]}</p></details>`).join('')}</section>${renderSources(l)}`;
  }
  const selected = progress.answers[l.id];
  return `<section class="panel"><span class="kicker">내 프로젝트에서 확인한 항목에 체크</span><h2>이번 단원을 마치기 전에</h2><div class="checklist">${l.checks.map((text,i)=>`<label class="check-item"><input type="checkbox" data-check="${i}" ${progress.checks[l.id]?.[i]?'checked':''}><span>${text}</span></label>`).join('')}</div><p class="fine" style="margin-top:14px">체험 버튼을 눌렀다는 뜻이 아니라 실제로 확인한 결과를 기록하세요.</p></section><section class="panel"><h2>확인 질문</h2><p><strong>${l.quiz.q}</strong></p><fieldset style="border:0;padding:0;margin:0"><legend class="fine">하나를 선택하세요.</legend><div class="quiz-options">${l.quiz.options.map((text,i)=>`<label><input type="radio" name="lesson-quiz" data-answer="${i}" ${selected===i?'checked':''}><span>${text}</span></label>`).join('')}</div></fieldset><p id="quiz-feedback" class="feedback ${selected===undefined?'':selected===l.quiz.answer?'ok':'no'}" aria-live="polite">${quizFeedback(l,selected)}</p><div id="completion-message" class="callout ${done(l)?'':'hidden'}">✓ 체크리스트와 확인 퀴즈를 마쳤습니다. 다음 단원으로 이어가세요.</div></section><section class="panel"><span class="kicker">강사를 위한 한마디</span><p>${l.teacher}</p><a href="#teacher">전체 연수 진행안 보기 ↗</a></section>`;
}
function quizFeedback(l,value) { return value===undefined?'':`${value===l.quiz.answer?'✓ 맞습니다.':'다시 생각해 보세요.'} ${l.quiz.why}`; }
function renderSources(l) { return `<div class="sources"><strong>공식 자료로 더 알아보기</strong><br>${l.sources.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('')}<p class="fine">문서 확인: 2026.12.08 · 서비스 화면과 한도는 공식 안내를 함께 확인하세요.</p></div>`; }

// 체험 상태는 메모리에만 둡니다. 새로고침하면 가상 데이터도 초기화됩니다.
function renderSim(kind) {
  if(kind==='git')return `<div class="sim-shell"><div class="sim-top"><span>my-first-memo / commit history</span><span class="sim-status">가상 저장소</span></div><div class="sim-body"><div class="version-list">${['v1.0 기본 메모','v1.1 검색 추가','v1.2 오류 발생'].map((v,i)=>`<button class="button small" data-sim="version" data-value="${i}" aria-pressed="${(sim.version??2)===i}">${v}</button>`).join('')}</div><div id="sim-result" class="sim-result" style="margin-top:15px">${versionResult(sim.version??2)}</div><p class="fine" style="margin-top:15px">버전 선택은 시뮬레이션입니다. 실제 Git 파일은 바뀌지 않습니다.</p></div></div>`;
  if(kind==='deploy')return `<div class="sim-shell"><div class="sim-top"><span>deployment simulator</span><span class="sim-status">실제 배포 아님</span></div><div class="sim-body"><label class="input-label" for="sim-host">배포 서비스</label><select class="sim-input" id="sim-host"><option>Vercel</option><option>Netlify</option></select><div class="sim-actions"><button class="button small" data-sim="deploy-fail">잘못된 폴더로 배포</button><button class="button small dark" data-sim="deploy-ok">index.html 위치 확인 후 재배포</button></div><div id="sim-result" class="terminal" aria-live="polite">대기 중 · 게시 경로를 확인해 주세요.</div></div></div>`;
  if(kind==='database')return `<div class="sim-shell"><div class="sim-top"><span>가상 저장 장부</span><span class="sim-status">이 페이지 메모리 안에서만 유지</span></div><div class="sim-body"><label class="input-label" for="sim-note">실습용 가상 메모 선택</label><select id="sim-note" class="sim-input"><option>내 첫 앱을 공개했다.</option><option>새 기능 전에 커밋하기.</option><option>내 기록은 나만 보게.</option></select><div class="sim-actions"><button class="button small" data-sim="memory-save">화면 변수에만 쓰기</button><button class="button small dark" data-sim="database-save">가상 DB에 쓰기</button><button class="button small" data-sim="redraw">화면 새로 그리기</button></div><div id="sim-result" class="sim-result" aria-live="polite">${databaseResult()}</div><p class="fine">실제 브라우저 새로고침과는 다릅니다. 서버 저장을 흉내 낸 학습용 모델입니다.</p></div></div>`;
  if(kind==='auth')return `<div class="sim-shell"><div class="sim-top"><span>인증 상태 체험</span><span class="sim-status">미리 정한 가상 계정</span></div><div class="sim-body"><div class="sim-actions"><button class="button small" data-sim="auth" data-value="A">계정 A 로그인</button><button class="button small" data-sim="auth" data-value="B">계정 B 로그인</button><button class="button small" data-sim="auth" data-value="none">로그아웃</button></div><div id="sim-result" class="sim-result" aria-live="polite">${authResult()}</div></div></div>`;
  if(kind==='security')return `<div class="sim-shell"><div class="sim-top"><span>소유자 권한 규칙</span><span class="sim-status">가상 판정</span></div><div class="sim-body"><label class="input-label" for="sim-user">접속자</label><select id="sim-user" class="sim-input"><option value="A">계정 A</option><option value="B">계정 B</option><option value="none">비로그인</option></select><label class="input-label" for="sim-owner">조회하려는 기록의 주인</label><select id="sim-owner" class="sim-input"><option value="A">계정 A</option><option value="B">계정 B</option></select><div class="sim-actions"><button class="button small dark" data-sim="permission">서버 규칙으로 판정</button></div><div id="sim-result" class="sim-result" aria-live="polite">같은 사용자만 허용합니다. 접속자와 소유자를 바꿔 보세요.</div></div></div>`;
  return `<div class="sim-shell"><div class="sim-top"><span>오류 진단 연습</span><span class="sim-status">가상 상황</span></div><div class="sim-body"><p><strong>메모 저장 요청에 권한 거절 응답이 왔습니다.</strong><br>첫 화면과 로그인은 정상입니다. 먼저 어디를 확인할까요?</p><div class="sim-actions"><button class="button small" data-sim="diagnose" data-value="design">화면 색상</button><button class="button small dark" data-sim="diagnose" data-value="rules">현재 UID와 DB 규칙</button><button class="button small" data-sim="diagnose" data-value="delete">저장소 삭제</button></div><div id="sim-result" class="sim-result" aria-live="polite">현재 조건과 직접 관련된 단계부터 확인합니다.</div></div></div>`;
}
function versionResult(i) { return i===2?'⚠ v1.2 · 검색 기능 수정 중 실행 오류가 생겼습니다. 이전 버전을 선택해 보세요.':`✓ ${i===0?'v1.0 · 기본 메모':'v1.1 · 메모 + 검색'}가 정상 작동합니다. 이전 기록에서 정상 상태를 찾았습니다.`; }
function databaseResult() { return `화면 변수: ${escapeHTML(sim.memory||'비어 있음')}<br>가상 DB: ${(sim.rows||[]).length?sim.rows.map(escapeHTML).join(' / '):'비어 있음'}`; }
function authResult() { return !sim.user||sim.user==='none'?'비로그인 상태 · 메모 읽기·쓰기가 잠겨 있습니다.':`✓ 가상 계정 ${sim.user} 로그인 · ${sim.user==='A'?'A의 메모: 첫 앱 만들기':'B의 메모: 다음 수업 준비'}<br>다른 계정의 기록은 표시하지 않습니다.`; }
function handleSimulation(button) {
  const action=button.dataset.sim; const result=document.querySelector('#sim-result');
  if(action==='version'){sim.version=Number(button.dataset.value);document.querySelectorAll('[data-sim="version"]').forEach(b=>b.setAttribute('aria-pressed',b===button));result.textContent=versionResult(sim.version);}
  if(action==='deploy-fail'||action==='deploy-ok'){const host=document.querySelector('#sim-host').value;result.textContent=action==='deploy-fail'?`${host} · 가상 배포\nERROR: index.html을 게시 폴더에서 찾지 못했습니다.\n확인: Root / Publish Directory → 실제 파일 위치`:`${host} · 가상 재배포\n✓ 게시 폴더 확인\n✓ index.html 발견\n✓ 공개 페이지 준비 완료 (학습용 결과)`;}
  if(action==='memory-save'){sim.memory=document.querySelector('#sim-note').value;result.innerHTML=databaseResult();}
  if(action==='database-save'){sim.rows=sim.rows||[];if(sim.rows.length>=5){notify('체험에서는 최대 5개의 가상 기록을 보관합니다.');return;}sim.rows.push(document.querySelector('#sim-note').value);result.innerHTML=databaseResult();}
  if(action==='redraw'){sim.memory='';result.innerHTML=databaseResult()+'<br>→ 화면 변수는 비었지만 가상 DB에는 기록이 남습니다.';}
  if(action==='auth'){sim.user=button.dataset.value;result.textContent=authResult().replace('<br>','\n');}
  if(action==='permission'){const user=document.querySelector('#sim-user').value;const owner=document.querySelector('#sim-owner').value;result.textContent=user===owner?'✓ 허용 · 인증된 사용자와 기록 소유자가 같습니다.':'✕ 거절 · 비로그인이거나 다른 사람의 기록입니다.';}
  if(action==='diagnose')result.textContent=button.dataset.value==='rules'?'✓ 맞습니다. 로그인된 UID, 문서 소유자·경로, 권한 정책을 확인합니다.':'이 상황과 직접 연결되지 않습니다. 저장 요청의 UID와 DB 규칙부터 확인하세요.';
}
function renderTeacher() {
  document.title='강사용 안내 — 초보의 웹앱 교실';
  main.innerHTML=`<article class="teacher-wrap"><a class="back-home" href="#home">← 교실 홈</a><header class="lesson-hero"><span class="kicker">강사용 안내</span><h1>180분 웹앱 제작 연수 진행안</h1><p class="lead">180분 · 비개발자·교사 대상 · 개인 실습 + 짝 점검<br>공통 흐름을 배우고 배포·백엔드는 하나씩 선택합니다.</p><button class="button small" data-action="print">진행안 인쇄 / PDF</button></header><section class="panel"><h2>연수 목표</h2><p>참가자가 본인의 주소를 공유하고, 자기 계정으로 메모를 저장합니다. 새로고침해도 기록이 남고, 다른 계정에서는 접근할 수 없는지 설명하고 검사합니다.</p><div class="callout">권장 운영: 강사가 Vercel 또는 Netlify 하나, Supabase 또는 Firebase 하나를 시연합니다. 나머지 서비스는 비교·개별 확장 경로로 제공합니다. 네 서비스를 모두 같은 시간에 설정시키지 않습니다.</div><div class="table-scroll"><table><thead><tr><th>시간</th><th>활동</th><th>완료 확인</th></tr></thead><tbody>${LESSONS.map((l,i)=>`<tr><td>${l.time}분</td><td><a href="#lesson/${l.id}">${i+1}. ${l.short}</a></td><td>${l.goal}</td></tr>`).join('')}</tbody></table></div><p class="fine">합계 180분. 계정 생성·메일 수신 환경을 사전 확인하면 실습 시간을 확보할 수 있습니다. 휴식이 필요하면 총 시간을 늘리거나 운영 단원을 후속 과제로 제공합니다.</p></section><div class="teacher-grid"><section class="panel"><h2>연수 전 준비</h2><ul><li>개인 노트북, 최신 브라우저, 인터넷, 본인 이메일.</li><li>GitHub와 선택한 배포·백엔드 계정의 로그인 확인.</li><li>완성 예제 ZIP 다운로드와 비어 있는 실습 저장소 준비.</li><li>강사용 A·B 연습 계정 및 비로그인 창 준비.</li><li>학교망에서 GitHub·메일·인증 서비스 접속 확인.</li><li>서비스별 요금·한도 안내를 확인하고 원치 않는 유료 기능은 선택하지 않기.</li></ul></section><section class="panel"><h2>수준별 운영</h2><p><b>처음 접하는 참가자</b><br>개념 → 모의 체험 → 배포까지만 먼저 성공하게 합니다. 로그인·권한은 강사 시연을 본 뒤 이어갑니다.</p><p><b>한 번 만들어 본 참가자</b><br>완성 예제로 DB·인증·권한을 연결하고 A·B 격리 검사를 수행합니다.</p><p><b>빠르게 마친 참가자</b><br>다른 배포 서비스로 옮겨 보고 주소·인증 설정 변경점을 기록하게 합니다.</p></section></div><section class="panel" style="margin-top:20px"><h2>진행 중 확인 질문</h2>${LESSONS.map(l=>`<details class="step-details"><summary>${l.short} · 강사 메모</summary><p>${l.teacher}</p></details>`).join('')}</section><section class="panel"><h2>완료 발표: 세 문장으로 설명하기</h2><ol><li>내 앱 주소는 ______이고, 코드는 ______에 있습니다.</li><li>메모는 ______에 암호화되어 저장됩니다.</li><li>다른 사람이 내 기록을 못 보는 이유는 ______입니다.</li></ol><h3>강사가 확인할 증거</h3><p>공개 URL, 성공한 최신 배포, 새로고침 후 재조회, 로그아웃 상태의 접근 차단, A·B 계정의 소유자 권한 검사, 서버의 암호문 저장 결과를 확인합니다.</p><div class="callout orange">모의 체험 완료는 실제 보안 검증 완료가 아닙니다. 실습 결과 공유에 개인정보·암구호·인증 토큰이 포함되지 않도록 합니다.</div></section><section class="panel"><h2>실습 자료</h2><div class="resource-links"><a class="button dark" href="https://github.com/codersongpro/chobo/archive/refs/heads/main.zip">전체 실습 파일 ZIP ↓</a><a class="button" href="git-guide.html">Git·GitHub 이론 안내서</a><a class="button" href="https://github.com/codersongpro/chobo" target="_blank" rel="noopener noreferrer">원본 저장소 ↗</a></div><p class="fine" style="margin-top:15px">다운로드 예제의 README에 서비스 설정·파일 배치·검증 절차가 있습니다. 실습 계정의 설정과 DB 연결은 참가자가 자신의 프로젝트에서 수행합니다.</p></section>${creator()}</article>`;
}
function currentLesson() { const id=location.hash.split('/')[1];return LESSONS.find(l=>l.id===id); }
function renderRoute() {
  const l=currentLesson();panel='concept';labChoice='';sim={};
  if(l){progress.last=l.id;saveProgress();renderLesson(l.id);}else if(location.hash==='#teacher')renderTeacher();else renderHome();
  if(['#course','#theory'].includes(location.hash))requestAnimationFrame(()=>document.querySelector(location.hash)?.scrollIntoView());
  else window.scrollTo({top:0,behavior:'instant'});
}
function updateProgressUI(l) {
  const count=countDone();
  const label=document.querySelector('#progress-text');if(label)label.textContent=`${count} / 6`;
  const track=document.querySelector('.progress-track');if(track){track.setAttribute('aria-valuenow',count);track.firstElementChild.style.width=count/6*100+'%';}
  document.querySelector('#completion-message')?.classList.toggle('hidden',!done(l));
}
main.addEventListener('click',async event=>{
  const button=event.target.closest('button');if(!button)return;
  const l=currentLesson();
  if(button.dataset.panel&&l){panel=button.dataset.panel;renderLesson(l.id);document.querySelector(`#tab-${panel}`)?.focus({preventScroll:true});return;}
  if(button.dataset.lab&&l){labChoice=button.dataset.lab;document.querySelector('#lesson-panel').innerHTML=renderPanel(l);return;}
  if(button.dataset.sim){handleSimulation(button);return;}
  if(button.dataset.action==='copy-prompt'&&l){try{await navigator.clipboard.writeText(l.prompt);notify('프롬프트를 복사했습니다.');}catch{notify('자동 복사를 사용할 수 없습니다. 위 문장을 선택해 복사하세요.');}}
  if(button.dataset.action==='reset-progress'&&confirm('이 기기에 저장한 학습 체크와 퀴즈 답안을 초기화할까요?')){progress={checks:{},answers:{},last:'git'};saveProgress();renderRoute();notify('학습 진도를 초기화했습니다.');}
  if(button.dataset.action==='print')window.print();
});
main.addEventListener('change',event=>{
  const l=currentLesson();if(!l)return;
  if(event.target.matches('[data-check]')){progress.checks[l.id]=progress.checks[l.id]||[];progress.checks[l.id][Number(event.target.dataset.check)]=event.target.checked;saveProgress();updateProgressUI(l);}
  if(event.target.matches('[data-answer]')){const answer=Number(event.target.dataset.answer);progress.answers[l.id]=answer;saveProgress();const node=document.querySelector('#quiz-feedback');node.textContent=quizFeedback(l,answer);node.className='feedback '+(answer===l.quiz.answer?'ok':'no');updateProgressUI(l);}
});
// 탭은 키보드 방향키·Home·End로도 이동할 수 있습니다.
main.addEventListener('keydown',event=>{
  if(!event.target.matches('[role="tab"]'))return;
  const keys=['concept','experience','lab','review'];let i=keys.indexOf(panel);
  if(event.key==='ArrowRight')i=(i+1)%4;else if(event.key==='ArrowLeft')i=(i+3)%4;else if(event.key==='Home')i=0;else if(event.key==='End')i=3;else return;
  event.preventDefault();panel=keys[i];renderLesson(currentLesson().id);document.querySelector(`#tab-${panel}`).focus({preventScroll:true});
});
window.addEventListener('hashchange',renderRoute);
renderRoute();

const menuButton=document.querySelector('#menu-toggle');
menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');document.querySelector('#header-nav').classList.toggle('is-open',open);});
document.querySelector('#header-nav')?.addEventListener('click',event=>{if(event.target.closest('a')){document.querySelector('#header-nav').classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','메뉴 열기');}});
