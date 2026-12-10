# IPMS Lab. Homepage

부산대학교 기계공학부 **Intelligent Precision Manufacturing System (IPMS) Laboratory** 홈페이지입니다.
빌드 도구 없이 HTML/CSS/JS만으로 동작하며 GitHub Pages로 배포됩니다.

## 자주 하는 수정

| 하고 싶은 일 | 고칠 파일 |
|---|---|
| 논문·특허 추가 | `assets/data/publications.js` — 해당 연도 배열 맨 앞에 한 항목 추가 |
| 학생 입학/졸업 | `assets/data/members.js` — `graduate`에서 지우고 `alumni`에 추가 |
| 갤러리 행사 추가 | 사진을 `assets/img/gallery/<폴더>/01.jpg, 02.jpg …`로 넣고 `assets/data/gallery.js` 맨 위에 한 줄 추가 |
| 교수 이력·수상 | `professor.html` |
| 연구 내용 | `ai-driven-design.html`, `robotics.html`, `smart-manufacturing.html`, `multi-functional-devices.html` (분야를 추가하면 `site.js`의 `NAV`와 `index.html`의 Research 카드도 함께 수정) |
| 메뉴·푸터 | `assets/js/site.js` 상단의 `NAV`와 footer 부분 |
| 색상·글꼴 | `assets/css/style.css` 상단의 `:root` 변수 |

GitHub 웹에서 파일을 열고 ✏️(Edit) → 수정 → **Commit changes** 하면 1~2분 뒤 사이트에 반영됩니다.

학생 사진을 넣으려면 `assets/img/people/`에 사진을 올리고 `members.js`의 해당 학생에 `photo: "파일명.jpg"`를 추가하세요.

## 로컬에서 미리보기

```bash
python3 -m http.server 8000
# http://localhost:8000 접속
```

## 구조

```
index.html  professor.html  members.html  publications.html  teaching.html  gallery.html  contact.html
ai-driven-design.html  robotics.html  smart-manufacturing.html  multi-functional-devices.html
assets/
  css/style.css
  js/site.js           # 공통 헤더·메뉴·푸터, 목록 렌더링
  data/*.js            # 논문 / 구성원 / 갤러리 데이터
  img/                 # logo, headers, home, people, research, covers, gallery
```

> CSS/JS/데이터 파일을 고친 뒤에는 모든 `.html`의 `?v=날짜` 값을 새 날짜로 바꿔 주세요. 그래야 방문자 브라우저가 예전 파일을 쓰지 않습니다.

## 검색 엔진 (Google)

- `robots.txt`, `sitemap.xml`이 있어 검색 엔진이 사이트를 수집할 수 있습니다.
- 새 페이지를 추가하면 `sitemap.xml`에 `<url>` 한 줄을 추가하고, 그 페이지 `<head>`에 `description`·`canonical` 태그를 넣어 주세요.
- [Google Search Console](https://search.google.com/search-console)에 사이트를 등록하고 `https://ipmslab.github.io/sitemap.xml`을 제출하면 검색 노출이 빨라집니다.
