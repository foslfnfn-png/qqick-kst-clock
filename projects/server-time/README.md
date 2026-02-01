# 서버시간 확인 사이트

정확한 서버 시간을 실시간으로 확인하는 미니 웹서비스.

## 📁 폴더 구조

```
server-time/
├── index.html    # 메인 페이지 (HTML + CSS + JS 통합)
├── robots.txt    # 크롤러 허용 설정
├── sitemap.xml   # SEO 사이트맵
└── README.md     # 이 파일
```

## 📄 파일별 역할

| 파일 | 역할 |
|------|------|
| `index.html` | 메인 페이지. 시간 표시, 서버 동기화, 스타일 모두 포함 |
| `robots.txt` | 검색엔진 크롤러 허용 + 사이트맵 위치 |
| `sitemap.xml` | SEO용 사이트맵 (도메인 수정 필요) |

## ⚙️ 기능

- ✅ 실시간 시간 표시 (밀리초 단위)
- ✅ WorldTimeAPI 서버 동기화
- ✅ 1분마다 자동 재동기화
- ✅ 오프라인 시 로컬 시간 폴백
- ✅ 모바일 반응형 UI

## 🚀 배포 방법

### Cloudflare Pages

1. GitHub에 이 폴더 업로드
2. [Cloudflare Pages](https://pages.cloudflare.com) 접속
3. "Create a project" → GitHub 연결
4. 빌드 설정:
   - Build command: (비워두기)
   - Build output directory: `/` 또는 `server-time`
5. 배포 완료!

### Vercel

1. GitHub에 이 폴더 업로드
2. [Vercel](https://vercel.com) 접속
3. "Import Project" → GitHub 연결
4. Framework Preset: `Other`
5. 배포 완료!

### 수동 배포

그냥 `index.html`을 아무 웹서버에 올리면 됨.

## 💰 애드센스 삽입 위치

`index.html`에서 `광고 영역` 텍스트를 찾아 애드센스 코드로 교체:

```html
<!-- 상단 배너 (728x90 / 320x50) -->
<div class="ad-top">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXX" crossorigin="anonymous"></script>
  <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-XXXXXXXX" data-ad-slot="XXXXXXXX" data-ad-format="auto"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>

<!-- 중간 배너 (336x280) -->
<div class="ad-middle">
  <!-- 동일한 방식으로 삽입 -->
</div>
```

## 📝 배포 전 체크리스트

- [ ] `sitemap.xml`에서 도메인 수정
- [ ] `robots.txt`에서 도메인 수정
- [ ] `index.html`의 `<link rel="canonical">`에 도메인 추가
- [ ] 애드센스 코드 삽입
- [ ] Google Search Console 등록

## 🔧 API

무료 API 사용: [WorldTimeAPI](https://worldtimeapi.org)
- 요청 제한: 없음 (합리적 사용)
- 대안: `timeapi.io` (백업용)
