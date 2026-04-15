# ar_yo — GitHub + Vercel 배포 가이드

## 파일 구조
```
ar_yo/
├── api/
│   └── chat.js        ← Claude API 서버리스 함수
├── public/
│   └── index.html     ← AR + 캐릭터 메인 페이지
├── vercel.json        ← Vercel 라우팅 설정
└── package.json
```

## 배포 순서

### 1. GitHub 레포 만들기
- github.com → New repository → 이름: `ar_yo` → Create
- 이 폴더 파일 전부 올리기 (Upload files 또는 git push)

### 2. Vercel 연동
- vercel.com → Add New Project → GitHub 레포 선택
- Framework Preset: **Other**
- Root Directory: `.` (기본값)
- Deploy 클릭

### 3. 환경변수 설정 (중요!)
Vercel 대시보드 → Settings → Environment Variables
```
ANTHROPIC_API_KEY = sk-ant-여기에키
```
저장 후 **Redeploy** 클릭

### 4. 폰으로 테스트
Vercel이 주는 `https://ar-yo-xxxx.vercel.app` URL을 폰에서 열기
→ EXPERIENCE START 버튼 클릭 → 아리아 등장!
