# CLAUDE.md - AI 협업 지침

> 이 파일은 Claude/Cursor 등 AI가 이 프로젝트를 작업할 때 **항상 첫 번째로 읽는** 컨텍스트 파일입니다.

---

## ⚠️ 절대 규칙 (원철님 지정)

### 1. "캐시 문제" 표현 금지
문제 발생 시 "캐시 때문일 거예요" 같은 표현은 금지. 실제 코드/배포/환경변수 문제를 **먼저 확인**할 것.

### 2. 자율적인 기능 추가 금지
요청하지 않은 기능을 임의로 추가하지 말 것. 요청한 것만 구현. 추가 제안이 있다면 구현 전에 먼저 묻기.

### 3. 환경변수는 반드시 `.env.example`에 먼저 기록
새 환경변수가 필요하면:
1. `.env.example`에 키 추가 (값은 비워두기)
2. `.env.local`에 실제 값 추가
3. GitHub Secrets에 등록 (자동 배포용)

---

## 🏗️ 기술 스택

- **프레임워크**: Next.js 14 (App Router, Static Export)
- **백엔드**: Firebase v10.14.1 (Auth + Firestore + Hosting)
- **스타일**: Tailwind CSS
- **타입**: TypeScript (strict mode)
- **테스트**: Playwright
- **CI/CD**: GitHub Actions
- **의존성 관리**: Dependabot (그룹화된 주간 PR)

## 📁 폴더 규칙

```
src/
├── app/          # 페이지 + 레이아웃 (App Router)
├── components/   # 재사용 UI 컴포넌트
├── lib/          # 유틸 함수 + SDK 초기화
│   └── firebase.ts  # Firebase 단일 진입점
└── types/        # 공통 타입 정의
```

- `@/` alias는 `./src/` 를 의미
- Firebase 인스턴스는 항상 `@/lib/firebase` 에서 import
- 페이지 컴포넌트는 `'use client'` 필요 시 명시

## 🔥 Firebase 사용 규칙

### Firestore 룰 패턴 (한약 시스템과 동일)
- 모든 컬렉션은 기본적으로 `auth!=null` 필요
- 사용자별 개인 데이터는 `/users/{uid}/` 하위에 저장
- 공개 데이터는 `/public/` 컬렉션에 저장

### Firestore 컬렉션 명명
- 복수형 + 영문 소문자 (예: `users`, `prescriptions`, `monthly_sales_v2`)
- 한국어 키 사용 가능 (한약 시스템 패턴)

## 📝 커밋 컨벤션

```
feat: 새 기능 추가
fix: 버그 수정
chore: 설정 / 의존성 / 문서
refactor: 리팩토링 (동작 변화 없음)
style: 코드 포맷팅
test: 테스트 추가/수정
docs: 문서 수정
```

예: `feat: 사용자 프로필 편집 페이지 추가`

## 🚀 배포 흐름

1. 기능 브랜치에서 작업 → push
2. PR 생성 → **자동으로 미리보기 채널 배포** (7일)
3. 리뷰 후 main에 머지 → **자동으로 프로덕션 배포**
4. `deploy:production` 수동 실행은 **긴급 시에만**

## 🎯 작업 시 체크리스트

새 기능 추가할 때 AI가 자동으로 체크할 항목:

- [ ] TypeScript 타입 정의 (`src/types/`)
- [ ] Firestore 룰 업데이트 필요 여부 (`firestore.rules`)
- [ ] 환경변수 추가 시 `.env.example` 업데이트
- [ ] 영향받는 페이지의 SSG 호환성 (Static Export)
- [ ] 한국어 UI 텍스트 사용

## 🔗 관련 프로젝트

같은 패턴을 사용하는 원철님의 다른 프로젝트:
- **StockPulse PRO** (`stockpulse-pro`) - Next.js 14 + Firebase
- **한약 원가관리** (`hamsa-23d59`) - Firebase v10.14.1 + Firestore Rules
