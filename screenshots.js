// 실제 캡처와 공식 화면 예시를 한곳에서 관리합니다. 비공개 대시보드 자료는 포함하지 않습니다.
const SCREENSHOTS = {
  repository: {file:'github-repository.jpg',width:1265,height:712,title:'GitHub 저장소 첫 화면',alt:'공개 chobo 저장소의 main 브랜치, Code 메뉴, 파일 목록과 커밋 기록',source:'https://github.com/codersongpro/chobo',credit:'chobo 공개 저장소 직접 캡처 · 2026.12.08',points:['왼쪽 위 main은 현재 보고 있는 브랜치입니다.','파일 목록에서 HTML·CSS·JavaScript 소스를 확인합니다.','커밋 수를 누르면 변경 기록을 볼 수 있습니다.'],note:'저장소에 보이는 파일과 방문자가 보는 배포 사이트는 서로 다른 화면입니다.'},
  clone: {file:'github-clone.jpg',width:1265,height:712,title:'Code 메뉴에서 복제 주소 찾기',alt:'GitHub Code 메뉴에 표시된 HTTPS 복제 주소와 Download ZIP 항목',source:'https://github.com/codersongpro/chobo',credit:'chobo 공개 저장소 직접 캡처 · 2026.12.08',points:['초록색 Code 버튼을 누르고 HTTPS 주소를 확인합니다.','Clone은 파일과 Git 기록을 함께 가져옵니다.','Download ZIP은 현재 파일 묶음을 내려받습니다.'],note:'ZIP 다운로드에는 Git 변경 기록이 들어 있지 않습니다.'},
  vercel: {file:'vercel-build.png',width:1080,height:645,title:'Vercel의 빌드 설정 화면',alt:'Vercel Framework Settings의 Framework Preset, Build Command, Output Directory 항목',source:'https://vercel.com/docs/builds/configure-a-build',credit:'Vercel 공식 문서의 화면 예시 · 확인 2026.12.08',points:['Framework Preset은 프로젝트 유형을 고르는 곳입니다.','Build Command는 배포 파일을 만드는 명령입니다.','Output Directory는 완성된 파일이 놓이는 폴더입니다.'],note:'사진은 Next.js 예시입니다. 이 교실 저장소는 Other / node build.cjs / . 을 사용합니다. 빌드 없는 순수 HTML 예제는 명령을 비우고 index.html이 있는 폴더를 지정합니다.'},
  netlify: {file:'netlify-preview.png',width:2360,height:720,title:'Netlify에서 공개 주소 확인하기',alt:'Netlify 프로젝트의 Live app 화면과 강조된 netlify.app 공개 주소',source:'https://docs.netlify.com/manage/projects/add-new-project/',credit:'Netlify 공식 문서의 화면 예시 · 확인 2026.12.08',points:['Live app 영역의 주소가 실제 사이트 접속 주소입니다.','netlify.app 주소를 새 탭에서 열어 결과를 확인합니다.','관리 대시보드 주소와 방문자용 주소를 구분합니다.'],note:'사진은 Netlify Drop으로 공개한 예시입니다. Git 연동을 사용하면 연결 브랜치의 변경을 새 배포로 반영할 수 있습니다.'},
  supabase: {file:'supabase-tables.jpg',width:2104,height:706,title:'Supabase Table Editor 살펴보기',alt:'Supabase Table Editor의 테이블 목록, 행과 열, Insert 및 Add RLS policy 메뉴',source:'https://supabase.com/blog/tabs-dashboard-updates',credit:'Supabase 공식 블로그의 화면 예시 · 원문 2025.04.02 / 확인 2026.12.08',points:['왼쪽 목록에서 테이블을 선택합니다.','가로줄은 한 건의 기록, 세로줄은 항목입니다.','Add RLS policy는 행별 접근 정책을 설정하는 메뉴입니다.'],note:'사진 속 users와 이메일은 Supabase가 공개한 데모 데이터입니다. 이번 메모 예제에서는 notes와 owner_id를 사용하고, 메모 본문은 암호문으로 저장합니다.'},
  firebase: {file:'firebase-data.png',width:705,height:428,title:'Firestore의 컬렉션과 문서 화면',alt:'Firestore 콘솔의 mycoll 컬렉션, mydoc 문서, mysubcoll 하위 컬렉션을 보여 주는 데이터 화면',source:'https://firebase.google.com/docs/firestore/using-console',credit:'Firebase 공식 문서의 화면 예시 · 확인 2026.12.08',points:['왼쪽부터 컬렉션 → 문서 → 하위 컬렉션으로 이동합니다.','상단 경로를 보면 지금 어느 데이터 위치를 보는지 알 수 있습니다.','문서의 필드와 하위 컬렉션은 서로 다른 항목입니다.'],note:'이 공식 예시는 상위 문서가 없어도 하위 컬렉션이 존재할 수 있음을 보여 줍니다. 회색 mydoc은 실제로 저장된 문서가 아닙니다. 이번 예제의 경로는 users/{uid}/notes/{noteId}입니다.'},
  firebasePath: {file:'firebase-path.png',width:273,height:64,title:'Firestore에서 현재 경로 확인하기',alt:'Firestore 콘솔의 cities, SF 경로와 경로 편집 연필 버튼',source:'https://firebase.google.com/docs/firestore/using-console',credit:'Firebase 공식 문서의 화면 예시 · 확인 2026.12.08',points:['경로의 cities는 컬렉션, SF는 문서 ID입니다.','연필 모양을 누르면 지정한 경로로 이동할 수 있습니다.'],note:'예제에서는 자신의 UID 아래 notes 경로를 확인합니다.'}
};

