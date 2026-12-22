# MDL 홈페이지 수정 안내

경북대학교 Microstructure Design Laboratory 홈페이지입니다.
주소: https://mdl-page.github.io/ (구글 사이트 https://sites.google.com/view/microstructure-design 의 첫 화면에도 같은 화면이 들어 있습니다)

수정한 파일을 올리면 1~2분 뒤 사이트에 반영됩니다. 이미 열어 둔 창은 새로고침하면 새 내용이 나옵니다.

## 무엇을 고치려면 어디를 열까

| 고칠 내용 | 파일 | 찾는 표시 | 언제 |
|---|---|---|---|
| 최종 수정일 | `js/data.js` | `[1]` | 고칠 때마다 |
| 소식, 홈의 최신 소식 | `js/data.js` | `[2]` | 새 소식이 있을 때 |
| 논문 | `js/data.js` | `[3]` | 투고, 게재 확정, 권호 확정 |
| 학생, 졸업생 | `js/data.js` | `[4]` | 학기 시작과 끝 (학년은 매년 3월) |
| 장비 | `js/data.js` | `[5]` | 장비가 바뀔 때 |
| 방문 분석 측정 ID | `js/data.js` | `[6]` | 애널리틱스를 켜거나 끌 때 |
| 홈의 대표 논문 4편 | `index.html` | `[홈 6]` | 대표 논문을 바꿀 때 |
| 연구 주제 설명 | `index.html` | `[연구]`, `[홈 4]` | 연구 방향이 바뀔 때 |
| 교수님 소개와 이력 | `index.html` | `[구성원]` | 바뀔 때 |
| 주소, 호실, 전화 | `index.html` | `[연락처]` | 이사할 때 |
| 각 페이지 맨 위 사진 | `index.html` | `class="banner"` | 바꾸고 싶을 때 (가로 1600px 이상 권장) |
| 색 | `css/site.css` | `:root` | 디자인을 바꿀 때 |
| 첫 화면 초점 효과 | `js/hero.js` | `조절값` | 디자인을 바꿀 때 |

## 가장 쉬운 방법: 수정용 페이지

https://mdl-page.github.io/edit.html 을 컴퓨터에서 엽니다. 홈페이지와 똑같은 화면에서 글자를 눌러 고치고 사진을 넣은 뒤 `파일로 저장` 을 누르면 `MDL-edit-날짜.zip` 이 만들어집니다.

- **클로드에게 맡기기**: 그 zip 파일을 대화에 올리고 "이대로 홈페이지에 반영해줘" 라고 합니다.
- **직접 올리기**: 압축을 풀어 `index.html`, `js`, `img` 를 [업로드 화면](https://github.com/MDL-page/mdl-page.github.io/upload/main)에 끌어다 놓고 `Commit changes` 를 누릅니다.

수정용 페이지에서 고친 내용은 파일로 저장해 올리기 전까지 실제 홈페이지에 나타나지 않습니다. 주소를 아는 사람은 수정용 페이지를 열 수 있지만 홈페이지를 바꿀 수는 없습니다.

아래는 파일을 직접 고칠 때의 안내입니다. 각 파일 안에 복사해서 쓰는 양식과 설명이 한글로 적혀 있습니다.

## 고치는 순서

1. MDL-page 계정으로 GitHub에 로그인합니다.
2. 사진이 있으면 먼저 올립니다: [img 폴더에 사진 올리기](https://github.com/MDL-page/mdl-page.github.io/upload/main/img)
   - 이름은 `2027-01-beamtime-1.jpg` 처럼 영어 소문자, 숫자, 붙임표만 씁니다.
   - 가로 900px 정도로 줄여 올리면 빨리 열립니다.
3. 내용을 고칩니다: [js/data.js 편집하기](https://github.com/MDL-page/mdl-page.github.io/edit/main/js/data.js)
4. `Commit changes` 를 누르고, 메시지에 무엇을 고쳤는지 적습니다. 예) `소식 추가: 2027년 1월 빔타임`
5. 1~3분 뒤 홈페이지에서 확인합니다. 예전 화면이 보이면 Ctrl+F5 를 누릅니다.

구글 사이트는 이 홈페이지를 불러와 보여주므로 따로 고치거나 다시 게시할 필요가 없습니다.

## 화면이 이상해졌을 때

- 내용이 비어 보이면 방금 고친 곳의 쉼표나 따옴표가 빠졌는지 봅니다.
- 되돌리려면 [변경 기록](https://github.com/MDL-page/mdl-page.github.io/commits/main)에서 직전 버전을 열어 내용을 다시 붙여 넣습니다.

## 첨자

`js/data.js` 와 수정용 페이지에서 아래첨자는 `Mg_3Bi_2`, `Al_{0.5}`, 위첨자는 `Fe^{3+}` 로 적습니다.

## AI 와 검색엔진이 읽는 글

소식, 논문, 구성원, 장비 목록은 `index.html` 의 `auto` 구역에도 글로 들어 있습니다. 수정용 페이지에서 저장하면 자동으로 갱신됩니다. `js/data.js` 만 직접 고쳤다면 수정용 페이지를 한 번 열어 저장한 뒤 `index.html` 을 올려 주세요.

## 사진 출처

- `img/ring.jpg` (홈의 NSLS-II 항공사진): Image courtesy of Brookhaven National Laboratory. [원본](https://www.bnl.gov/newsroom/news.php?a=212507), [사용 조건](https://www.bnl.gov/newsroom/image-use.php). 출처 문구를 지우지 마세요.

## 폴더 구성

```
index.html        화면 뼈대와 고정 문구
css/site.css      디자인
js/data.js        소식, 논문, 구성원, 장비  ← 평소에는 이 파일만
js/site.js        화면을 그리는 코드
js/stats.js       방문 분석 (기록되는 항목 설명 포함)
js/hero.js        첫 화면 초점 효과
edit.html, js/edit.js   수정용 페이지
js/hero-data.js   첫 화면 그림 (고치지 않음)
img/              사진
```
