# 🚀 SaaS Template

Next.js 14 + Firebase + GitHub Actions로 자동화된 SaaS 시작 템플릿.

원철님 기존 프로젝트(StockPulse PRO, 한약 원가관리 시스템)의 **검증된 패턴**을 그대로 차용했습니다.

---

## ⚡ 빠른 시작

### 1. 이 템플릿으로 새 repo 생성
GitHub에서 이 repo 페이지 → **"Use this template"** 버튼 클릭 → 새 repo 이름 입력

### 2. 클론 후 자동 셋업
```bash
git clone https://github.com/loverjwc-eng/<새 repo 이름>.git
cd <새 repo 이름>
npm install
npm run setup    # 대화형 마법사가 .env.local 자동 생성 + Firebase 연결
```

### 3. 개발 시작
```bash
npm run dev              # http://localhost:3000
npm run emulators        # Firebase 에뮬레이터 (Auth/Firestore)
```

### 4. 배포
```bash
npm run deploy:staging      # 스테이징 채널 배포
npm run deploy:production   # 프로덕션 배포
```

또는 **main 브랜치에 push만 해도 GitHub Actions가 자동 배포**합니다.

---

## 🤖 자동화된 것들

이 템플릿으로 시작하면 **이미 켜져있는 자동화**:

| 기능 | 동작 시점 | 동작 내용 |
|------|----------|----------|
| **PR 미리보기** | PR 생성 시 | Firebase 임시 채널에 7일짜리 미리보기 자동 배포 |
| **프로덕션 배포** | main 머지 시 | Firebase Live 채널 자동 배포 |
| **타입 체크** | 모든 push/PR | TypeScript 컴파일 에러 사전 차단 |
| **린트** | 모든 push/PR | 코드 스타일 자동 검사 |
| **의존성 업데이트** | 매주 월요일 9시 | Dependabot이 npm 패키지 업데이트 PR 자동 생성 |
| **보안 패치** | 즉시 | 취약점 발견 시 즉시 PR (Settings에서 활성화) |
| **GitHub Actions 업데이트** | 매월 | CI/CD 워크플로우 액션 자동 업데이트 |

---

## 🔑 GitHub Secrets 등록 필수

자동 배포가 작동하려면 repo Settings → Secrets에 다음을 등록:

```
FIREBASE_SERVICE_ACCOUNT       # Firebase Console 서비스 계정 JSON 전체
FIREBASE_PROJECT_ID            # 예: stockpulse-pro
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
```

`npm run setup` 실행하면 등록 안내가 나옵니다.

---

## 📁 폴더 구조

```
.
├── .github/
│   ├── workflows/
│   │   ├── deploy.yml        # main → 프로덕션 자동 배포
│   │   └── preview.yml       # PR → 미리보기 자동 배포
│   └── dependabot.yml        # 의존성 자동 업데이트
├── scripts/
│   └── setup.mjs             # 자동 셋업 스크립트 (npm run setup)
├── src/
│   ├── app/                  # Next.js App Router
│   ├── components/           # 재사용 컴포넌트
│   ├── lib/
│   │   └── firebase.ts       # Firebase 초기화
│   └── types/
├── firebase.json             # Hosting + Firestore + Emulators
├── firestore.rules           # 한약 시스템 패턴 (auth!=null)
└── package.json
```

---

## 🛠 명령어 모음

```bash
npm run setup              # 자동 셋업 (최초 1회)
npm run dev                # 개발 서버
npm run emulators          # Firebase 에뮬레이터
npm run build              # 프로덕션 빌드
npm run type-check         # TypeScript 검증
npm run lint               # ESLint
npm run preview:staging    # 스테이징 미리보기
npm run preview:production # 프로덕션 미리보기
npm run deploy:staging     # 스테이징 배포
npm run deploy:production  # 프로덕션 배포
```

---

## 🎯 원철님 작업 패턴 반영 사항

- **"캐시 문제" 표현 금지** → CLAUDE.md에 명시
- **자율적 추가 기능 금지** → CLAUDE.md에 명시
- **Firebase v10.14.1 고정** → 한약 원가관리 시스템과 동일 버전
- **Static Export** → Firebase Hosting과 정합 (StockPulse 패턴)
- **한국어 커밋 컨벤션** → feat/fix/chore/refactor

---

## 📝 라이선스

MIT