// 나머지 단원 화면과 번호별 안내를 추가합니다.
Object.assign(SCREENSHOTS,{
  "supabaseLogin": {
    "file": "supabase-login.jpg",
    "width": 1265,
    "height": 712,
    "title": "Supabase 메모 앱의 회원가입·로그인 화면",
    "alt": "Supabase 메모 예제의 이메일, 비밀번호, 로그인과 회원가입 버튼",
    "source": "https://gitchobo.vercel.app/examples/supabase/",
    "credit": "제공한 Supabase 실습 예제 직접 캡처 · 2026.12.08",
    "note": "이 캡처는 서버 연결 전의 실제 예제 화면입니다. config.js, 메일 발송 설정과 RLS를 준비하면 인증 버튼을 사용할 수 있습니다. 계정을 생성하거나 로그인에 성공한 화면은 아닙니다."
  },
  "firebaseLogin": {
    "file": "firebase-login.jpg",
    "width": 1265,
    "height": 712,
    "title": "Firebase 메모 앱의 회원가입·로그인 화면",
    "alt": "Firebase 메모 예제의 이메일과 비밀번호 입력란, 로그인 및 회원가입 버튼",
    "source": "https://gitchobo.vercel.app/examples/firebase/",
    "credit": "제공한 Firebase 실습 예제 직접 캡처 · 2026.12.08",
    "note": "이 캡처는 서버 연결 전 화면입니다. 자신의 Firebase 웹 설정, 이메일 인증과 Security Rules를 준비한 뒤 버튼을 사용할 수 있습니다. 실제 개인정보를 입력하는 실습은 하지 않았습니다."
  },
  "firebaseEmail": {
    "file": "firebase-email-auth.png",
    "width": 1188,
    "height": 734,
    "title": "Firebase에서 이메일·비밀번호 인증 켜기",
    "alt": "Firebase Authentication의 Sign-in method 탭과 Email/Password Enable 스위치",
    "source": "https://firebase.google.com/codelabs/firebase-auth-in-flutter-apps",
    "credit": "Firebase 공식 문서의 화면 예시 · 확인 2026.12.08",
    "note": "공식 Flutter 수업 자료의 콘솔 화면입니다. 여기서는 앱 코드가 아닌 Authentication 설정 위치만 참고합니다. Email link 방식과 Email/Password 방식은 다릅니다."
  },
  "supabaseRls": {
    "file": "supabase-rls.png",
    "width": 640,
    "height": 348,
    "title": "Supabase의 RLS 정책 편집 화면",
    "alt": "Supabase Create a new Row Level Security policy 창의 Policy Command, Target roles, SQL 조건 편집 영역",
    "source": "https://supabase.com/changelog/22222-dashboard-weekly-updates-18-03-24-25-03-24",
    "credit": "Supabase 공식 변경 기록의 화면 예시 · 원문 2024.03.25 / 확인 2026.12.08",
    "note": "이 화면은 정책 편집기의 이전 버전입니다. 현재 메뉴 위치는 달라질 수 있습니다. 사진의 public 기본 역할과 비어 있는 USING 조건을 그대로 저장하지 마세요. 메모 예제는 authenticated 역할과 auth.uid() = owner_id 조건을 사용하고 SELECT·INSERT·UPDATE·DELETE를 각각 검사합니다.",
    "before": "정책의 역할과 조건을 읽는 예시입니다. 화면의 기본값을 그대로 저장하는 실습이 아닙니다."
  },
  "firebaseRules": {
    "file": "firebase-rules.png",
    "width": 2330,
    "height": 1432,
    "title": "Firebase Rules Playground에서 접근 권한 검사하기",
    "alt": "Firestore Rules와 Rules Playground의 요청 유형, 경로, 인증 설정, Run 버튼",
    "source": "https://firebase.google.com/docs/rules/simulator",
    "credit": "Firebase 공식 문서의 화면 예시 · 확인 2026.12.08",
    "note": "공식 사진 속 allow read, write: if true는 전체 허용 예시입니다. 운영 규칙으로 복사하지 마세요. 제공한 firestore.rules를 적용하고 본인 UID는 허용, 다른 UID와 비로그인은 거절되는지 확인합니다. Playground는 빠른 확인용이며 전체 앱 검증은 별도로 필요합니다.",
    "before": "사진 속 if true 규칙을 복사하지 마세요. 메모 예제의 사용자별 규칙으로 바꾼 뒤 검사합니다."
  },
  "vercelLogs": {
    "file": "vercel-logs.png",
    "width": 1920,
    "height": 205,
    "title": "Vercel에서 배포 오류와 실행 오류 구분하기",
    "alt": "Vercel Production Deployment의 Build Logs와 Runtime Logs 버튼",
    "source": "https://vercel.com/docs/deployments/logs",
    "credit": "Vercel 공식 문서의 화면 예시 · 확인 2026.12.08",
    "note": "빌드 중 실패는 Build Logs에서 확인합니다. Other 프로젝트에서는 Deploy Logs로 표시될 수 있습니다. Runtime Logs는 서버 실행 기록입니다. 브라우저 JavaScript 오류는 브라우저 개발자 도구의 Console에서 확인합니다."
  },
  "vercelRedeploy": {
    "file": "vercel-redeploy.png",
    "width": 982,
    "height": 984,
    "title": "Vercel 운영 재배포 확인 창",
    "alt": "Vercel Redeploy to Production 창의 대상 도메인, Build Cache 선택과 Redeploy 버튼",
    "source": "https://vercel.com/docs/deployments/managing-deployments",
    "credit": "Vercel 공식 문서의 화면 예시 · 확인 2026.12.08",
    "note": "Deployments 목록에서 해당 배포의 점 세 개 메뉴 → Redeploy로 엽니다. 같은 소스와 최신 프로젝트 설정으로 다시 배포합니다. 코드 오류는 먼저 수정하고 올바른 커밋을 배포하세요. 사진 속 도메인은 공식 예시입니다."
  },
  "netlifyErrors": {
    "file": "netlify-errors.png",
    "width": 1222,
    "height": 1231,
    "title": "Netlify 배포 실패 원인 확인하기",
    "alt": "Netlify 실패한 배포의 Why did it fail 버튼과 Deploy log 진단 영역",
    "source": "https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/",
    "credit": "Netlify 공식 문서의 화면 예시 · 확인 2026.12.08",
    "note": "오류가 처음 발생한 파일·줄·메시지를 먼저 확인합니다. 자동 진단은 참고 자료이며 실제 코드와 대조해야 합니다. 사진의 package.json 수정은 해당 예시의 원인에 대한 설명이므로 모든 오류에 적용하지 않습니다. Fix with agent 등 별도 실행은 요금·변경 범위를 확인하세요."
  },
  "netlifyRetry": {
    "file": "netlify-retry.png",
    "width": 1040,
    "height": 415,
    "title": "Netlify에서 최신 커밋으로 다시 배포하기",
    "alt": "Netlify Options 메뉴의 Retry with latest branch commit 및 Clear cache and retry 항목",
    "source": "https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/",
    "credit": "Netlify 공식 문서의 화면 예시 · 확인 2026.12.08",
    "note": "재시도는 연결 브랜치의 최신 HEAD를 사용합니다. 이전 실패 배포의 커밋과 다를 수 있으므로 브랜치·커밋을 먼저 확인하세요. 캐시는 원인과 관계있을 때만 비웁니다."
  }
});
const SCREEN_MARKS={
  "repository": [
    [
      2.5,
      36.2,
      8.3,
      5.5,
      "확인",
      "main 브랜치",
      "현재 보고 있는 브랜치입니다. 새 기능을 별도 브랜치에서 만들었다면 이름을 비교합니다."
    ],
    [
      63.5,
      36.2,
      8.5,
      5.2,
      "클릭",
      "Code",
      "복제 주소나 ZIP 다운로드 메뉴를 엽니다."
    ],
    [
      63.7,
      43.5,
      7.4,
      5,
      "클릭",
      "커밋 기록",
      "커밋 수를 눌러 변경 내용과 시점을 확인합니다."
    ]
  ],
  "clone": [
    [
      63.5,
      36.2,
      8.5,
      5.2,
      "클릭",
      "Code",
      "초록색 버튼을 눌러 복제 메뉴를 엽니다."
    ],
    [
      41.8,
      53.5,
      28.7,
      5,
      "복사",
      "HTTPS 복제 주소",
      "HTTPS 탭에서 .git으로 끝나는 주소를 복사합니다."
    ],
    [
      41.8,
      73.8,
      28.5,
      5.4,
      "선택",
      "Download ZIP",
      "파일만 받을 때 선택합니다. ZIP에는 Git 변경 기록이 없습니다."
    ]
  ],
  "vercel": [
    [
      3,
      24.8,
      93.7,
      11.5,
      "선택",
      "Framework Preset",
      "이 교실 저장소는 Other를 사용합니다. 사진의 Next.js를 그대로 선택하지 마세요."
    ],
    [
      3,
      39.8,
      94,
      8.2,
      "입력",
      "Build Command",
      "이 교실은 node build.cjs, 빌드 없는 HTML 예제는 비워 둡니다."
    ],
    [
      3,
      49.2,
      94,
      8.2,
      "입력",
      "Output Directory",
      "실제 배포 결과 폴더를 지정합니다. 이 교실은 . 입니다."
    ]
  ],
  "netlify": [
    [
      51.3,
      31.1,
      36,
      8.8,
      "확인",
      "공개 URL",
      "이 netlify.app 주소를 방문자에게 공유합니다."
    ],
    [
      94.5,
      32.3,
      2.7,
      5.3,
      "클릭",
      "새 탭으로 열기",
      "공개 주소를 새 탭에서 열고 실제 첫 화면을 확인합니다."
    ]
  ],
  "supabase": [
    [
      5.8,
      86.8,
      23,
      9.4,
      "클릭",
      "테이블 선택",
      "왼쪽에서 데이터를 확인할 테이블을 선택합니다. 사진은 users 예시이고 메모 앱은 notes입니다."
    ],
    [
      34.5,
      37,
      62,
      10,
      "확인",
      "열 이름과 형식",
      "각 열의 의미와 데이터 형식을 확인합니다. 메모 본문은 암호문으로 저장합니다."
    ],
    [
      87.7,
      26.2,
      11.8,
      8.2,
      "클릭",
      "Add RLS policy",
      "행별 접근 정책 편집을 엽니다. 생성 후 본인 허용·타인 거절을 검사합니다."
    ]
  ],
  "firebase": [
    [
      7.8,
      2.5,
      35.5,
      8,
      "확인",
      "현재 문서 경로",
      "컬렉션과 문서가 번갈아 나타납니다. 자신의 UID 아래 notes 경로인지 비교합니다."
    ],
    [
      1.2,
      13.8,
      72.7,
      35,
      "확인",
      "컬렉션과 문서 목록",
      "왼쪽 컬렉션 → 가운데 문서 → 오른쪽 하위 컬렉션 순서로 읽습니다."
    ],
    [
      37.7,
      62.2,
      20,
      8.1,
      "클릭",
      "Add field",
      "선택한 문서에 필드를 추가하는 위치입니다. 학습 예제는 앱이 정해진 형식으로 저장합니다."
    ]
  ],
  "firebasePath": [
    [
      23.4,
      24,
      49.5,
      48,
      "확인",
      "cities / SF",
      "cities는 컬렉션, SF는 문서 ID입니다."
    ],
    [
      74.7,
      24,
      10.3,
      48,
      "클릭",
      "경로 편집 연필",
      "원하는 컬렉션·문서 경로로 이동합니다."
    ]
  ],
  "supabaseLogin": [
    [
      23.2,
      69.3,
      52.5,
      6.8,
      "입력",
      "이메일",
      "본인이 확인할 수 있는 실습용 이메일을 입력합니다."
    ],
    [
      23.2,
      81.5,
      52.5,
      6.8,
      "입력",
      "비밀번호",
      "로그인 비밀번호입니다. 메모 암구호와 구분하며 예제는 12자 이상을 요구합니다."
    ],
    [
      23.2,
      90.5,
      12.5,
      6.5,
      "선택",
      "로그인 / 회원가입",
      "처음이면 회원가입 → 이메일 확인 → 로그인 순서입니다. 현재 캡처는 연결 전이어서 버튼이 비활성 상태입니다."
    ]
  ],
  "firebaseLogin": [
    [
      23.2,
      69.3,
      52.5,
      6.8,
      "입력",
      "이메일",
      "이메일 확인을 받을 실습용 주소를 입력합니다."
    ],
    [
      23.2,
      81.5,
      52.5,
      6.8,
      "입력",
      "비밀번호",
      "인증 서비스가 처리하는 비밀번호이며 Firestore 메모 문서에 저장하지 않습니다."
    ],
    [
      23.2,
      90.5,
      12.5,
      6.5,
      "선택",
      "로그인 / 회원가입",
      "프로젝트 설정 후 회원가입 → 이메일 확인 → 로그인 순서로 검사합니다."
    ]
  ],
  "firebaseEmail": [
    [
      36.1,
      10.5,
      10.8,
      6.5,
      "클릭",
      "Sign-in method",
      "Authentication에서 로그인 방법을 설정하는 탭을 엽니다."
    ],
    [
      82.4,
      53.6,
      10.2,
      5.1,
      "클릭",
      "Email/Password Enable",
      "이메일·비밀번호 방식을 켭니다. 아래쪽 Email link 스위치와 구분합니다."
    ],
    [
      88.7,
      86.7,
      7.2,
      6.7,
      "클릭",
      "Save",
      "설정을 저장한 뒤 앱에서 가입과 이메일 확인을 검사합니다."
    ]
  ],
  "supabaseRls": [
    [
      21.7,
      33,
      17.2,
      4.8,
      "선택",
      "Policy Command",
      "SELECT·INSERT·UPDATE·DELETE 중 지금 정의할 작업을 고릅니다."
    ],
    [
      21.7,
      43.8,
      41,
      7,
      "선택",
      "Target roles",
      "메모 예제는 authenticated를 사용합니다. 로그인만으로 타인 데이터까지 허용하지 않도록 조건도 필요합니다."
    ],
    [
      21.7,
      53.8,
      41,
      25.2,
      "입력",
      "SQL 조건",
      "USING과 WITH CHECK에 소유자 조건을 작성합니다. UPDATE에는 두 조건을 모두 검사합니다."
    ]
  ],
  "firebaseRules": [
    [
      6,
      7.7,
      4,
      4.8,
      "클릭",
      "Rules",
      "Firestore의 규칙 편집 화면을 엽니다."
    ],
    [
      2.4,
      37.1,
      22.8,
      44.1,
      "설정",
      "요청·경로·인증 조건",
      "읽기/쓰기 작업, 문서 경로, 인증 UID를 지정합니다. 본인·다른 사용자·비로그인을 각각 검사합니다."
    ],
    [
      2.4,
      84.8,
      22.8,
      5.2,
      "클릭",
      "Run",
      "요청이 허용되는지 거절되는지 결과를 확인합니다."
    ]
  ],
  "vercelLogs": [
    [
      58.8,
      29.8,
      7.8,
      24,
      "클릭",
      "Build Logs",
      "배포 준비·빌드 단계에서 생긴 오류를 확인합니다. Other에서는 Deploy Logs라는 이름일 수 있습니다."
    ],
    [
      67.3,
      29.8,
      9.4,
      24,
      "클릭",
      "Runtime Logs",
      "서버 함수 실행 오류를 확인합니다. 브라우저 화면의 오류는 개발자 도구 Console을 확인합니다."
    ]
  ],
  "vercelRedeploy": [
    [
      3.7,
      47.5,
      92.5,
      11.5,
      "확인",
      "배포 대상 주소",
      "지금 운영에 반영할 프로젝트와 도메인이 맞는지 확인합니다."
    ],
    [
      3.7,
      64.1,
      91.8,
      5,
      "선택",
      "Build Cache",
      "같은 코드 오류는 캐시를 지워도 해결되지 않습니다. 관련 원인일 때만 캐시 사용 여부를 바꿉니다."
    ],
    [
      50.5,
      88,
      49,
      11.2,
      "클릭",
      "REDEPLOY",
      "선택한 배포를 다시 만듭니다. 완료 후 운영 URL에서 실제 동작을 확인합니다."
    ]
  ],
  "netlifyErrors": [
    [
      6.8,
      9.7,
      16.1,
      3.1,
      "클릭",
      "Why did it fail?",
      "실패 원인 진단을 열어 참고합니다."
    ],
    [
      8.7,
      39.8,
      60.7,
      13,
      "확인",
      "첫 실패 파일·줄",
      "Deploy log에서 최초 실패한 파일과 줄 번호를 확인합니다. 자동 제안은 실제 코드와 대조합니다."
    ]
  ],
  "netlifyRetry": [
    [
      42.3,
      42.6,
      10.8,
      9.2,
      "클릭",
      "Options",
      "배포 작업 메뉴를 엽니다."
    ],
    [
      42.4,
      51.7,
      39.8,
      10.4,
      "클릭",
      "Retry with latest branch commit",
      "연결 브랜치 최신 커밋으로 재시도합니다. 이전 배포와 SHA가 같은지 확인합니다."
    ],
    [
      42.4,
      62.2,
      39.8,
      10,
      "선택",
      "Clear cache and retry",
      "캐시와 관련된 문제일 때 선택합니다. 코드를 먼저 수정해야 하는 오류인지 구분합니다."
    ]
  ]
};
// 표시를 누르면 번호와 설명이 함께 보이는 확대 안내서를 엽니다.
function renderScreenshots(keys,expanded=false){
 return keys.map(key=>{
  const s=SCREENSHOTS[key],marks=SCREEN_MARKS[key],src='assets/screenshots/'+s.file;
  const viewer='screenshot-viewer.html?screen='+encodeURIComponent(key);
  const markers=marks.map((m,i)=>'<span class="screen-mark '+(m[4]==='확인'?'read':'click')+'" style="left:'+m[0]+'%;top:'+m[1]+'%;width:'+m[2]+'%;height:'+m[3]+'%"><b>'+(i+1)+'</b></span>').join('');
  const legend=marks.map((m,i)=>'<li><b class="screen-step-number '+(m[4]==='확인'?'read':'click')+'">'+(i+1)+'</b><div><strong>'+m[4]+' · '+m[5]+'</strong><p>'+m[6]+'</p></div></li>').join('');
  return '<figure class="screen-card" id="screen-'+key+'"><figcaption><span class="screen-label">번호를 따라 실제 화면 살펴보기</span><h3>'+s.title+'</h3></figcaption>'+(s.before?'<p class="screen-warning">'+s.before+'</p>':'')+'<p class="screen-map-key"><span>주황 테두리: 클릭·입력할 곳</span><span>파랑 테두리: 확인할 내용</span></p><a class="screen-image" href="'+(expanded?src:viewer)+'" target="_blank" rel="noopener noreferrer" aria-label="'+s.title+' '+(expanded?'원본 이미지 보기':'번호 안내 확대 보기')+' (새 탭)"><span class="screen-visual" style="max-width:'+s.width+'px"><img src="'+src+'" alt="'+s.alt+'. 이미지 위 번호는 아래 단계별 설명과 연결됩니다." width="'+s.width+'" height="'+s.height+'" loading="lazy" decoding="async"><span class="screen-overlay" aria-hidden="true">'+markers+'</span></span></a><ol class="screen-instructions">'+legend+'</ol><p class="screen-note">'+s.note+'</p><div class="screen-footer">'+(!expanded?'<a href="'+viewer+'" target="_blank" rel="noopener noreferrer">번호 안내 확대 보기 ↗</a>':'')+'<a href="'+src+'" target="_blank" rel="noopener noreferrer">표시 없는 원본 ↗</a><a href="'+s.source+'" target="_blank" rel="noopener noreferrer">출처 보기 ↗</a></div><p class="screen-credit">'+s.credit+'. 서비스 메뉴와 배치는 변경될 수 있습니다. 화면의 권리는 각 서비스 제공자에게 있습니다.</p></figure>';
 }).join('');
}
