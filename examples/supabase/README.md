# Supabase 개인 메모 앱 실습

이 폴더의 파일만 자신의 저장소 루트로 복사하면 별도 빌드 없이 배포할 수 있습니다.
이 예제는 자신의 Supabase 프로젝트를 설정해야 작동합니다. 교육 사이트 제작자의 프로젝트에 연결되지 않습니다.

## 1. 데이터베이스 준비
1. 자신의 Supabase 프로젝트를 만듭니다. 실제 개인정보는 넣지 않습니다.
2. 이 폴더의 `supabase/migrations/001_create_memos.sql` 전체를 SQL Editor에서 한 번 실행합니다.
3. notes 테이블, RLS, 네 가지 소유자 정책, authenticated 역할의 CRUD 권한을 확인합니다.
4. 같은 SQL을 이미 실행한 DB에 반복 실행하지 마세요. 기존 테이블이 있다면 별도의 실습 프로젝트를 사용하세요.

## 2. 공개용 연결값 설정
`config.js`에 프로젝트 URL과 `sb_publishable_` 공개용 키를 입력합니다.
secret, service_role, 데이터베이스 비밀번호는 웹 파일이나 공개 저장소에 넣지 않습니다.
정적 웹사이트의 설정값은 사용자에게 보입니다. 환경변수로 이름만 바꿔도 비밀이 되지 않습니다.

## 3. 배포
- Vercel: 저장소 Import → Framework Other → 루트 디렉터리 → Build Command 비움 → 별도 Output Directory 지정 없음.
- Netlify: Git으로 저장소 Import → main → Build Command 비움 → Publish Directory `.`.
- 예제 폴더를 저장소 루트에 옮기지 않았다면 실제 index.html이 있는 폴더를 게시 경로로 지정합니다.
- file://로 더블클릭하는 대신 HTTPS 배포 주소에서 실행합니다. ES 모듈·외부 SDK·Web Crypto를 사용합니다.

## 4. 이메일 인증
1. Email 공급자를 활성화하고 이메일 확인을 사용합니다.
2. Authentication → URL Configuration의 Site URL과 Redirect URLs에 자신의 배포 주소를 정확히 등록합니다.
3. 예제에서 회원가입 → 메일 확인 → 로그인합니다.
4. 비밀번호는 인증 서비스가 처리하며 notes 테이블에 저장하지 않습니다.
5. 비밀번호 재설정 메일 → 자신의 앱 복귀 → 새 비밀번호 입력 → 다시 로그인까지 확인합니다.
6. 메일 발송 제한이나 수신 문제는 공식 문서의 SMTP·메일 설정을 확인합니다.

## 5. 메모 암호화
- 로그인 비밀번호와 다른 16자 이상의 암구호를 사용합니다.
- Web Crypto PBKDF2(SHA-256, 600,000회)로 키를 유도하고 AES-256-GCM으로 암호화합니다.
- 매 저장마다 새로운 salt·IV를 만들고 사용자 ID를 인증 추가 데이터로 묶습니다.
- 메모 원문과 암구호는 서버에 전달하지 않습니다. 암구호는 현재 페이지 메모리에만 보관합니다.
- 잠그기·로그아웃·새로고침 후 암구호를 다시 입력해야 합니다. 분실하면 복구할 수 없습니다.
- 암구호를 다르게 입력해 새 메모를 만들면 기존 메모는 기존 암구호로만 읽을 수 있습니다. 암구호 변경·복구 기능은 이 예제의 범위 밖입니다.
- 이것만으로 업무 시스템 전체의 보안을 보장하지 않습니다. 실제 업무 사용 전 키 복구·백업·접근 정책과 XSS 방어 등을 검토하세요.

## 6. 완료 확인
- 계정 A로 메모 저장 → 새로고침 → 같은 암구호로 재조회 → 수정 → 삭제.
- 로그아웃 상태에서 notes 접근 거절.
- 계정 B에서 A의 메모 ID로 직접 SELECT·UPDATE·DELETE 요청: 읽을 수 없고 변경 행도 없어야 합니다.
- B가 A의 owner_id로 INSERT하거나 자기 행의 owner_id를 A로 변경하는 요청: 거절되어야 합니다.
- Table Editor에서 본문 대신 ciphertext·iv·salt가 보이고 암구호가 저장되지 않았는지 확인.
- 관리자 SQL Editor는 일반 사용자와 권한이 다르므로 SQL Editor에서 보인다는 이유로 RLS 실패라고 판단하지 않습니다.

이 예제는 정적 문법·암호화 왕복을 검증했습니다. 학습자 프로젝트의 메일·인증·실제 DB 통합 검사는 위 절차를 자신의 환경에서 수행해야 합니다.

## 파일 역할
- index.html: 가입·로그인·메모 입력 화면.
- app.js: 화면 상태와 사용자의 요청 처리. 내용을 textContent로 표시합니다.
- backend.js: Supabase SDK 연결과 소유자별 요청.
- crypto.mjs: 메모 암호화·복호화.
- config.js: 공개용 프로젝트 설정.
- supabase/migrations/001_create_memos.sql: 테이블·최소 권한·RLS.

## 공식 자료
- https://supabase.com/docs/guides/auth/passwords
- https://supabase.com/docs/guides/auth/redirect-urls
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/getting-started/api-keys
- https://vercel.com/docs/git/vercel-for-github
- https://docs.netlify.com/deploy/create-deploys/

SDK: @supabase/supabase-js 2.120.0. 문서 확인: 2026-12-08.
