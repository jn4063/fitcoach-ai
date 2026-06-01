# FitCoach AI 🏋️

> **AI 기반 개인 헬스 트레이너** — 운동 루틴 생성, 식단 칼로리 추정, 주간 퍼포먼스 리뷰를 한 앱에서.

FitCoach AI는 OpenAI GPT를 활용해 사용자의 체형·목표·보유 장비에 맞는 맞춤형 운동 루틴과 식단 피드백을 실시간으로 제공하는 Next.js 웹 앱입니다. 별도 회원가입 없이 브라우저 localStorage만으로 동작하며, 모바일 환경에 최적화된 다크 테마 UI를 제공합니다.

---

## ✨ 주요 기능 (Features)

| 기능 | 설명 |
|---|---|
| **온보딩** | 이름·키·체중·목표·운동경력·보유장비 입력으로 프로필 설정 |
| **AI 채팅** | GPT-4o-mini 기반 실시간 대화형 트레이너 |
| **운동 루틴 생성** | `종목명 N세트 × N회` 형식의 개인 맞춤 루틴 자동 생성 |
| **식단 칼로리 추정** | 음식명 입력 시 칼로리·영양소 추정 및 다음 끼니 제안 |
| **루틴 체크리스트** | 운동별 체크박스 + 체감 강도 기록 |
| **홈 대시보드** | 오늘 칼로리 원형 프로그레스, 이번 주 운동 달성률 시각화 |
| **주간 기록** | 날짜·완료 여부·체감 강도를 localStorage에 누적 저장 |

---

## 🚀 실행 방법 (Getting Started)

### 1. Prerequisites

- **Node.js** v18.17 이상 — [nodejs.org](https://nodejs.org) 에서 LTS 버전 설치
- **npm** v9 이상 (Node.js 설치 시 자동 포함)

버전 확인:
```bash
node -v
npm -v
```

### 2. 패키지 설치

```bash
npm install
```

### 3. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 OpenAI API 키를 입력합니다.

```bash
# .env.local
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

> **API 키 발급 방법**
> 1. [platform.openai.com](https://platform.openai.com) 로그인
> 2. 우측 상단 계정 → **API keys** 메뉴
> 3. **Create new secret key** 클릭 후 복사

### 4. 개발 서버 실행

```bash
npm run dev
```

### 5. 브라우저 접속

```
http://localhost:3000
```

온보딩 화면에서 프로필을 입력하면 바로 사용할 수 있습니다.

---

## 🔐 환경 변수 (Environment Variables)

| 변수명 | 필수 여부 | 설명 | 예시 |
|---|---|---|---|
| `OPENAI_API_KEY` | **필수** | OpenAI API 인증 키. GPT-4o-mini 모델 호출에 사용됩니다. | `sk-proj-...` |

> `.env.local` 파일은 Git에 커밋되지 않습니다 (`.gitignore` 기본 포함). API 키를 절대 공개 저장소에 업로드하지 마세요.

---

## 🗂️ 프로젝트 구조 (Project Structure)

```
fitcoach-ai/
├── app/
│   ├── layout.js               # 루트 레이아웃 (공통 네비게이션)
│   ├── page.js                 # 온보딩 화면 (/)
│   ├── home/page.js            # 대시보드 (/home)
│   ├── chat/page.js            # AI 채팅 (/chat)
│   ├── routine/page.js         # 루틴 체크리스트 (/routine)
│   ├── api/chat/route.js       # POST /api/chat — OpenAI 프록시
│   └── components/
│       └── AppShell.js         # 네비게이션 바 · 토스트 · 스피너
└── .agents/skills/fitcoach/
    ├── SKILL.md                # AI 스킬 정의
    ├── assets/prompt_templates.md
    ├── references/exercise_db.md
    └── scripts/generate_routine.js
```

---

## 🛠️ 기술 스택 (Tech Stack)

| 분류 | 기술 | 버전 |
|---|---|---|
| **Framework** | [Next.js](https://nextjs.org) (App Router) | 16.2.6 |
| **UI Library** | [React](https://react.dev) | 19.2.4 |
| **Styling** | [Tailwind CSS](https://tailwindcss.com) | v4 |
| **AI** | [OpenAI SDK](https://github.com/openai/openai-node) | v6 |
| **Model** | GPT-4o-mini | — |
| **Data Storage** | Browser `localStorage` | — |
| **Language** | JavaScript (ES2022+) | — |

---

## 📱 지원 환경 (Browser Support)

- 모바일 우선 설계, 390px 이상 모든 화면 지원
- 최신 Chrome · Safari · Edge · Firefox
- PWA 미지원 (브라우저 탭으로 실행)

---

## 📝 라이선스 (License)

MIT License — 자유롭게 사용·수정·배포 가능합니다.
