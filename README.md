# 알파인스타즈 코리아 자사몰 스킨 (로그넷 NS CSS)

[alpinestars-korea.com](https://www.alpinestars-korea.com/front/) 자사몰의 디자인(CSS)을 관리하는 저장소입니다.
로그넷 헤더에 아래 주소 하나만 걸어 두면, 이 저장소의 파일을 고칠 때마다 사이트에 자동으로 반영됩니다(약 10분 이내).

```html
<link rel="stylesheet" href="https://yourose-creator.github.io/lognet/ns-live.css">
```

> 현재 `ns-live.css` = **시안 A**. 투표 결과가 나오면 선정된 시안으로 교체합니다.

## 시안 한눈에 보기

| 시안 | 이름 | 느낌 | 특징 | 완성 CSS |
|---|---|---|---|---|
| **시안 A** | NS 기존 스킨 | 지금 쓰는 NS 디자인을 다듬은 버전 | 흰 바탕 · 숫자+막대 슬라이드 표시 · 흰 라벨 | [시안A_ns.css](dist/%EC%8B%9C%EC%95%88A_ns.css) |
| **시안 B** | Gallery White | 넓은 여백과 가는 선으로 정돈된 갤러리 느낌 | 흰 바탕 · 흐려지며 넘김+줌아웃 · 흰 라벨 | [시안B_ns.css](dist/%EC%8B%9C%EC%95%88B_ns.css) |
| **시안 C** | Paddock Night | 검정 바탕의 묵직하고 강렬한 레이싱 느낌 | 메인만 검정 바탕 · 오른쪽 세로 막대 · 검정 라벨 | [시안C_ns.css](dist/%EC%8B%9C%EC%95%88C_ns.css) |
| **시안 D** | Lookbook | 사진을 크게 쓴 룩북(화보집) 느낌, BEST 순위 번호 | 흰 바탕 · 어둠에서 밝아지며 등장 · 검정 라벨 | [시안D_ns.css](dist/%EC%8B%9C%EC%95%88D_ns.css) |

전체 비교 이미지: [PC](images/0_%EC%A0%84%EC%B2%B4_PC.png) · [모바일](images/0_%EC%A0%84%EC%B2%B4_MO.png) · [상품 목록·상세](images/0_%EC%A0%84%EC%B2%B4_%EB%AA%A9%EB%A1%9D%EC%83%81%EC%84%B8.png)

## 시안 A — NS 기존 스킨
지금 쓰는 NS 디자인을 다듬은 버전

| PC | 모바일 |
|---|---|
| <img src="images/%EC%8B%9C%EC%95%88A_PC.jpg" width="480"> | <img src="images/%EC%8B%9C%EC%95%88A_MO.jpg" width="240"> |

## 시안 B — Gallery White
넓은 여백과 가는 선으로 정돈된 갤러리 느낌

| PC | 모바일 |
|---|---|
| <img src="images/%EC%8B%9C%EC%95%88B_PC.jpg" width="480"> | <img src="images/%EC%8B%9C%EC%95%88B_MO.jpg" width="240"> |

## 시안 C — Paddock Night
검정 바탕의 묵직하고 강렬한 레이싱 느낌

| PC | 모바일 |
|---|---|
| <img src="images/%EC%8B%9C%EC%95%88C_PC.jpg" width="480"> | <img src="images/%EC%8B%9C%EC%95%88C_MO.jpg" width="240"> |

## 시안 D — Lookbook
사진을 크게 쓴 룩북(화보집) 느낌, BEST 순위 번호

| PC | 모바일 |
|---|---|
| <img src="images/%EC%8B%9C%EC%95%88D_PC.jpg" width="480"> | <img src="images/%EC%8B%9C%EC%95%88D_MO.jpg" width="240"> |

## 참고 사항
1. **적용 후에도 수정할 수 있습니다.** 색상·글자 크기·여백·라벨 등을 조금씩 바꿔 올리면 10분 안팎으로 사이트에 반영됩니다.
2. **인스타그램 영역은 크기를 맞출 수 없습니다.** 외부 위젯(LightWidget)이라 어느 시안이든 사진 크기가 들쑥날쑥합니다.
3. **메인 배너·Stories & Guides 사진 속 글자는 모든 시안이 같습니다.** 글자가 이미지 안에 들어 있어서, 바꾸려면 글자 없는 이미지를 새로 만들어야 합니다.
4. **상품 사진·상품명·가격·메뉴 구성은 모든 시안이 같습니다.** 달라지는 것은 색, 글자, 배치, 슬라이드 효과, NEW·BEST 라벨입니다.
5. **시안 C는 메인 화면만 검정 바탕입니다.** 상품 목록·상세 페이지는 글씨가 잘 보이도록 흰 바탕을 씁니다.

## 시안 바꾸는 법 (투표 후)
`dist/plan-x.css` 중 선정된 파일의 내용을 `ns-live.css`에 그대로 덮어쓰면 끝입니다.
(또는 `build.py` 마지막 줄의 `시안A_ns.css`를 선정 시안으로 바꾸고 실행)

시안을 직접 미리 보고 싶다면 헤더 주소의 `ns-live.css`를 아래 중 하나로 잠깐 바꾸면 됩니다.

| 시안 | 미리보기 주소 |
|---|---|
| 시안 A | `https://yourose-creator.github.io/lognet/dist/plan-a.css` |
| 시안 B | `https://yourose-creator.github.io/lognet/dist/plan-b.css` |
| 시안 C | `https://yourose-creator.github.io/lognet/dist/plan-c.css` |
| 시안 D | `https://yourose-creator.github.io/lognet/dist/plan-d.css` |

## 폴더 구조
```
ns-live.css          ← 실제 사이트에 걸린 파일 (지금은 시안 A)
dist/
  시안A~D_ns.css     ← 시안별 완성 CSS (공유·보관용)
  plan-a~d.css       ← 같은 내용의 영문 이름 사본 (미리보기 주소용)
images/
  0_전체_PC.png, 0_전체_MO.png, 0_전체_목록상세.png   ← 4개 시안 비교
  시안A~D_PC.jpg, 시안A~D_MO.jpg                      ← 투표용 시안별 이미지
src/
  ns-original.css    ← 처음 받은 원본 NS 스킨 (모든 시안의 바탕)
  plan-b.css, plan-c.css, plan-d.css   ← 시안 B·C·D에서 덧입힌 부분
build.py             ← src를 합쳐 dist와 ns-live.css를 만드는 스크립트
```

> ⚠️ 공개 저장소입니다. 비밀번호·API 키 같은 정보는 절대 올리지 마세요.
