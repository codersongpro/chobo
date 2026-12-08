# Firebase 개인 메모 앱 실습

이 폴더의 파일을 자신의 GitHub 저장소 루트로 복사합니다.
자신의 Firebase 프로젝트 설정이 필요합니다. 교육 사이트 운영자의 서버에 데이터를 모으지 않습니다.

## 1. 프로젝트 등록
1. Firebase Console에서 실습 프로젝트를 만들고 웹 앱을 등록합니다.
2. 웹 앱의 설정 객체에서 apiKey, authDomain, projectId, appId를 이 폴더의 config.js에 입력합니다.
3. 이 값은 웹 앱 식별용 설정입니다. 관리자 서비스 계정 JSON이나 개인 키는 넣지 않습니다.

## 2. Firestore와 Rules
1. Cloud Firestore 데이터베이스를 만들고 지역을 선택합니다.
2. 전체 공개 테스트 모드를 사용하지 않습니다.
3. 이 폴더의 firestore.rules 전체를 Rules 화면에 붙여 게시합니다.
4. 데이터는 users/{자신의 UID}/notes/{문서 ID}에 저장됩니다.
5. 규칙은 로그인, 이메일 확인, UID 일치, 허용된 필드·형식을 검사합니다.
6. 나머지 경로는 기본 차단입니다. 소유자 검사 없이 `allow read, write: if true`를 사용하지 않습니다.

## 3. 이메일 인증
1. Authentication → Sign-in method에서 Email/Password를 켭니다.
2. Authorized domains에 내 배포 주소의 호스트를 추가합니다. 예: my-memo.vercel.app 또는 my-memo.netlify.app.
3. 강한 비밀번호 정책을 설정합니다. 예제의 입력 최소 길이는 12자입니다.
4. 회원가입 → 확인 메일 수신 → 메일 확인 → 로그인 순서로 진행합니다.
5. 비밀번호 재설정은 Firebase의 메일 링크 화면에서 마친 뒤 예제 앱에 돌아와 새 비밀번호로 로그인합니다.

## 4. Vercel 또는 Netlify 배포
- Vercel: 저장소 Import → Framework Other → 루트 디렉터리 → Build Command 비움 → 별도 Output Directory 없음.
- Netlify: Git 저장소 Import → main → Build Command 비움 → Publish Directory `.`.
- 이 폴더를 통째로 저장소 하위에 둔 경우 해당 폴더를 배포 루트/게시 폴더로 지정합니다.
- HTTPS 주소에서 실행합니다. 별도 npm 설치나 빌드는 없습니다. SDK는 공식 gstatic CDN에서 읽습니다.
- Git 연동 이후 main에 커밋하면 새 배포가 실행되는지 확인합니다.

## 5. 메모 암호화
- 메모는 별도 16자 이상 암구호로 PBKDF2 + AES-256-GCM 암호화한 뒤 전송합니다.
- 각 기록마다 무작위 salt와 IV를 생성하며 사용자 UID를 추가 인증 데이터로 묶습니다.
- 원문·암구호를 Firestore에 저장하지 않습니다. 암구호는 잠그기·로그아웃·새로고침 시 지워집니다.
- 암구호를 잃으면 기존 메모를 읽을 수 없습니다. 로그인 비밀번호 재설정은 메모 암구호를 복구하지 않습니다.
- 서로 다른 암구호로 저장한 메모는 각각 원래 암구호가 필요합니다. 이 예제에는 암구호 변경·복구 기능이 없습니다.
- 실제 업무에 쓰기 전 키 복구·백업·접근 정책과 XSS 방어를 별도로 검토하세요.

## 6. 검증 순서
1. A 계정 가입·이메일 확인·로그인 → 암구호 입력 → 메모 저장·조회·수정·삭제.
2. Firestore Console에서 원문이 아닌 ciphertext·iv·salt가 저장되는지 확인.
3. 새로고침 후 같은 계정과 암구호로 복호화.
4. B 계정이 A의 UID 경로에 직접 읽기·쓰기·삭제 요청을 보내면 거절되는지 확인.
5. Rules Playground에서 비로그인·미확인 이메일·타인 경로 거절과 본인 경로 허용 확인.
6. 허용하지 않은 필드나 너무 긴 암호문 쓰기가 거절되는지 확인.

SDK 관리자 권한과 Console 관리자 화면은 일반 클라이언트 권한과 다릅니다.
이 예제는 정적 문법·암호화 왕복을 검증했습니다. 학습자 프로젝트의 메일·인증·실제 Firestore 통합 검사는 위 절차를 자신의 환경에서 수행해야 합니다.

## 파일 역할
- index.html: 가입·로그인·메모 화면.
- app.js: 화면과 요청 처리. 저장된 내용을 HTML로 실행하지 않습니다.
- backend.js: Firebase Authentication·Firestore 연결.
- crypto.mjs: 암호화·복호화.
- config.js: 자신의 웹 앱 설정.
- firestore.rules: 소유자별 권한과 필드 검증.

## 공식 자료
- https://firebase.google.com/docs/web/setup
- https://firebase.google.com/docs/auth/web/password-auth
- https://firebase.google.com/docs/auth/web/manage-users
- https://firebase.google.com/docs/firestore/security/rules-conditions
- https://vercel.com/docs/git/vercel-for-github
- https://docs.netlify.com/deploy/create-deploys/

SDK: Firebase 웹 SDK 13.4.0. 문서 확인: 2026-12-08.
