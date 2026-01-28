## Getting Started

이 프로젝트는 **Node.js v22.20.0** 환경에서 개발 및 테스트되었습니다.

API 요청 시 CORS 문제 해결 및 개발 편의를 위해 **Next.js Rewrites(Proxy)**를 사용하였습니다.

Installation:

```bash
npm install
```

run the development server:

```bash
npm run dev
```

<br />

# 주요 기술 스택

Framework: Next.js 16.1

Language: TypeScript

State : React Query (TanStack Query)

Form: React Hook Form + Zod

Styling: Tailwind CSS

<br />

# [AI 활용 요약]

- Cursor AI를 활용하여 UI 프로토타이핑, 라우팅, API 연동 등 반복적이고 정형화된 초기 작업을 신속하게 수행

- 작성된 코드의 중복 로직이나 비효율적인 분기문 등을 AI에게 재검토 요청하여 최적화

<br />

# [개발 프로세스]

## 1. AI 활용으로 초기 구현 가속화

- **Cursor AI 활용:** 프로젝트 초기 설계, 기본 UI 레이아웃, 라우팅 구조 설계, React Query를 이용한 API 연동 기초 작업 수행

- **성과:** 반복적인 보일러플레이트 코드 작성 시간을 단축하여 비즈니스 로직 설계에 집중할 수 있는 환경을 빠르게 구축

## 2. 아키텍처 개선 및 모듈화

- AI가 생성한 단일 파일 위주의 코드를 유지보수 용이한 구조로 재설계

- Input, Select 등 반복 사용되는 UI 요소를 공통 컴포넌트로 분리하며 재사용성을 증대

## 3. 폼(Form) 관리 로직 고도화

- **기존 문제:** AI가 생성한 사용자 입력 form에서 useState 기반의 방대한 상태 관리 코드로 인해 가독성 저하 및 렌더링 최적화 이슈 발생

- **개선:** React-Hook-Form과 Zod 도입을 통해 비제어 컴포넌트 기반으로 전환하며 복잡한 유효성 검사 로직을 선언적으로 처리

- **성과:** 유효성 검사 로직을 추가하면서도 전체 코드 라인 수 30% 이상 절감 & 폼 입력 퍼포먼스 개선

## 4. 디테일 보완 및 코드 품질 향상

- **기능 보완:** AI가 놓친 invalidateQueries 시점 처리, 데이터 타입 불일치 등 엣지 케이스를 직접 디버깅하여 데이터 무결성 확보

- **Gemini AI 활용:** 작성된 코드의 중복 로직이나 비효율적인 분기문 등을 AI에게 재검토 요청하여 더 간결한 로직으로 최적화하는 등 코드 리뷰 파트너로서 AI를 활용함
