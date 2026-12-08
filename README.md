# 초보의 웹앱 교실

비개발자·교사를 위한 Git → 배포 → 데이터베이스 → 로그인 → 권한 → 운영 과정입니다.
개념, 모의 체험, 실제 구축, 강사용 180분 진행안을 함께 제공합니다.

- 배포 실습: Vercel / Netlify
- 데이터베이스·인증 실습: Supabase / Firebase
- 제작: 송동석 (Songpro / Dustin) · https://songpro.app/
- 사이트: https://gitchobo.vercel.app/

## 실행 및 배포
완성된 index.html은 스타일·학습 코드를 포함한 정적 파일입니다. 패키지를 설치하지 않습니다.
원본 소스를 수정했다면 `node build.cjs`로 index.html을 다시 만듭니다.
Vercel은 Framework Other로 가져옵니다. vercel.json이 Build Command `node build.cjs`와 Output Directory `.`을 지정합니다.
Netlify는 netlify.toml의 빌드 명령과 Publish Directory `.` 설정을 사용합니다.
별도 메모 앱 예제는 각 폴더의 README처럼 빌드 명령 없이 배포합니다.

## 구조
- index.html / styles.css: 홈·학습 화면의 공통 구조와 디자인.
- lessons.js: 6개 단원 콘텐츠, 서비스별 실습, 퀴즈, 공식 문서 링크.
- app.js: 라우팅, 모의 체험, 브라우저 진도, 퀴즈, 강사용 화면.
- index.source.html: 랜딩 원본. 배포 index.html은 스타일·학습 코드를 포함한 단일 HTML입니다.
- build.cjs: 설치 없이 원본 소스를 단일 HTML로 합치는 도우미.
- git-guide.html: 기존 Git·GitHub 교육자료와 제작자 카드 원본.
- vercel-guide.html / netlify-guide.html: 배포 원리를 읽는 연속형 이론 안내서.
- supabase-guide.html / firebase-guide.html: 데이터 구조·인증·권한 이론 안내서.
- auth-guide.html / security-guide.html / operate-guide.html: 로그인·접근 권한·운영 이론 안내서.
- examples/supabase: 자기 계정으로 연결할 Supabase 메모 앱 전체 코드와 SQL.
- examples/firebase: 자기 계정으로 연결할 Firebase 메모 앱 전체 코드와 Rules.

## 데이터 및 보안
교육 사이트 자체는 인증 서버나 DB를 사용하지 않습니다.
체험은 미리 정한 가상 데이터만 메모리에 저장하고 새로고침하면 초기화됩니다.
학습 진도·퀴즈 답안만 현재 브라우저 localStorage에 기록합니다.
예제의 연결값은 학습자 자신의 값으로 채워야 합니다. 관리자 비밀키를 넣지 않습니다.
메모 본문은 브라우저에서 암호화한 뒤 전송하며, 인증 비밀번호는 인증 서비스가 처리합니다.
실제 데이터 접근 권한은 Supabase RLS 또는 Firestore Security Rules로 제한합니다.

## 검증 범위
JavaScript 문법, 원본 보존, 내부 파일 링크, 학습 UI, 체험·퀴즈·진도,
메모 암호화 왕복·오류 암구호·변조·소유자 불일치를 검사합니다.
Supabase/Firebase 실서비스 계정과 프로젝트는 자동 생성하지 않습니다.
학습자는 예제 README의 A/B 계정 권한·메일·저장 검사를 자신의 프로젝트에서 수행해야 합니다.

공식 자료 확인일: 2026-12-08. 서비스 UI, SDK, 사용량·요금은 공식 문서를 확인하세요.

## 디자인·문체 기준
https://github.com/codersongpro/landingpage/blob/main/skills/songpro-landing/SKILL.md 를 적용했습니다.
Pretendard Variable은 SIL OFL 1.1에 따라 공식 배포 CDN으로 불러오며 출처를 HTML 주석에 기록했습니다.
상단 메뉴는 이론 안내서 / 실습 과정 / 강사용 안내로 구성합니다.

## 실제 화면 자료

GitHub 공개 저장소와 복제 메뉴를 직접 캡처했습니다. Vercel·Netlify·Supabase·Firebase 이미지는 각 서비스의 공식 문서·블로그가 제공하는 화면 예시입니다. 출처·확인일·화면 읽는 법은 각 이미지 아래에 표시했습니다. 공식 데모 화면은 이 사이트의 실서비스 연결 상태를 뜻하지 않습니다.

`screenshots.js`에서 이미지 설명과 출처를, `screenshots.css`에서 표시 방법을 수정합니다. `assets/screenshots/`에 원본 이미지를 보관합니다. Git 안내서는 Pretendard로 맞췄으며 원래 퀴즈·복원 체험은 유지했습니다.

실제 화면 자료는 총 16개입니다. 모든 이론 안내서 8편과 실제 구축 단원 6개에 연결했습니다. 주황 테두리는 클릭·입력할 위치, 파랑 테두리는 확인할 내용이며, 번호별 설명을 이미지 아래에서 읽습니다. `screenshot-viewer.html?screen=화면이름`은 번호와 설명을 유지하는 확대 보기입니다. 원본 파일도 별도 링크로 제공합니다.

추가 화면: Supabase·Firebase 메모 예제의 실제 로그인 UI(서버 연결 전 상태), Firebase 이메일 인증 설정, Supabase 정책 편집기, Firebase Rules Playground, Vercel 로그·재배포 창, Netlify 오류 진단·재시도 메뉴. 공식 보안 규칙 화면의 전체 허용 예시를 복사하지 않도록 설명과 경고를 함께 표시합니다. 스크린샷의 버튼은 설명용이고 실제 작업은 해당 서비스에서 진행합니다.
