# Developer Portfolio

터미널 스타일의 인터랙티브 프론트엔드 개발자 포트폴리오 웹사이트입니다.

## 📋 프로젝트 소개

이 프로젝트는 터미널 인터페이스를 모티브로 한 모던한 포트폴리오 웹사이트입니다. 실제 터미널 명령어를 타이핑하는 듯한 애니메이션, 커스텀 커서 효과, 그리고 다양한 인터랙티브 요소들이 포함되어 있습니다.

## 🛠️ 기술 스택

- **HTML5** - 시맨틱 마크업
- **CSS3** - 모던 스타일링 및 애니메이션
- **JavaScript (Vanilla)** - 인터랙티브 기능 및 애니메이션
- **Google Fonts** - Courier Prime, Noto Sans KR
- **Intersection Observer API** - 스크롤 기반 애니메이션
- **RequestAnimationFrame** - 부드러운 애니메이션 최적화

## 🚀 설치 및 실행

### 사전 요구사항

- Node.js (v14 이상)
- npm 또는 yarn

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm start
```

또는

```bash
npm run dev
```

브라우저에서 `http://localhost:8080` (또는 표시된 포트)로 접속하세요.

## ✨ 주요 기능

### 1. 커스텀 커서
- 도트 커서와 아웃라인 커서로 구성된 이중 커서 시스템
- 호버 시 확대 및 색상 변화 효과
- 부드러운 인터폴레이션 애니메이션

### 2. 터미널 타이핑 효과
- Hero 섹션의 실제 터미널 창 인터페이스
- 명령어 자동 타이핑 (`whoami`, `ls projects`, `cat about.txt`, `git status`, `npm run dev`)
- 명령어 실행 후 출력 결과 표시
- 명령어 삭제 및 다음 명령어로 자동 전환

### 3. 타이틀 문자 애니메이션
- "FRONTEND" 타이틀의 각 문자가 순차적으로 나타나는 효과
- 스크롤 기반 트리거

### 4. 통계 카운터
- Hero 섹션의 통계 숫자 카운트업 효과 (PROJECTS, YEARS, COMMITS)
- Intersection Observer를 활용한 뷰포트 진입 시 애니메이션

### 5. 프로젝트 카드
- 4개의 프로젝트 카드 그리드 레이아웃
- 카드별 순차적 페이드인 애니메이션
- 호버 시 인터랙티브 효과

### 6. 스킬 프로그레스 바
- 기술 스택별 진행률 표시 (JavaScript, TypeScript, React, Vue.js, CSS/SCSS, Node.js)
- 스크롤 시 자동 애니메이션
- 실시간 퍼센트 표시

### 7. 부드러운 스크롤
- 앵커 링크 클릭 시 부드러운 스크롤 전환
- 네비게이션 오프셋 자동 조정

### 8. 네비게이션
- 로고에 깜빡이는 커서 효과 (`DEV_`)
- 섹션별 네비게이션 링크 (HOME, PROJECTS, SKILLS, CONTACT)

### 9. 연락처 버튼
- 호버 시 확대 및 화살표 애니메이션
- 이메일, GitHub, LinkedIn 링크

## 📁 프로젝트 구조

```
0frontend_samples/
├── index.html          # 메인 HTML 파일
├── styles.css          # 스타일시트
├── script.js           # JavaScript 로직 (485 lines)
├── package.json        # 프로젝트 설정 및 의존성
├── package-lock.json   # 의존성 잠금 파일
└── README.md          # 프로젝트 문서
```

## 🎨 주요 섹션

### HOME (Hero)
- 터미널 창 인터페이스
- 동적 타이핑 명령어 및 출력
- "FRONTEND DEVELOPER" 타이틀
- 통계 카운터 (PROJECTS, YEARS, COMMITS)
- 스크롤 힌트

### PROJECTS
- 4개의 프로젝트 카드
- 프로젝트 번호 및 연도 표시
- 기술 스택 태그
- 프로젝트 링크

### SKILLS
- 기술 스택별 프로그레스 바
- 실시간 퍼센트 표시
- 스크롤 기반 애니메이션

### CONTACT
- 연락처 버튼 (Email, GitHub, LinkedIn)
- 호버 애니메이션

## 📝 개발 노트

- 모든 애니메이션은 `requestAnimationFrame`을 활용하여 최적화되었습니다.
- Intersection Observer API를 사용하여 성능을 최적화했습니다.
- 커스텀 커서는 모바일 환경에서는 비활성화됩니다.
- 터미널 애니메이션은 무한 루프로 여러 명령어를 순환합니다.
- Courier Prime 폰트를 사용하여 터미널 느낌을 강조했습니다.

## 🎯 주요 JavaScript 기능

- **커스텀 커서**: `animateCursor()` 함수로 부드러운 추적
- **터미널 타이핑**: `typeCommand()` 및 `typeOutput()` 함수로 명령어와 출력 타이핑
- **타이틀 애니메이션**: 각 문자를 순차적으로 표시
- **카운터 애니메이션**: `requestAnimationFrame` 기반 숫자 카운트업
- **스킬 바 애니메이션**: 스크롤 시 진행률 애니메이션
- **Intersection Observer**: 뷰포트 진입 감지 및 애니메이션 트리거

## 📄 라이센스

이 프로젝트의 모든 코드와 자산은 **오직 저(H2aler)를 위한 전용 라이센스**입니다.

Copyright (c) 2025 H2aler

이 소프트웨어 및 관련 문서 파일("소프트웨어")의 사본을 취득하는 모든 사람은 소프트웨어를 제한 없이 다룰 수 있는 권한이 부여됩니다. 단, 이 권한은 **오직 H2aler에게만** 부여됩니다.

다음 조건을 충족해야 합니다:

1. 이 소프트웨어는 **H2aler만** 사용할 수 있습니다.
2. 이 소프트웨어는 **H2aler의 명시적 허가 없이** 복제, 수정, 배포, 판매, 서브라이센스, 또는 상업적 목적으로 사용할 수 없습니다.
3. 위의 저작권 고지와 이 허가 고지는 소프트웨어의 모든 사본이나 중요한 부분에 포함되어야 합니다.

**이 소프트웨어는 "있는 그대로" 제공되며, 상품성, 특정 목적에의 적합성 및 비침해에 대한 보증을 포함하되 이에 국한되지 않는 명시적이거나 묵시적인 어떠한 종류의 보증도 없습니다.**

---

**모든 권리는 H2aler에게 보유됩니다.**

