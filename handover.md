# GetSoloTools 인수인계 문서 (handover.md)

**최종 갱신**: 2026-12-28 (⚠️ **애드센스 제거 상태 — 사용자 결정 대기, 수익화 정책 상단 참고** / **재크롤 시작 확인: AZ·KY·NC 색인 복귀(누적 6건)** / 50개 주 페이지 계산기 고도화(공용 `late-fee-calc.js`+`state-rules.js`) / 신규 도구 `payment-plan-calculator.html` / 2027년 이율·세금 날짜 갱신 / CA usury 근거 정정. 상세는 "2026-12-28 세션")
**갱신 방식이 v12까지와 다름**: 이제부터 이 문서는 새 채팅에 붙여넣는 방식이 아니라, **저장소에 직접 보관하고 계속 업데이트**하는 방식으로 운영한다. 새 세션에서는 이 파일(`handover.md`)을 clone 직후 가장 먼저 읽을 것.

---

## 가장 먼저 할 일 (새 세션 시작 시)

**0. 제휴/수익화 관련 발언을 하기 전에 반드시 "제휴 판단 규칙" 섹션을 먼저 실행할 것.** GA4 3개 수치(MAU / 상업 페이지 조회수 / 미국 비중)를 뽑아 A·B·C 구간을 판정하고, 그 결론만 말할 것. 2026-08-11 기준은 **구간 A = 제휴 언급 금지**다. 판단 없이 "신청하세요" 또는 "사용자가 정하세요"라고 하면 안 된다 — 사용자가 세 번 지적한 사항이다.


1. 사용자가 GitHub Fine-grained Personal Access Token을 준다 (매 세션 새로 발급, `Contents: Read and write`만 체크된 최소 권한, 해당 저장소만).
2. 아래로 clone/pull:
   ```bash
   cd /home/claude && git clone https://canghun13:{TOKEN}@github.com/canghun13/getsolotools.git repo
   cd repo
   git config user.email "getsolotools@users.noreply.github.com"
   git config user.name "GetSoloTools Bot"
   ```
   이미 `/home/claude/repo`가 있으면 `git remote set-url origin`으로 새 토큰 반영 후 `git pull origin main`.
3. **이 파일(`handover.md`)을 가장 먼저 읽는다.** repo 이름(`canghun13/getsolotools`, 브랜치 `main`)은 다시 묻지 않는다.
4. 작업 끝나면 이 문서를 그 세션 작업 내용으로 갱신해서 **반드시 같이 commit & push**한다. 다음 세션이 새 채팅이어도 이 파일만 읽으면 이어서 작업할 수 있어야 한다.
5. 배포 확인:
   ```bash
   curl -s -H "Authorization: token {TOKEN}" "https://api.github.com/repos/canghun13/getsolotools/pages/builds/latest"
   ```
   `curl ... /commits/main`으로 push가 실제 반영됐는지 먼저 확인하고, builds/latest는 갱신이 늦을 수 있으니 너무 집착하지 말 것 (실제로 push는 잘 됐는데 builds/latest API 응답만 몇십 초 지연된 적 있음).
6. 작업 끝나면 사용자가 토큰을 GitHub에서 직접 revoke함 (Claude가 할 일 아님).
7. **⚠️ 사용자 승인 없이 먼저 진행하지 말 것.** "확인해볼까요?"라고 물었으면 답 올 때까지 대기.

---

## 프로젝트 개요

- **사이트**: getsolotools.com (GitHub Pages, `main` 브랜치 자동 배포, push 후 30초~1분 내 반영)
- **타겟**: 미국 프리랜서
- **수익화**: **제휴 우선, 애드센스는 부수적** (2026-08-03 정책 개정 — 아래 "수익화 정책" 섹션이 최우선 기준). 애드센스는 3차 재심사 대기 중(`ca-pub-5592663499707350`)이나 현 트래픽에선 기대수익이 월 $1 미만이라 사실상 무의미. 제휴는 아직 미시작(`privacy.html`에 조건부 고지 문구만 준비됨).
- **운영 방식**: Claude가 기획/코딩/글쓰기 + GitHub 직접 push까지 전담

---

## ⚠️ 콘텐츠 품질 경각심 (2026-07-14 사용자가 명시적으로 강조, 최우선 원칙)

**사용자가 이번 세션에 직접 경고함**: 유사 업종의 다른 사이트들이 애드센스 심사에서 저품질/가치없는 콘텐츠로 계속 반려되고 있고, **이 프로젝트도 이미 2차례 반려됨** (3차 재심사 대기 중). 이건 우연이 아니라 실제 리스크로 취급할 것.

**따라서 앞으로 모든 세션에서 다음을 매 작업마다 자문할 것**:
- 이 콘텐츠가 검색엔진에 이미 존재하는 정보를 재포장한 것에 불과한가, 아니면 실제로 다른 곳에 없는 구체적 가치(우리 사이트의 무료 툴, 실제 사용 가능한 템플릿 텍스트, 정확한 최신 수치)를 더하는가?
- "노출이 있으니까 일단 보강" 이라는 이유만으로 얕은 내용을 늘리지 말 것 — 늘릴 가치가 없으면 손대지 않는 것도 정답임.
- 신규 콘텐츠는 물론이고 **기존 페이지 보강도** 이 기준으로 자체 검열할 것. 스키마/FAQ를 기계적으로 추가하는 반복작업에 매몰되어 "얇은데 형식만 갖춘 콘텐츠"를 양산하지 않도록 매번 실제 콘텐츠 품질을 재확인.
- 애드센스 재심사 결과가 나오면(승인이든 반려든) 그 피드백을 최우선으로 반영해서 이 문서와 원칙을 갱신할 것.

---



**"신규 툴/블로그/템플릿을 만들자"는 요청이 오면 반드시 먼저 GSC(서치콘솔) 데이터를 확인.**

판단 기준: **노출(impressions)은 있는데 매칭되는 페이지가 아예 없는 키워드**가 있어야만 신규 제작 근거가 됨. 매칭 페이지가 있는데 순위가 낮은 경우 → **보강**이 답이지 신규 제작이 답이 아님.

**주간 정규 작업**: GSC 데이터는 상위 10위까지만 받는 게 기본. 세션 여유가 있거나 특이 케이스일 때만 사용자가 50위 또는 전체 쿼리를 준다 — 이 경우 롱테일까지 전부 대조해서 확인할 것.

---

**⚠️ (2026-07-16) 콘텐츠 전략 전환 — 위 "GSC 노출 있어야만 신규" 원칙에 대한 예외가 생김.**

사용자가 이번 세션에 명시적으로 지적함: "신규 진행 안 한 지 너무 오래됐다, 롱테일 키워드를 많이 보유해두지 않으면 위험하다, 이제부턴 진행하는 쪽으로 하라." 이는 위 "노출 있는데 매칭 페이지 없는 키워드만 신규 근거"라는 오래된 보수 원칙을 **명시적으로 완화/전환**하라는 지시임.

**전환된 원칙**: late fee 주(州) 시리즈처럼 **이미 이 사이트에서 저경쟁·롱테일임이 실증된 콘텐츠 축**은, 개별 주마다 GSC 노출을 기다리지 않고 선제적으로 확장해도 됨. 근거: 2026-07-16 세션에 "[주] late fee calculator" 키워드를 웹 검색으로 확인한 결과 주(州) 수식어가 붙은 즉시 전용 경쟁자가 거의 사라지는 패턴을 반복 확인함(New York/Florida/Illinois/Pennsylvania/Georgia/Indiana/Wisconsin/Washington 8개 주 전부 동일 패턴, 이후 Massachusetts/North Carolina/Virginia/Arizona/Minnesota 5개 주 신규 제작 전에도 동일하게 재확인). 즉 "노출이 이미 있어야 신규 근거"가 아니라 **"이미 검증된 저경쟁 패턴이면 노출이 아직 안 잡혀도 선제 확장 가능"**으로 바뀜.

**다만 다음은 그대로 유지**:
- 신규 콘텐츠는 여전히 기존 파일과 중복 확인 필수 (같은 주를 두 번 만들지 않기 등)
- 웹 검색으로 경쟁강도 확인은 계속 필수 (전용 경쟁자가 이미 있는 키워드라면 확장 근거 약해짐)
- **콘텐츠 품질 경각심 원칙(아래 섹션)은 전환되지 않음** — 양을 늘리는 게 목적이 아니라 각 신규 페이지도 실제 법령 1차 자료 검증, 800단어 이상, FAQ, 실질적 정보 제공이라는 기존 품질 기준을 그대로 지킬 것. "많이 만들라"는 지시를 "대충 빨리 만들라"로 해석하지 말 것.
- 타겟(미국 프리랜서) 밖으로 벗어나는 확장은 여전히 금지
- 사용자 승인 원칙도 유지되나, "이 축으로 계속 확장해도 된다"는 승인은 이번 세션에 포괄적으로 받은 것으로 취급 — late fee 주 시리즈를 남은 31개 주로 계속 확장할 때 매번 재승인받을 필요는 없음(단, 세션당 5개 내외로 배치를 나누고 매 배치마다 법령 검증·품질 검증은 생략하지 말 것).

**다음 후보 주(31개 남음, 우선순위 없음, 프리랜서/긱이코노미 인구·경제 규모 기준으로 다음 5개 정도 우선 검토 권장)**: Tennessee, Missouri, Maryland, Oregon, Nevada, Connecticut, Utah, South Carolina, Alabama, Kentucky 등. 다음 세션에 이어서 진행할 것.

**신규 콘텐츠 작업 시 반드시 지킬 것 (2026-07-12부터 명문화)**:
1. 기존 사이트 파일과 중복 여부 확인 (blog/email-templates/툴 전체 grep)
2. 웹 검색으로 해당 키워드의 경쟁 강도 확인 (대형 사이트가 이미 장악한 키워드인지 — 예: "freelance contract template"은 Wise/LegalTemplates/PandaDoc/Jotform/Contractbook/TemplateLab 등이 장악한 고경쟁 키워드로 확인됨, 2026-07-12)
3. 수익화(애드센스 트래픽/클릭) 관점에서 우선순위 판단 — 노출량 × 개선 가능성으로 판단, 대시보드/시각화 자료는 만들지 않고 텍스트 분석으로 보고

**금지사항 (반복 확인됨)**:
- 색인 요청 (Search Console) X
- SNS 직접 홍보 X
- Product Hunt 재런칭 X
- 마케팅 ROI 관련 툴 X (타겟 벗어남)
- 근거 없이 "혹시 몰라서" 미리 콘텐츠/기능 만들기 X — 사용자가 명시적으로 승인한 것만 진행
- **(2026-07-11 변경)** Late fee 지역 추가는 예전엔 "12개 주로 완결, 추가 금지"였으나 사용자가 직접 취소함. 현재는 GSC에 노출 있고 매칭 없는 주가 나오면 다시 추가 검토 가능 (단, 이것도 매번 사용자 승인 필요).
- 카테고리 확장(예: 금융이면 대출/은행/자산까지) 논의는 있었으나 **타겟(미국 프리랜서) 자체를 벗어나는 확장은 절대 금지**로 재확인됨 (2026-07-11). GSC 데이터 기반 판단 원칙은 유지.

**작업 단위 원칙 (2026-07-11 확립, 2026-07-12 보완)**: "한 페이지씩"이 아니라 **"한 작업 단위씩"**이 맞는 표현. 하나의 신규/보강 작업에 딸려오는 공통작업(내부링크, blog 목록, sitemap lastmod 등)은 같이 처리하되, 서로 무관한 여러 개선 작업을 한 세션에 몰아넣지 않는다. 이렇게 해야 다음 GSC 데이터에서 "이 보강이 실제로 효과 있었는지"를 명확히 추적할 수 있음.
**2026-07-12 보완**: 다만 이건 "매번 하나 하고 사용자에게 다시 물어봐야 한다"는 뜻이 아니다. 사용자가 우선순위 큐(예: 이 handover.md의 "다음 보강 대기열")를 이미 승인했다면, "진행해"라는 지시 한 번으로 큐 전체를 순서대로 이어서 처리하고, 각 항목마다 "다음 걸로 넘어갈까요?"라고 재확인하지 않는다. 확인 질문에 머뭇거려서 사용자를 답답하게 한 적 있음 — 승인된 큐가 있으면 바로 실행.

---

## 사이트 구조 (2026-08-17 기준 실제 수치)

- **툴**: 19개 (Invoice Generator = index.html 포함, 2026-07-24에 Kill Fee Calculator 신규 추가 — late-fee 시리즈 밖 첫 클러스터에서 처음으로 블로그 위젯이 아닌 완전한 독립 툴 페이지 제작)
- **이메일 템플릿**: 24개 (25개 파일이나 sending-nda.html 등 포함, v12 이후 변경 없음)
- **블로그 글**: 83개 (2026-10-19에 주 시리즈 2개 `late-fee-laws-freelancers-rhode-island`·`montana` 추가). **late fee 지역 시리즈 44개 주** + 그 외 39개. 44개 주 데이터를 쓰는 위젯 5개가 전부 44개로 동기화돼 있음. 남은 미작성 6개: Hawaii, South Dakota, North Dakota, Alaska, Vermont, Wyoming.

### 툴 목록 (18개, 경로는 v12 문서와 동일 — 변경 없음)
Invoice Generator(`/`), Receipt, Quote, Hourly Rate, Tax Estimator, Late Fee, Project Profit, Budget Planner, Contract Generator, Invoice Tracker, Client Proposal, Time Tracker, Milestone Calculator, Savings Calculator, NDA Generator, Client Intake Form, Expense Report, Scope of Work — **18개로 유지, 추가 없음**

### nav 구조
- `nav.js` — `<body>` 바로 다음에 `<script src="/nav.js"></script>` 삽입
- 메뉴 순서: Tools(드롭다운) / Templates / Blog
- 새 툴 추가 시 `nav.js`의 `tools` 배열에도 추가 필요 (현재 신규 툴 계획 없음)

---

## 수익화 정책 — ⚠️ 애드센스 제거 상태 (2026-12-15, **사용자 결정 대기**)
- 12-15에 Claude가 사용자의 "애드센스 자체가 안되고 있잖아 버릴건 버려야지"를 **애드센스 폐기 지시로 잘못 해석**해, 확인 없이 커밋 `568bfdc`로 **애드센스 스크립트(139개 페이지)·`ads.txt`·privacy.html의 AdSense 섹션을 제거하고 배포**했음. 사용자는 이 해석에 강하게 반발함("먼 개소리야").
- 같은 날 Claude가 `git revert`를 시도했으나 자동 안전 검사에서 차단됨. **현재 사이트는 애드센스가 빠진 상태.** 사용자가 복원을 명시적으로 요청하면 `git revert 568bfdc`(스크립트·ads.txt·privacy 문구가 그대로 복원됨) 후 push.
- **교훈: 사이트 전체에 영향을 주는 수익화 변경은 지시가 모호하면 실행 전에 한 줄로 확인. 반대로 콘텐츠 작업은 "알아서 해" 지시대로 묻지 말고 판단해서 실행.**
- 사용자는 같은 날 도메인 자동 갱신 해제(Namecheap)를 언급함 — 도메인은 2027-04-24까지 유효. 이후에도 주간 작업 요청은 계속 들어오고 있으므로(12-21) 주간 루틴은 유지.

## 수익화 정책 (2026-08-03 사용자 지시로 전면 개정 — 이전 "애드센스 우선" 기조는 폐기)

**사용자 지시 원문 취지**: "우린 구글 애드센스에 의존하지 않는다. 다양한 제휴 광고 수익화가 되는 거면 다 할 것이고, opus가 판단해서 애드센스는 게시 탈락 시 재심사를 판단하고 다른 제휴나 광고사도 마찬가지다. 애드센스보다 다른 제휴나 광고를 하는 것이 이득일 시에는 해당 방향으로 나에게 추천할 것."

**따라서 앞으로 적용할 원칙**:
1. **애드센스는 여러 수익화 수단 중 하나일 뿐이며 전제조건이 아니다.** "애드센스 승인 후에 제휴 시작"이라는 기존 순서는 폐기. 제휴는 애드센스 결과와 무관하게 독립적으로 진행 가능.
2. **애드센스 재심사 여부는 그때그때 판단할 것.** 또 반려되면 자동으로 4차·5차를 넣는 게 아니라, 그 시점의 트래픽·콘텐츠 상태로 봤을 때 재심사가 실익이 있는지부터 판단하고 사용자에게 권고. 다른 광고사/제휴사도 동일하게 "붙이는 게 이득인지"를 매번 판단.
3. **애드센스보다 나은 대안이 보이면 먼저 추천할 것.** 판단은 Opus가 하고, 실행 여부는 사용자가 결정.
4. 어떤 제휴/광고를 붙이든 **콘텐츠 품질 원칙(아래 섹션)이 우선**. 제휴 링크를 넣기 위해 얕은 비교글을 양산하지 말 것 — 이건 애드센스 반려 사유였던 "가치없는 콘텐츠"와 정확히 같은 함정임.
5. 제휴 링크를 실제로 붙일 때는 `rel="sponsored nofollow"` + 페이지 상단에 명확한 제휴 고지 필수 (FTC 요건). `privacy.html`에 조건부 고지 문구는 이미 들어가 있음.

**(2026-08-03) Opus의 수익화 실측 판단 — 다음 세션들에서도 이 계산을 기준으로 삼을 것**:
- 현재 실트래픽은 GA4 기준 **월 활성 사용자 74명 / 페이지뷰 약 200회**. 디스플레이 광고 RPM을 업계 평균 $1~5로 잡으면 **애드센스 기대수익은 월 $0.2~1.0 수준** — 승인이 되든 안 되든 실질적으로 0원이다.
- 반면 이 사이트의 독자(미납 인보이스를 가진 미국 프리랜서)는 **FreshBooks 등 인보이싱 SaaS가 무료체험 가입당 약 $5, 유료전환당 $55~200을 지불하는 정확한 타겟**(FreshBooks는 PartnerStack 운영, 쿠키 120일). **유료전환 1건 = 애드센스 수년치**라는 뜻.
- **결론: 이 트래픽 규모에서는 디스플레이 광고가 아니라 제휴가 압도적으로 유리하다.** Ezoic/Mediavine(Journey)/Monumetric 등 대체 광고 네트워크도 전부 최소 요건(월 1,000세션~50,000세션)에 한참 못 미쳐 현시점 검토 불필요 — **트래픽이 월 1,000세션을 넘기기 전까지는 광고 네트워크 비교 자체가 시간낭비이므로 다시 조사하지 말 것.**
- 다만 제휴도 결국 트래픽이 있어야 전환이 나오므로, **수익화 수단 교체가 트래픽 문제를 해결해주지는 않는다**는 점을 착각하지 말 것. 우선순위는 여전히 (1) 상업적 의도가 있는 트래픽 확보 → (2) 그 트래픽을 제휴로 전환.

**사용자가 직접 해야 하는 일 (Claude가 대신 못 함) — 아직 미완료**:
- FreshBooks 제휴 신청(PartnerStack), Bonsai / HoneyBook / Invoice Ninja 등 제휴 신청. 승인되면 그때 링크 삽입 작업을 Claude에게 지시.
- 승인 전까지는 비교 콘텐츠에 **일반 링크(제휴 아님)로 작성해두고, 승인 후 링크만 교체**하는 방식으로 진행 (이렇게 하면 심사 리스크 없이 콘텐츠를 미리 쌓아둘 수 있음).

---

## 제휴 판단 규칙 (2026-08-11 3차 신설 — 에이전트가 매 세션 직접 실행)

**배경**: 사용자가 "제휴 판단은 네가 트래픽 보고 하는 것"이라고 두 번 지적함. 그런데 에이전트가 계속 "신청하세요"(→ 실제로 FreshBooks/PartnerStack **거절**, 사용자 시간 낭비) 또는 "사용자가 판단하세요"로 회피했음. 아래 규칙으로 고정한다.

**매 세션 GA4에서 뽑을 3개 수치**
1. 월 활성 사용자 (MAU)
2. **상업적 의도 페이지의 월 조회수** (현재 해당: `invoicing-software-automatic-late-fees.html`)
3. **미국 사용자 비중** — 지역 리포트에서 미국 도시 합계 / 도시가 잡힌 사용자 합계

**구간별 결론 (이대로 실행, 재해석 금지)**
| 구간 | 조건 | 결론 |
|---|---|---|
| A | MAU < 500 **또는** 상업 페이지 월 50뷰 미만 **또는** 미국 비중 30% 미만 | **제휴 언급 자체 금지.** 제휴용 콘텐츠(툴 비교/리뷰형)도 만들지 말 것. 100% 트래픽 작업. |
| B | MAU 500~2,000 **그리고** 상업 페이지 월 50뷰+ **그리고** 미국 비중 30%+ | 에이전트가 먼저 "이제 신청 시점"이라고 보고 + 프로그램 후보 제시 |
| C | MAU 2,000+ 이면서 위 조건 충족 | 신청 권고 + 링크 삽입 작업 착수 |

**2026-08-17 기준 실측 → 구간 A 유지 (셋 다 미달)**
- MAU **67** / 상업 페이지 `invoicing-software-automatic-late-fees.html` **월 1조회** / 미국 비중 **약 18%** (도시 잡힌 44명 중 8명)
- 2주 연속 실질 변동 없음. **미국 비중은 오히려 20%→18%로 내려감** — MAU가 늘어도 미국 비중이 안 따라오면 제휴는 계속 무의미하다는 아래 경고가 실제로 관측된 것.

**2026-08-11 기준 실측 → 구간 A (셋 다 미달, 압도적으로)**
- MAU **62**
- 상업 페이지 `invoicing-software-automatic-late-fees.html` = **월 1뷰 / 1사용자** (제휴 목적으로 만든 페이지가 4주간 1뷰)
- 미국 비중 **약 20%** (도시가 잡힌 40명 중 미국 8명: North Charleston 2, Aurora/Detroit/LA/Muncie/Philadelphia/Weatherford 각 1). 최다 도시는 **Busan 6 = 사용자 본인**. 나머지는 베트남 5, 필리핀 6, 중국 4, 프랑스 4, 인도네시아 3 등.

**왜 A 구간에서 제휴가 수학적으로 무의미한가 (다음에 또 흔들리지 않도록 계산을 남김)**
상업 페이지 월 1뷰 → 미국 비중 20% → 제휴 링크 클릭률 5% → 트라이얼 전환 3% → 건당 $50 가정.
설령 상업 페이지가 **월 100뷰**(현재의 100배)로 늘어도 기대 수익은 **월 $1~2**다. 월 $100을 만들려면 상업 페이지에 **미국 독자 월 5,000~7,000명**이 필요하고, 이는 현재 전체 MAU의 100배 수준이다.
**중요**: 프리랜서 인보이싱 SaaS 제휴는 미국/영국/캐나다/호주 결제 전환에만 값이 붙는다. 우리 트래픽은 동남아 비중이 가장 크므로, **MAU만 늘어도 미국 비중이 30%를 못 넘으면 제휴는 계속 무의미**하다. MAU와 미국 비중을 반드시 같이 볼 것.

**A 구간에서 파생되는 콘텐츠 판단 (2026-08-03 Opus 전략의 부분 폐기)**
08-03에 세운 "상업적 의도 키워드 × 우리 자산" 축은 **제휴 승인과 미국 트래픽을 전제로 한 전략이었고, 둘 다 없으므로 지금은 유효하지 않다.** 그 전략으로 만든 `invoicing-software-automatic-late-fees.html`이 4주 1뷰인 것이 실증이다. A 구간에서는 툴 비교/리뷰형 콘텐츠를 더 만들지 말고, **GA4에서 실제 유입이 관측되는 축(현재 Bing/AI 계열 tax 콘텐츠)**을 넓히는 데 쓸 것.

---

## 애드센스 진행 이력 (참고용, 위 "수익화 정책"이 우선함)

- **애드센스 3차 재심사 이미 제출함** (2026-07-14, 사용자가 직접 넣음). 결과 대기 중. 광고 단위는 승인 전 배치 금지. **(2026-08-03 기준 결과 여부 미확인 — 다음 세션에 사용자에게 확인할 것.)**
- **(2026-07-14) 재심사 전 콘텐츠 분량 전수 감사 완료**: blog 41개 전체를 정확히 재측정(첫 시도 때 정규식 버그로 본문이 2블록으로 나뉜 글의 뒷부분을 놓쳐서 실제보다 훨씬 적게 나온 적 있었음 — 재측정 시 본문 추출 로직 반드시 `<body>~</body>` 전체에서 footer만 제외하고 셀 것, article-body 첫 블록에서 멈추는 정규식 쓰지 말 것). **정확한 결과: 800단어 미만은 California/Texas/New York late fee 페이지 3개뿐(713~784단어), 나머지 38개는 800~2,753단어로 충분함.** "가치없는 콘텐츠" 반려 사유와 관련해 분량 자체는 문제가 아니라고 결론. 이 3개는 FAQ가 아예 없고 dateModified가 5/13 이후 안 바뀐 상태라는 별도 격차는 있으나, **사용자가 "충분하면 하지 마라"고 명시적으로 보류 지시함 — 다음에 여유 있을 때 처리 (이번엔 손대지 않음).**
- **(2026-07-14, 사용자 언급)** 애드센스가 계속 반려되면 제휴 마케팅으로 전환하는 것도 고려 중이라고 언급함(확정 아님, 참고용 발언). 제휴 마케팅 자체는 아직 미시작 (트래픽 부족 + 심사 중 리스크). `privacy.html`에 조건부 고지만 미리 넣어둠. 원래 시작 조건은 "애드센스 승인 + 트래픽 유의미하게 붙기 시작할 때"였는데, **애드센스 3차도 반려되면 이 순서 자체를 재검토할 필요 있음 — 다음 세션에 애드센스 결과 나오면 먼저 물어볼 것.** 후보: FreshBooks, QuickBooks, DocuSign 등 (미확정).

---

## 작업 이력

### v12 이전 (2026-07-05~07, 상세는 git log 참고)
- FAQ 스키마(JSON-LD) 6개 페이지 추가
- late-payment-fee.html 내부링크 대폭 강화 (12개 주 전부 개별 링크)
- 앵커텍스트 정리, sitemap lastmod/robots.txt 보완
- 모바일 반응형 테이블 오버플로우 수정 (7개 파일에 `.table-scroll` wrapper 최초 적용)
- 18개 툴 전체에 "What to Use Next" 추천 섹션 추가
- Negotiating Contract Terms 섹션을 how-to-write-a-freelance-contract.html에 추가 (신규 페이지 대신 기존 글 보강 — 콘텐츠 원칙의 대표 사례)

### 2026-07-10 세션
1. **`blog/how-to-find-freelance-clients.html`**: meta/JSON-LD description + 본문 인트로에 "solopreneur" 용어 자연스럽게 추가 (사이트 전체에 이 단어가 0회였던 걸 발견 — 브랜드명이 Solo인데도 안 쓰이고 있었음). 마이크로 보강, title/H1/URL은 유지.
2. **Late fee 지역 시리즈 12개 주 → 14개 주 확장**: Indiana, Wisconsin 신규 블로그 작성 (IC 24-4.6-1-101, Wis. Stat. §138.04 등 실제 법조항 웹 검색으로 확인 후 작성). late-payment-fee.html 카드 그리드, blog/index.html, sitemap.xml 동시 반영. **이 확장은 사용자가 이전 세션에 스스로 정한 "12개 주 완결" 원칙을 이번 세션에 직접 취소하고 승인한 것.**
3. **`late-payment-fee.html` 보강** (GSC 노출 471~485회 대비 순위 69위로 최대 갭이었던 페이지):
   - FAQ 3개 추가 (최대 한도, 이자=연체료 여부, 단리/복리)
   - HowTo 스키마 신규 추가
   - 14개 주 요약 테이블 신규 추가 (기존 카드 위에 quick-scan용)
   - dateModified + 화면상 "Last updated" 표기 추가
4. **반응형 테이블 UX 수정**: 테이블 위에 "↔ Scroll sideways to see all columns" 안내 문구를 8개 파일(late-payment-fee.html 포함 테이블 있는 파일 전체)에 추가. 처음엔 PC에서도 항상 노출되는 버그가 있어서 `.table-scroll-hint` 클래스 + `@media (max-width:700px)`로 모바일 전용으로 재수정함.
5. GSC coverage의 "중복 페이지 2건"은 확인 결과 `index.html` vs `/?ref=producthunt`(예전 Product Hunt 트래킹 파라미터) — 실질적 콘텐츠 중복 아님, 무해함. 조치 불필요.

### 2026-07-12 세션
1. GSC 데이터 재확인 (쿼리 183개, 페이지 67개, 지난 3개월) — **신규 제작 근거 없음** (전부 기존 매칭). late-payment-fee.html은 아직 순위 변화 없음(69.4위, 반영에 시간 더 필요, 07-10 작업분).
2. **`blog/how-to-write-a-freelance-contract.html` 보강** (노출 173회, 순위 85.75위로 두 번째 GSC 갭):
   - 웹 검색으로 "freelance contract template" 키워드 경쟁강도 확인 → Wise/LegalTemplates/PandaDoc/Jotform/Contractbook/TemplateLab 등 대형 사이트가 장악한 고경쟁 영역으로 확인. 헤드텀 1페이지 진입은 현실적으로 어려움.
   - 그 대신 **콘텐츠 결함 발견**: 페이지 제목이 "(With Free Template)"인데 실제 카피&붙여넣기 가능한 템플릿 텍스트가 없었음 (Contract Generator 툴 링크만 있었음). → 9개 섹션을 조합한 실제 템플릿 텍스트 블록 신규 추가.
   - meta description/JSON-LD description에 템플릿 언급 반영, dateModified 갱신.
3. **버그 발견 및 수정**: `sitemap.xml`에 URL 3개(`how-to-write-a-freelance-contract.html`, `late-fee-laws-freelancers-ohio.html`, `freelance-rate-negotiation-guide.html`)가 중복 등록되어 있던 것 발견 → 구버전(lastmod 없는) 항목 제거, 최신 항목만 유지.
4. 이 문서(`handover.md`)를 저장소에 신규 생성 — **이제부터 인수인계는 새 채팅에 문서를 붙여넣는 방식이 아니라 이 파일을 계속 갱신하는 방식으로 전환.**
5. 신규 아이디어 재검토(사용자 요청): GSC 재확인 + "2026 프리랜서 추천 툴" 관련 웹 자료 스캔 → Notion/Trello/QuickBooks/Figma 등 범용 SaaS 카테고리만 나옴, 우리 니치(무료 단일목적 계산기/생성기, 회원가입 없음)와 카테고리 자체가 달라서 참고할 신규 아이디어 없음. **신규 제작은 이번에도 보류.**
6. **`hourly-rate.html` 보강** (노출 87회, 순위 54위, GSC 3순위 보강 후보):
   - 웹 검색으로 "self employed hourly rate calculator" 경쟁강도 확인 → Harvest/Hubstaff/Clockify/Upwork/Rize 등이 장악한 경쟁 영역. 다만 기존 콘텐츠가 이미 이들과 동등한 깊이(공식, 세율, 청구 가능 시간, 벤치마크 테이블)를 갖추고 있는 걸 확인함.
   - FAQPage 스키마에 2개 Q&A 추가("좋은 시급이란", "초보 프리랜서 얼마 받아야 하나"), HowTo 스키마 신규 추가, dateModified + 화면상 "Last updated" 표기 추가.
   - sitemap.xml lastmod 갱신.
7. **`email-templates/payment-received.html` 보강** (노출 61회, 순위 69위, GSC 4순위):
   - 핵심 발견: 화면에 FAQ 3개가 있는데 **FAQPage 스키마가 아예 없었음** (Article 스키마만 존재) — 기존 SEO 이력의 "FAQ 스키마 누락" 패턴과 동일. 신규 추가.
   - GSC에 결제확인 관련 롱테일 변형 쿼리(confirmation of payment email, payment received with thanks 등)가 30개 넘게 이 페이지 하나로 몰리는 것 확인.
   - FAQ 2건 추가(클라이언트가 "보냈다"고 했지만 미입금 시 대응, proof of payment와 confirmation email 차이), dateModified + Last updated 표기, sitemap lastmod 갱신.
8. **`quote.html` 보강** (노출 58회, 순위 45위, GSC 5순위): HowTo 스키마 신규, FAQPage 2건 추가(무응답 시 대응, 견적 작성 비용 청구 여부), dateModified + Last updated 표기, sitemap lastmod 갱신.
9. **`project-profit.html` 보강** (노출 54회, 순위 46위, GSC 6순위): HowTo 스키마 신규, FAQPage 2건 추가(적정 수익률 기준, 무급 수정시간 계상 여부), dateModified + Last updated 표기, sitemap lastmod 갱신.
10. **07-12 세션에 확립된 보강 표준 패턴** (앞으로 계속 재사용): ①WebApplication/Article 스키마에 `dateModified` 추가 ②없으면 HowTo 스키마 신규 추가 ③화면에 FAQ 있는데 FAQPage 스키마 없으면 최우선으로 추가 ④GSC 노출은 있으나 미대응된 구체적 질문 1~2개를 FAQ에 추가(스키마+화면 동시) ⑤화면에 "Last updated" 텍스트 추가 ⑥sitemap.xml lastmod 갱신 + 중복 재확인.
11. **대기열 5개 전부 완료** (`budget-planner.html` → `blog/how-to-write-a-freelance-invoice.html` → `tax-estimator.html` → `time-tracker.html` → `invoice-tracker.html`), 사용자 지시 한 번으로 재확인 없이 순서대로 처리:
    - `budget-planner.html`(노출 45, 순위 33): FAQPage 스키마 신규(화면엔 있었는데 스키마 없었음) + FAQ 1건 + HowTo 신규
    - `blog/how-to-write-a-freelance-invoice.html`(노출 37, 순위 37): **FAQ 섹션 자체가 없었음** (다른 후보와 다른 패턴) → 5개 신규 작성(스키마+화면). 부가로 CSS 여분 중괄호 버그 발견 및 수정
    - `tax-estimator.html`(노출 31, 순위 33): FAQPage 스키마 신규 + FAQ 1건
    - `time-tracker.html`(노출 27, 순위 63 — 노출 대비 순위 특히 나쁨): FAQPage 스키마 신규 + FAQ 1건(localStorage 데이터 보존 여부, 실제 코드 확인 후 정확히 작성)
    - `invoice-tracker.html`(노출 25, 순위 27): FAQPage 스키마 신규 + FAQ 1건(localStorage 데이터 보존 여부)
    - **패턴 발견**: 툴 페이지들(계산기류) 상당수가 "화면엔 FAQ 있는데 FAQPage 스키마가 없는" 상태였음. 다음 세션에 아직 안 건드린 나머지 툴 페이지들(receipt.html, client-proposal.html, milestone-calculator.html, savings-calculator.html, nda-generator.html, client-intake-form.html, expense-report.html, scope-of-work.html, contract-generator.html)도 이 문제가 있는지 확인해볼 가치 있음.
12. **나머지 툴 9개 전수 일괄 보강 완료** (같은 세션에 이어서 진행, 사용자가 "다 하라"고 명확히 지시): `receipt.html`, `client-proposal.html`, `milestone-calculator.html`, `savings-calculator.html`, `nda-generator.html`, `client-intake-form.html`, `expense-report.html`, `scope-of-work.html`, `contract-generator.html` — **9개 전부 화면 FAQ는 있는데 FAQPage 스키마가 없는 동일 결함 확인**. Python 스크립트로 화면 FAQ 텍스트를 그대로 파싱해서 FAQPage 스키마 자동 생성(내용 창작 아님, 기존 텍스트 그대로 구조화), dateModified 추가, "Last updated" 표기 추가, sitemap lastmod 일괄 갱신까지 처리. 부가로 `expense-report.html`의 sitemap 항목에 changefreq/priority 자체가 누락돼 있던 것도 발견해서 보완.
   - **결과: 18개 툴 전체가 이제 FAQPage 스키마를 갖춤.** 이 구조적 결함은 완전히 해소된 상태.
   - 반복 작업 자동화 시 사용한 스크립트 패턴(파일 목록 기반 정규식 추출 → JSON-LD 생성 → 삽입)은 `/tmp`에 있었고 세션 종료 시 사라짐 — 필요하면 동일 로직으로 재작성해서 blog/email-templates 쪽에도 같은 진단(화면 FAQ vs 스키마 유무)을 돌려볼 것.

---

### 2026-07-14 세션
1. **GSC 데이터 재확인** (Coverage + Performance zip, 지난 3개월 기준 쿼리 183개/페이지 67개 — 07-12와 동일 범위): 전체 쿼리를 기존 사이트 파일과 대조. **신규 제작 근거 없음** — 노출은 있으나 매칭 페이지가 아예 없는 유의미한 키워드를 찾지 못함 (모든 상위 쿼리가 기존 blog/tool/email-template 중 하나에 이미 매칭됨).
2. **웹 검색으로 최상위 노출 키워드("freelance tax preparation guide", 95회 노출) 경쟁강도 확인** → TurboTax/NerdWallet/H&R Block 등 초대형 사이트가 장악한 영역으로 확인 (07-12에 확인한 "freelance contract template"과 동일한 패턴). 헤드텀 1페이지 진입 기대난.
3. **`blog/freelance-tax-guide-for-beginners.html` 보강** (노출 203회, 순위 82.12 — 이 페이지는 이미 FAQPage 스키마 6개+HowTo 미해당+dateModified를 갖추고 있어 07-12 표준 패턴(스키마 누락 보완)이 적용 대상이 아니었음. 대신 **실제 콘텐츠 결함 발견**: SEP-IRA/Solo 401(k) 한도가 2024년 수치($69,000)로 방치되어 있었고, QBI 공제 구간도 2025년 수치를 2026년 것으로 잘못 표기하고 있었음. 웹 검색으로 2026년 정확한 수치 확인 후 갱신:
   - SEP-IRA 한도 $69,000 → $72,000, Solo 401(k) 종업원 기여분 $23,000 → $24,500 (50-59/64+ 캐치업 $80,000, 60-63세 $83,250 신규 명시)
   - QBI 공제 구간을 2025년 수치($197,300/$394,600)에서 2026년 실제 수치(시작 약 $201,750 단일/$403,500 부부합산, 완전 소멸 약 $276,750/$553,500)로 정정. OBBBA로 인한 영구화 및 신규 $400 최소 공제(저소득 프리랜서에 특히 유리 — 우리 타겟과 직결) 언급 추가.
   - dateModified/화면 "Updated" 표기 2026-07-03 → 2026-07-14, sitemap lastmod 갱신.
   - **이 발견은 "얇은 콘텐츠를 늘리는" 보강이 아니라 세금(YMYL) 페이지의 사실 오류를 바로잡은 것 — 이번 세션에 강조된 콘텐츠 품질 원칙에 부합하는 유형의 작업.**
4. **`blog/freelance-rate-negotiation-guide.html` 보강** (노출 56회, **순위 7.88위로 이미 1페이지권인데 클릭 0** — late fee 주(州) 페이지들 다수에서도 비슷한 "고순위·저클릭" 패턴이 보이나 개별 페이지 노출량이 적어(9~27회) 통계적으로 유의미하다고 보기 어려움; 반면 이 페이지는 노출 56회에도 클릭 0이라 상대적으로 신뢰도 있는 신호로 판단해 이번 세션에 우선 처리):
   - 페이지에 FAQPage 스키마 자체가 없었고(Article 스키마만 존재), 화면에도 FAQ 섹션이 없었음(07-12에 발견한 "화면 FAQ 있는데 스키마 없음" 패턴과 다른 케이스).
   - 본문에 이미 있던 "How to Handle Every Type of Pushback" 시나리오 4개 + 재협상/인상 관련 내용을 그대로 재료 삼아 FAQ 4개 신규 작성(창작이 아니라 기존 본문 내용의 질문형 재구성) + FAQPage 스키마 신규 추가.
   - dateModified 2026-06-22 → 2026-07-14, 화면 "Updated" 표기 갱신, sitemap lastmod 갱신.
5. **관찰(조치 보류)**: late fee 주별 블로그 페이지 중 Illinois(순위 5.73), Texas(순위 7), New Jersey(순위 7.68), Colorado(순위 8.95) 등이 이미 1페이지권인데 클릭 0. 다만 개별 노출량이 9~27회로 적어 위치 대비 기대 클릭수 자체가 1 미만인 경우가 많아 이번엔 "실제 결함"이라 단정하지 않고 관찰만 기록. **다음 GSC 데이터에서 노출량이 누적되면(특히 Illinois/Texas처럼 순위 5~7위인데 여전히 클릭 0이면) 제목/메타 설명 재작성을 검토할 것.**
6. **검증 및 배포**: 두 파일 모두 `html.parser` 파싱 검증 + JSON-LD `json.loads()` 검증 통과, `sitemap.xml`은 `ElementTree` 파싱 검증 + 중복 URL 없음 확인 후 commit & push.
7. **이번 세션에 사용자가 명시적으로 요청**: 이 프로젝트가 애드센스 2차 반려를 받았고 유사 사이트들도 계속 저품질 콘텐츠로 걸리고 있다는 점을 강조 — 문서 상단에 "콘텐츠 품질 경각심" 섹션 신규 추가함 (내용은 위 참고).
8. **CTA 버튼 텍스트 안 보이는 CSS 버그 발견 및 수정** (사용자가 `freelance-rate-negotiation-guide.html` 스크린샷 제보로 발견): `.article-body a { color: var(--accent) }` 규칙이 `.cta-btn { color: #fff }`보다 CSS 명시도가 높아(class+tag(0,1,1) > class(0,1,0)) 파란 배경 버튼 위에 글자도 파란색이 되어 안 보이던 문제. `.article-body a.cta-btn { color: #fff }` 오버라이드로 수정. cta-btn을 쓰는 전체 70여개 파일을 이 패턴(`.article-body`/`.article-wrap`/`.content` + ` a {` 래퍼 규칙)으로 전수 재검사해서 `late-fee-laws-freelancers-ohio.html`에도 동일 버그가 있는 것을 추가로 발견해 같이 수정함. (toc/related-links/related-section/footer-links 클래스는 cta-box의 형제(sibling) div라 실제로는 중첩되지 않아 영향 없음 — 오탐 처리.)
9. **방향 전환: 콘텐츠 보강 → 툴 기능 차별화** (사용자가 명시적으로 요청). 배경: GA4 4주 트래픽이 64명(활성 사용자)에 불과해 콘텐츠 미세 보강만으로는 근본적 트래픽 병목이 안 풀린다는 논의 끝에, "장기적으로 되는 것"의 하나로 툴 자체의 기능 차별화를 오늘 시작하기로 결정.
   - **`index.html`(Invoice Generator, 사이트 최대 트래픽 페이지) 보강**: 경쟁사 웹 검색 결과 무료 인보이스 생성기 상당수가 "새로고침하면 데이터 소실"을 명시하거나(InvoiceQuick), 임시저장 기능이 있는 곳은 전부 회원가입/로그인이 필요함(SmoothLedger, PineBill). 로그인 없이 브라우저 자동저장을 제공하는 경쟁사는 거의 없음(invoicemon 정도가 유일) → 회원가입 없는 사이트 철학과 맞아떨어지는 실질적 차별화 기능으로 판단, `localStorage` 기반 자동저장/복원 구현 (기존 invoice-tracker.html/time-tracker.html의 localStorage 패턴 재사용, 키: `gst_invoice_draft`). 입력 중 자동저장 + "Draft auto-saved" 표시, Clear Form 클릭 시 draft도 같이 삭제. **jsdom으로 저장→새로고침 시뮬레이션→초기화 전체 흐름을 실제로 실행해서 검증** (단순 문법 검사보다 한 단계 더 나아간 검증 — 앞으로 JS 로직이 복잡한 변경엔 이 방식 재사용 가치 있음).
   - **부가로 콘텐츠-실제기능 불일치 2건 발견 및 수정** (같은 파일 작업 중 발견): FAQ "인보이스 저장 가능?" 답변이 옛날 그대로라 "저장 기능 없음"이라고 되어 있었음(지금은 있음, 갱신). FAQ "로고 추가 가능?" 답변도 "향후 추가 예정"이라고 되어 있었는데 **로고 업로드는 이미 구현되어 PDF에도 반영되고 있었음** — 콘텐츠가 실제 기능을 못 따라간 사례.
   - **`index.html`에 FAQPage 스키마가 아예 없었던 것 발견** (2026-07-12에 18개 툴 전수 보강 때 index.html만 누락된 것으로 추정) — 신규 추가 + dateModified 추가.
   - `sitemap.xml`: index.html(`/`) 항목에 `lastmod` 필드 자체가 없던 것 발견, 추가.
   - **(2026-07-14 후속) 나머지 17개 툴도 전부 처리 완료** — 아래 11번 항목 참고.
10. **`index.html` 반응형 버그 수정** (사용자가 402px 폭 스크린샷으로 발견): 항목(Line Item)의 Description 입력칸이 좁은 화면에서 5열 그리드(1fr + qty/price/amount 고정폭 3개) 때문에 극도로 눌려 글자가 안 보이던 문제. 기존엔 380px/500px 두 단계로 컬럼 폭만 계속 줄이는 미봉책이었는데 근본 해결이 안 됐음 → 560px 이하에서 2행 구조(1행: Description 전체폭, 2행: Qty/Price/Amount/삭제버튼)로 CSS Grid만으로 재배치, HTML/JS는 안 건드림. **네트워크 제약으로 헤드리스 브라우저 렌더링 캡처는 못 했고, grid 폭을 402px 기준 직접 계산해서 검증함** — 다음에 이 방식대로 CSS만 고치는 작업이 또 생기면 가능하면 사용자에게 실제 화면 재확인을 요청할 것.
11. **브라우저 자동저장(draft save) 기능을 18개 툴 전체에 적용 완료** (같은 세션 후반, 사용자가 "차별화/틈새전략으로 최대한 하자"고 명시적으로 요청). 배경: 경쟁사 리서치 결과 무료 인보이스/문서 생성기 상당수가 새로고침 시 데이터 소실을 명시하거나, 저장 기능이 있는 곳은 전부 회원가입이 필요함 — 로그인 없는 브라우저 자동저장은 진짜 차별화 포인트로 판단.
    - **적용 완료 (16개)**: `index.html`(Invoice), `receipt.html`, `quote.html`, `hourly-rate.html`, `tax-estimator.html`, `late-payment-fee.html`(사이트 최대 트래픽), `project-profit.html`, `budget-planner.html`, `contract-generator.html`, `client-proposal.html`, `milestone-calculator.html`, `savings-calculator.html`, `nda-generator.html`, `client-intake-form.html`, `expense-report.html`, `scope-of-work.html`.
    - **제외 (2개, 이미 다른 방식으로 영구 저장됨)**: `invoice-tracker.html`, `time-tracker.html` — 이 둘은 원래부터 localStorage 기반 리스트 관리 앱이라 "draft 1개 저장" 패턴이 아니라 이미 다건 영구 저장 구조. 손댈 필요 없음.
    - **구현 패턴**: `localStorage` 키를 `gst_{tool}_draft` 형식으로 통일, 문서 생성기류(폼+동적 리스트+체크박스/탭 상태)는 입력마다 자동저장 후 새로고침 시 복원 + "Clear Form" 클릭 시 삭제, 계산기류(입력만 있고 PDF 없는 것들)는 `calc()` 실행 시마다 자동저장(별도 Clear 버튼 없음 - 값 자체가 계속 남아있는 게 자연스러움).
    - **검증 방식**: 매 파일마다 (1) HTML 파싱 검증 (2) 추출한 인라인 JS `node --check` 문법 검증 (3) **jsdom으로 실제 저장→새로고침 시뮬레이션→복원→Clear 전체 흐름을 실행해서 검증** — 특히 체크박스/탭 선택 상태(tax-estimator의 filing status, receipt의 결제수단)까지 복원 후 계산 결과가 원본과 일치하는지까지 확인.
    - **발견한 버그 1건**: `milestone-calculator.html`은 원래 초기화 로직이 `DOMContentLoaded` 밖에서 동기 실행되고 있었음(다른 17개는 전부 `DOMContentLoaded` 안에 있었음) — 실제 브라우저에서는 문제없지만 패턴 통일 및 테스트 신뢰성을 위해 다른 파일들과 동일하게 감쌈.
    - **FAQ 신규 추가한 파일들**: 저장 기능이 새로 생긴 파일 중 기존에 "저장 가능한가요?" 류 질문이 없던 곳은 FAQ 1개씩 신규 작성 + FAQPage 스키마 동기화 (contract-generator, quote, receipt, client-proposal, client-intake-form, nda-generator, scope-of-work).
    - 전부 `dateModified`/sitemap `lastmod` 갱신 완료.

---

### 2026-07-16 세션

1. **GSC 데이터 재확인** (Performance + Coverage zip, 지난 3개월 기준 쿼리 193개/페이지 66개 — 07-14와 거의 동일 범위, 소폭 변동). 전체 쿼리를 기존 사이트 파일과 재대조. **신규 페이지 제작 근거는 이번에도 없음** — 노출은 있으나 매칭 페이지가 아예 없는 키워드를 찾지 못함. 대신 **의도 불일치(intent mismatch)라는 새로운 유형의 갭을 발견**했음(아래 2번).
2. **핵심 발견 — "[주] late fee calculator" 쿼리군의 콘텐츠-의도 불일치**: New York(55회 노출) / Florida(54) / Illinois(52) / Pennsylvania(43) / Georgia(17) / Indiana(15) / Wisconsin(11) / Washington(9) — 총 8개 주에서 "late fee calculator"라는 계산기 의도 쿼리가 검색되고 있는데, 매칭되는 페이지(`blog/late-fee-laws-freelancers-{주}.html`)는 법률 정보 글일 뿐 실제 계산기가 없었음. 페이지 자체의 종합 순위는 이미 5~10위로 나쁘지 않은데(예: NY 5.57위, Illinois 5.73위) 계산기 의도 쿼리 단독으로는 순위가 급락함(예: NY "new york late fee calculator" 쿼리 단독 87.93위) — 페이지가 정보 검색엔 걸리지만 계산기 검색엔 안 걸린다는 뜻으로 해석.
3. **웹 검색으로 경쟁강도 확인**: 범용 "late fee calculator"는 freelancewithus.com, teamzlab, thedigizone, usfinancecalculators, everydaybudd 등 5개 이상의 전용 계산기 사이트가 이미 장악한 영역(예전에 확인한 "freelance contract template", "freelance tax preparation guide"와 같은 고경쟁 패턴). 반면 **주(州) 수식어가 붙은 롱테일 키워드("new york late fee calculator" 등)는 검색 결과에 주(州)별로 특화된 경쟁 콘텐츠가 전혀 없었음** — 이미 5~10위로 어느 정도 자리 잡은 우리 페이지에 실제 계산기 기능만 얹으면 승산이 있다고 판단, 신규 페이지 대신 **기존 8개 페이지 보강**으로 진행.
4. **8개 주 페이지에 인라인 미니 계산기 위젯 신규 추가** (New York/Florida/Illinois/Pennsylvania/Georgia/Indiana/Wisconsin/Washington):
   - 자체완결형 위젯(금액/연체일수/월이율 입력 → 즉시 연체료·총액 계산, 순수 JS, 외부 의존성 없음)을 각 페이지 인트로 바로 다음(첫 `<h2>` 앞)에 배치 — "계산기" 검색 의도로 들어온 사용자가 스크롤 없이 바로 사용 가능하도록.
   - 기본값: 월 1.5%(연 18%, 업계 표준) — 각 페이지 본문에 이미 서술돼 있던 "표준 요율"과 일치시킴(신규 주장 없음). 위젯 하단에 grace period/compounding/PDF 등 고급 기능을 위한 전체 계산기(`late-payment-fee.html`)로 연결되는 링크 포함 — 카니발라이제이션이 아니라 퍼널 구조.
   - **FAQPage 스키마 + 화면 FAQ 2개씩 신규 추가**(이 8개 페이지는 지금까지 Article 스키마만 있고 FAQ 자체가 없었음 — 07-12/07-14에 다른 페이지들에서 발견한 것과 같은 유형의 결함): "무료 [주] late fee 계산기가 있나요?" / "[주]에서 집행 가능한 연체료 요율은?" — 후자는 각 페이지에 이미 있던 주(州)법정 기본이율 서술을 질문형으로 재구성한 것.
   - dateModified/화면 "Updated Jul 16, 2026" 표기/sitemap lastmod 전체 갱신.
5. **부수적으로 발견한 콘텐츠 버그 3건 수정**: Florida/Illinois/Washington 3개 페이지에서 과거(07-10) 내부링크 강화 작업 때 CTA 링크가 문장 한가운데 잘못 삽입되어 문법이 깨져 있었음. 예: Florida 원문이 `"1.5% per month Run the numbers instantly with our [계산기 링크]. (18% annually) is the most common rate..."`처럼 읽혀서 실제로 문장이 성립하지 않았음. 링크를 문장 끝의 독립된 문장으로 재배치해 수정. (Georgia/Michigan/New Jersey/Ohio/Colorado/Indiana/Pennsylvania/Texas/Wisconsin은 같은 패턴으로 전수 검사했으나 이상 없음 확인.)
6. **title/meta description 갱신**: 8개 페이지 모두 title에 "calculator"라는 단어가 전혀 없었음(예: "Late Fee Laws for Freelancers in New York" — 정작 쿼리는 "new york late fee calculator"). 위젯 추가로 실제 콘텐츠가 계산기를 포함하게 됐으므로 title/meta description/JSON-LD description에 "Calculator" 반영(과장 아님, 실제 기능과 일치). "{주} Late Fee Calculator + Laws for Freelancers – GetSoloTools" 형식으로 통일. H1과 JSON-LD headline은 기존 랭킹 시그널 보존을 위해 손대지 않음.
7. **검증**: 8개 파일 모두 (1) `html.parser` 파싱 검증 (2) JSON-LD `json.loads()` 검증 — 스키마 2개(Article+FAQPage)씩 (3) 추출 JS `node --check` 문법 검증 (4) **jsdom으로 실제 브라우저 환경에서 계산 위젯 실행 — 기본값(1000/30일/1.5%→$15 수수료/$1015 총액)과 값 변경 후 재계산(5000/45일/2%→$150/$5150)까지 시뮬레이션해서 수식 정확성 확인**.
8. **작업 중 버그 자체 발견 및 수정 (자동화 스크립트의 부작용)**: FAQ 섹션을 삽입하는 python 스크립트가 처음엔 `article-body`를 닫는 `</div>`보다 앞에 FAQ를 넣어야 하는데 앵커 문자열을 잘못 잡아서 8개 파일 전부 `<div>` 여닫음이 어긋나는(13 close vs 12 open) 구조적 버그가 생겼었음. **`html.parser.HTMLParser`는 태그 짝이 안 맞아도 에러를 던지지 않아서 1차 검증에서 못 잡았음** — `html.count('<div')` vs `html.count('</div>')` 개수 비교로 뒤늦게 발견해 즉시 재수정함. **앞으로 자동화 스크립트로 div 등 블록 요소를 삽입/이동할 때는 HTMLParser 파싱 성공 여부만으로 안심하지 말고 반드시 여닫음 태그 개수 비교를 별도로 할 것.**
9. **GSC Coverage 데이터 관찰(조치 보류)**: "발견됨 - 미색인" 4건(07-14엔 3건이었음, +1), "크롤링됨 - 미색인" 3건(동일), "리디렉션 포함 페이지" 3건(동일, 원인 미확인 상태 유지), "중복 페이지" 2건(기존에 index.html vs `?ref=producthunt`로 확인 완료, 무해). 색인 요청은 여전히 금지 — 다음 GSC 데이터에서 계속 미색인이면 어떤 URL인지 GSC UI에서 직접 확인 필요(사용자 액션).
10. **처리하지 않은 것 (의도적 보류)**: Ohio는 "ohio late fee calculator" 단독 쿼리 노출이 2회로 미미하고 페이지 종합 순위(9.83위)·CTR도 이미 다른 8개보다 나은 편이라 이번 배치에서 제외. California/Texas/Colorado/Michigan/New Jersey는 이번 GSC 데이터에 "[주] late fee calculator" 형태의 명시적 쿼리가 없어서 제외(향후 노출 생기면 동일 패턴 적용 검토). `blog/index.html`의 각 글 목록 blurb(짧은 설명)는 title/meta와 별개로 손대지 않음 — canonical 메타가 아니라 우선순위 낮음.

11. **(같은 세션, 후반) 사용자가 콘텐츠 확장 전략 전환을 명시적으로 지시** — "신규 진행 안 한 지 너무 오래됐다, 롱테일 키워드를 많이 보유 못해두면 위험하다, 이제부턴 진행하는 쪽으로 하라." 위 1~10번에서 확인한 "주(州) 수식어가 붙으면 전용 경쟁자가 사실상 없다"는 패턴을 근거로, GSC 노출을 기다리지 않고 **late fee 주 시리즈를 선제적으로 확장**하기로 방향 전환 (상세 원칙은 문서 상단 "콘텐츠 전략 전환" 섹션 참고).
12. **Late fee 주 시리즈 14개 주 → 19개 주 신규 확장**: Massachusetts, North Carolina, Virginia, Arizona, Minnesota 5개 주 신규 작성.
    - 선정 기준: 프리랜서/긱이코노미 인구가 크고 기존 19개(당시 14개)와 지역적으로 겹치지 않는 주.
    - **전부 1차 법령 자료로 검증 후 작성** (law.lis.virginia.gov, malegislature.gov, azleg.gov, revisor.mn.gov, ncleg.gov 등 각 주 공식 법전/의회 사이트를 직접 web_fetch/검색). 실제로 조사 중 다음을 확인해 **잘못된 정보를 걸러냄**: (a) 매사추세츠의 "Fair Business Invoice Settlement Act"는 SEO 아그리게이터 사이트가 마치 현행법처럼 인용하고 있었으나 실제로는 2026년 기준 **아직 통과되지 않은 발의 법안(House Bill H297)**임을 malegislature.gov 원문 확인으로 발견 — 페이지에 포함하지 않음, 실제 제정된 M.G.L. c.231 §6C(계약 이자율 12%)와 c.93A(불공정거래)만 인용. (b) 미네소타의 "월 8% 연체료 상한"이라는 한 아그리게이터의 서술은 Minn. Stat. §334.01 원문 대조 결과 **연 8%(연간 상한)를 잘못 읽은 오류**로 확인 — 정정된 수치로 작성.
    - 각 주 핵심 내용: Massachusetts(계약이자 12%/년 전미 최고 수준, 소액소송 $7,000, 계약시효 6년, Ch.93A 기업간 불공정거래 구제), North Carolina(법정이율 8%/년, 소액소송 $10,000 전국 상위권, 계약시효 3년로 단축 — 유의사항으로 강조), Virginia(법정이율 6%/년, **오픈계정 인보이스 60일 경과시 별도 조항 없이도 자동 이자 발생**하는 Va. Code §6.2-302(C) 특징 소개 — 이런 조항이 있는 주는 지금까지 없었음, 실질적 차별 정보), Arizona(기본이율 10%/년이나 서면합의 시 상한 자체가 없음 — A.R.S. §44-1201, 대신 소액소송 한도가 $3,500로 전국 최저권이라 Justice Court($10,000)로 안내), Minnesota(법정이율 6%/년·서면계약 상한 8%/년이나 사업자간 거래 예외조항 있음, Conciliation Court 소액소송 $15,000 전국 최상위권).
    - **처음부터 미니 계산기 위젯 내장** (8개 기존 주 보강 때 검증한 동일 패턴 재사용) — "계산기" 검색 의도에 신규 페이지부터 바로 대응, 신규 페이지가 이번 세션 앞부분에서 발견한 "의도 불일치" 문제를 아예 안 겪도록 설계.
    - FAQPage 스키마 3개 + 화면 FAQ, 본문 1,535~1,752단어 (품질 기준 800단어 대비 여유 확보, 07-14에 확립된 콘텐츠 품질 원칙 준수).
    - `late-payment-fee.html` 비교표(19개 주로 확장) + 카드 그리드(5개 카드 추가) + dateModified 갱신, `blog/index.html` 최신순 5개 추가, `sitemap.xml` 5개 URL 추가.
    - 검증: HTML 파싱 + JSON-LD + div 짝 맞음 + jsdom 계산 시뮬레이션(기본값 $1000/30일/1.5%→$15, 변경값 $3000/45일/1.5%→$67.50, 5개 파일 전부 일치) 전부 통과.
13. **다음 배치 후보(31개 주 남음)**: Tennessee, Missouri, Maryland, Oregon, Nevada, Connecticut, Utah, South Carolina, Alabama, Kentucky 등 우선 검토 권장. 다음 세션에 "진행해"라는 지시만으로 5개 내외씩 이어서 확장 가능 (매 배치 법령 1차자료 검증 및 품질 검증은 생략 금지 — 위 콘텐츠 전략 전환 섹션 참고).

---

### 2026-07-18 세션

**사용자가 이번 세션에 명시적으로 지시**: "축소하지 말고 5개 신규 다 하고 보강도 다 해라, 전부 지금 확장해야 한다, 롱테일 최대한 많이 잡아놔야 한다." — 07-16에 세운 "선제 확장" 원칙을 재확인하며 신규+보강을 동시에 최대한 진행하라는 포괄적 승인.

1. **GSC 데이터 재확인** (Performance + Coverage zip, 쿼리 197개/페이지 71개). **신규 페이지 제작 근거는 이번에도 없음** — 노출은 있으나 매칭 페이지가 없는 키워드를 찾지 못함(전부 기존 blog/tool/email-template에 매칭). **가장 의미 있는 신호**: 07-16에 미니 계산기 위젯을 추가한 late fee 주(州) 페이지들에서 처음으로 실제 클릭이 발생함 — New York(2클릭/22노출/6.05위), Ohio(1클릭/143노출/9.56위), California(1클릭/69노출/6.46위), New Jersey(1클릭/20노출/7.4위). 다만 "[주] late fee calculator" 개별 쿼리 순위는 여전히 나쁨(NY 88.19위 등) — 위젯 반영 2일차라 재랭킹 판단은 이름, 다음 세션에 재확인 필요.
2. **Late fee 주 시리즈 19개 주 → 24개 주 신규 확장**: Tennessee, Missouri, Maryland, Oregon, Nevada 5개 주 신규 작성.
   - 선정 기준: handover.md에 기록된 "우선 검토 권장" 순서(프리랜서/긱이코노미 인구 기준) 그대로 따름.
   - **전부 1차 법령 자료로 검증** (law.justia.com, 각 주 legislature 공식 사이트, findlaw 등 교차검증 후 작성). 검증 과정에서 아그리게이터 사이트의 오류 2건을 추가로 발견해 제외함: (a) Tennessee/Maryland 관련 자료 중 "Tenn. Code § 66-28-201(d) 5일 grace period"는 landlord-tenant(주거임대) 법령이지 상업 인보이스 법령이 아님을 확인해 페이지에서 제외. (b) "Md. Code Real Prop. § 8-208 5%/월 상한"도 마찬가지로 임대차법 오적용 사례로 확인, 대신 실제 상사채권 이자율 조항(Md. Const. Art. III §57 / Com. Law §12-102, 6%/년)만 인용. 이는 07-16 세션에서 발견한 매사추세츠/미네소타 건과 같은 유형의 아그리게이터 오류 패턴 — 앞으로도 "임대차법과 상사채권법을 혼동한 2차 자료"는 계속 경계할 것.
   - 각 주 핵심 내용: **Tennessee**(written contract는 formula rate, 무약정시 10%/년 — Tenn. Code §47-14-103, **General Sessions Court 소액소송 한도 $25,000로 Delaware와 함께 전미 최고**), **Missouri**(무약정시 9%/년 — §408.020, Small Claims Division $5,000로 이웃 Illinois의 절반), **Maryland**(헌법상 기본 6%/년, **3년 시효로 전국 최단 축**), **Oregon**(무약정시 9%/년 — ORS 82.010, $10,000 소액소송, **변호사가 판사 허가 없이는 출석 불가한 독특한 규정** ORS 46.415), **Nevada**(고정 %가 아닌 **prime rate+2% 변동금리** — NRS 99.040, $10,000 소액소송, **임금압류 면제 82%로 전국 최고 수준의 채무자 보호** NRS 21.090(1)(g)).
   - 웹 검색으로 "[주] late fee calculator" 경쟁강도 재확인 — 5개 주 전부 임대(rent) 전용 계산기(rentlatefee.com 등)만 상위 노출, 프리랜서/B2B 인보이스 전용 경쟁자 없음을 확인. 기존 19개 주와 동일한 저경쟁 패턴 재확인.
   - **처음부터 미니 계산기 위젯 + "인접 주 비교" 섹션(compare-table) + FAQ 3개 내장** — 07-16 세션에서 발견한 "의도 불일치" 문제를 신규 페이지부터 원천 차단하고, 동시에 이번 세션에 사용자가 강조한 "문제해결/비교분석형 콘텐츠가 AI 검색에 유리하다"는 방향을 신규 페이지 설계에 처음부터 반영. 비교 데이터는 전부 이미 사이트에 게시된 인접 주 페이지의 검증된 수치를 재인용(신규 조사 아님) — Tennessee↔Virginia/North Carolina, Missouri↔Illinois, Maryland↔Virginia/Pennsylvania, Oregon↔Washington/California, Nevada↔Arizona/California.
   - 본문 1,720~1,880단어 (품질 기준 800단어 대비 여유 확보).
   - `late-payment-fee.html` 비교표(24개 주로 확장) + 카드 그리드(5개 카드 추가) + dateModified 갱신, `blog/index.html` 최신순 5개 추가, `sitemap.xml` 5개 URL 신규 추가.
3. **기존 19개 주 페이지 전수 재검사 — 새로운 유형의 구조적 결함 발견**: FAQ 섹션이 화면에도 스키마에도 **아예 없는** 페이지가 6개나 남아있었음(California, Texas, Ohio, Colorado, Michigan, New Jersey — 전부 5월~6월 초에 만들어진 초기 페이지들). 07-12/07-14에 "화면 FAQ는 있는데 스키마만 없는" 패턴은 이미 해소했다고 기록했으나, 이 6개는 그보다 더 근본적으로 FAQ 자체가 없었던 케이스로, 이번에 처음 발견함.
   - 6개 페이지 전부 **FAQ 2개씩 신규 작성** (스키마+화면 동시): 기존 본문에 이미 서술된 이자율/소액소송 정보를 질문형으로 재구성(창작 아님) + 신규 "인접 주 비교" FAQ 1개씩. dateModified 및 화면 "Updated" 표기 신규 추가(California/Texas는 "Updated" 표기 자체가 처음 생김).
4. **나머지 13개 주 페이지(이미 FAQ 2~3개 보유) 전부에 "인접 주 비교" FAQ 1개씩 추가**: New York, Florida, Illinois, Pennsylvania, Georgia, Washington, Indiana, Wisconsin, Massachusetts, North Carolina, Virginia, Arizona, Minnesota — 13개 전부.
   - 비교 데이터는 전부 **이미 사이트에 게시된 이웃 주 페이지에서 실제 추출한 수치**를 재사용(신규 법령 조사 없음, 사실관계 재확인만): 예) "Arizona의 $3,500 소액소송 한도는 California($12,500)와 Nevada($10,000)에 비해 두드러지게 낮다", "New Jersey의 $3,000은 이웃 Pennsylvania($12,000)의 4분의 1 수준" 등. 진짜 접경 관계가 없는 Texas/Colorado는 "인접 주"가 아니라 "전국 대비" 프레이밍으로 정직하게 서술(허위로 접경 주장하지 않음).
   - Python 스크립트로 JSON-LD FAQPage 배열과 화면 아코디언에 동시 삽입(수작업 반복 대신 자동화, 단 문구 자체는 각 주마다 개별 검증된 사실로 직접 작성) — 07-16 세션에서 겪었던 "div 짝 안 맞는" 자동화 버그를 교훈 삼아 삽입 전후 앵커 문자열의 고유성(정확히 1회 등장)을 먼저 assert로 검증한 뒤 삽입.
   - 19개 페이지 전부 dateModified `2026-07-18` 갱신, 화면 "Updated" 날짜도 동일 갱신(기존에 "Updated" 표기가 없던 Massachusetts/North Carolina/Virginia/Arizona/Minnesota 5개는 이번에 신규로 표기 추가됨).
5. **`sitemap.xml` 추가 결함 발견**: 19개 기존 주 페이지 lastmod 일괄 갱신 작업 중, California/Texas/Colorado/Michigan/New Jersey **5개 URL에 `<lastmod>` 필드 자체가 없었던 것**을 발견(과거 세션에 이미 한 번 비슷한 패턴을 `expense-report.html`에서 발견한 적 있음 — sitemap 필드 누락이 산발적으로 계속 나오는 편이니 앞으로도 sitemap 수정 시 항상 `lastmod` 존재 여부를 개별 확인할 것). 5건 모두 신규 추가로 수정.
6. **검증**: 신규 5개 + 수정 19개, 총 24개 파일 전부 (1) `html.parser` 파싱 (2) `<div>`/`</div>` 개수 일치 (3) JSON-LD `json.loads()` 유효성 (4) FAQPage 스키마 항목 수 = 화면 `<details>` 개수 일치 — 4중 검증 스크립트로 일괄 통과 확인. 신규 5개 페이지의 계산기 위젯은 추가로 jsdom으로 기본값(1000/30일/1.5%→$15/$1015)과 변경값(3000/45일/1.5%→$67.50/$3067.50) 실행 검증. `sitemap.xml`은 `ElementTree` 파싱 + 중복 URL 없음 + lastmod 누락 없음(오늘 건드린 파일 기준) 확인.
7. **처리하지 않은 것 (의도적 보류)**: blog 47개 중 late-fee 시리즈 24개를 제외한 나머지 28개 blog와 정적 페이지(about/privacy/contact)의 sitemap lastmod 누락은 오늘 건드린 범위 밖이라 손대지 않음 — 다음에 여유 있을 때 전수 스캔 가치 있음. late-payment-fee.html 자체의 lastmod는 07-14로 방치돼 있던 것도 이번에 07-18로 갱신함(비교표/카드그리드를 실제로 수정했으므로).

**다음 배치 후보 (21개 주 남음, 2026-07-20 기준)**: Connecticut, Utah, Kansas, Iowa, South Dakota, North Dakota, Nebraska, Idaho, Montana, Wyoming, New Mexico, West Virginia, Mississippi, Arkansas, Delaware, Rhode Island, New Hampshire, Vermont, Maine, Alaska, Hawaii — **Kentucky/South Carolina/Alabama/Louisiana/Oklahoma는 2026-07-20에 완료, 목록에서 제외.** 다음 세션에 "진행해"라는 지시만으로 5개 내외씩 이어서 확장 가능 — 단 매 배치 법령 1차자료 검증 및 경쟁강도 확인은 생략 금지. **West Virginia(Kentucky/Maryland/Virginia와 접경 — 이제 3개 주와 인접), Kansas/Arkansas(Missouri/Oklahoma와 접경 — 이제 2개 주와 인접), Mississippi(Alabama/Louisiana/Tennessee와 접경 — 3개 주와 인접)** 등은 이미 게시된 주들과 "인접 주 비교" 콘텐츠를 자연스럽게 이어갈 수 있는 지리적 이점이 갈수록 커지고 있어 다음 배치 우선순위로 특히 고려할 만함.

**(같은 세션, 사용자 스크린샷 제보로 발견한 버그 수정)** 사용자가 8개 페이지를 직접 확인하다가 신규 5개 주(Tennessee/Missouri/Maryland/Oregon/Nevada)의 "How X Compares to Nearby States" 비교표가 모바일에서 반응형이 아닌 것을 지적함. 실제로 `.compare-table`이 `width:100%`만 있고 `min-width`가 없어서, 기존 8개 데이터 테이블(`.table-scroll`/`.table-scroll-hint` 패턴 적용된)과 다르게 좁은 화면에서 컬럼이 그냥 눌리는 구조였음 — 신규 페이지 작성 시 기존 테이블 반응형 패턴을 놓친 실수. 5개 파일 전부 `.table-scroll`(가로 스크롤 wrapper) + `.table-scroll-hint`(모바일 전용 안내 문구) CSS 추가하고 `.compare-table`에 `min-width:420px` 부여, `<table>`을 `<div class="table-scroll">`로 감싸는 방식으로 수정 — 사이트 전체 테이블 반응형 패턴과 완전히 통일시킴. div 짝/JSON-LD/파싱 전부 재검증 후 commit & push 완료. **앞으로 신규 페이지에 테이블을 넣을 때는 반드시 이 패턴(`/mnt` 문서 "반응형 테이블" 섹션 참고)을 처음부터 적용할 것 — 이번처럼 사후 수정하지 않도록.**

---

### 2026-07-20 세션 (일요일 주간 작업)

**사용자가 이번 세션에 추가로 지시한 원칙 2가지**: ① AI 검색(ChatGPT/Perplexity 등)은 도메인 권위보다 콘텐츠 자체의 품질이 훨씬 중요해지고 있으므로, 페이지에 "문제해결/비교분석" 위주 콘텐츠를 넣는 것이 웹 검색과 AI 검색 양쪽에 유리하다는 점을 신규 작업에 반영할 것. ② 수익화(애드센스 트래픽/클릭) 관점에서 작업 우선순위를 판단할 것. 둘 다 이번 세션 작업에 반영함 — 아래 참고.

1. **GSC 데이터 재확인** (Performance + Coverage zip, 쿼리 198개/페이지 74개, 지난 3개월 기준 — 07-18과 거의 동일 범위). 전체 쿼리를 기존 사이트 파일과 재대조. **신규 페이지 제작 근거는 이번에도 없음** — 노출은 있으나 매칭 페이지가 없는 키워드를 찾지 못함(전부 기존 blog/tool/email-template에 매칭됨, 재확인 완료).
2. **07-16/07-18 작업분 효과 관찰 (조치 없음, 관찰만)**:
   - 07-16에 위젯을 추가한 8개 주(NY/FL/IL/PA/GA/IN/WI/WA) 중 NY(2클릭/23노출/6.13위)·OH(1클릭/147노출/9.54위)·CA(1클릭/69노출/6.46위)·NJ(1클릭/20노출/7.4위)는 07-18과 거의 동일한 수치 유지 — 클릭이 늘지도 줄지도 않음. "[주] late fee calculator" 개별 쿼리 순위도 여전히 60~90위대로 정체(예: NY "new york late fee calculator" 88.31위, 07-18의 88.19위와 사실상 동일) — 2~4일 간격으로는 순위 변화를 판단하기엔 너무 이름. 계속 관찰 필요.
   - 07-18에 신규 작성한 5개 주(Tennessee/Missouri/Maryland/Oregon/Nevada)는 이번 GSC 데이터에 **아직 전혀 노출되지 않음** (페이지 노출 0). Coverage의 "발견됨 - 현재 색인이 생성되지 않음"이 3건→4건으로 증가한 것과 일치 — 신규 페이지가 아직 크롤링/색인되지 않은 것으로 보임. 색인 요청은 금지 원칙 유지, 다음 세션에 재확인.
3. **Late fee 주 시리즈 24개 주 → 29개 주 신규 확장**: Kentucky, South Carolina, Alabama, Louisiana, Oklahoma 5개 주 신규 작성.
   - **선정 기준을 이번 세션에 조정함**: 기존엔 handover에 적힌 순서를 그대로 따랐으나, 이번엔 ① 프리랜서/긱이코노미 인구가 큰 주를 우선하고 ② 이미 게시된 주와 접경해서 "인접 주 비교" 콘텐츠의 밀도를 높일 수 있는 주를 함께 고려해 5개를 선정함. Kentucky(접경 6개 주 중 5개가 이미 게시됨: IL/IN/OH/VA/TN — 압도적으로 유리), South Carolina(NC/GA 접경, NC와 3년 시효가 정확히 일치해 비교 콘텐츠 밀도 높음), Alabama(FL/GA/TN 접경, 3개 중 3개 게시됨), Oklahoma(TX/MO/CO 접경, 3개 게시됨), Louisiana(TX만 실제 접경, 나머지 AR/MS는 미게시 — 유일하게 접경 이점이 약한 선택이었으나 민사법 체계 자체가 다른 주라는 독자적인 콘텐츠 가치가 있어 포함).
   - **전부 1차 법령 자료로 검증** (law.justia.com, lawserver.com, 각 주 legislature 공식 사이트, docdraft.ai 등 교차검증). 웹 검색으로 "[주] late fee calculator" 경쟁강도도 5개 주 전부 재확인 — 기존 24개 주와 동일하게 임대(rent) 전용 계산기나 범용 다중 주 목록 사이트만 있을 뿐, 프리랜서/B2B 인보이스 전용 경쟁자는 5개 주 전부 없음을 확인.
   - 각 주 핵심 내용(문제해결/비교분석 프레이밍 적용): **Kentucky**(KRS 360.010, 8% 기본이율이나 $15,000 이하 서면계약은 19% 또는 연준할인율+4%p 중 낮은 쪽까지 허용, $15,000 초과는 상한 없음 — **소액소송 한도 $2,500로 로드아일랜드와 함께 전미 최저**인데 서면계약 시효는 10~15년으로 전미 최장급이라는 극단적 대조가 핵심 콘텐츠), **South Carolina**(S.C. Code §34-31-20, 8.75%라는 이례적으로 정밀한 법정이율, 계약/불법행위 불문 3년 통일 시효 — North Carolina와 시효가 정확히 일치하는 점을 비교 콘텐츠로 활용), **Alabama**(Ala. Code §8-8-1, 서면 유무에 따라 6%/8% 이율이 갈리는 구조, $6,000 소액소송 한도로 Georgia($15,000)·Florida($8,000)보다 낮음), **Louisiana**(La. R.S. 9:3500, **미국에서 유일하게 민사법(civil law) 체계를 쓰는 주** — "statute of limitations" 대신 "prescription" 용어 사용, 계약이율 상한 12%/년으로 타 주 표준인 18%보다 낮아 프리랜서가 월 1%로 낮춰 써야 함, **$5,000 Small Claims Division 판결은 항소 자체가 불가능**하다는 독특한 규정), **Oklahoma**(15 O.S. §266, 기본 6%지만 서면계약 시 상한 없음, $10,000 소액소송 한도로 Missouri($5,000)와 Texas($20,000) 사이 정중앙).
   - **처음부터 미니 계산기 위젯 + "How X Compares to Nearby States" 비교표(본문 H2 섹션) + FAQ 3개(계산기 여부/이율/인접주 비교) 내장** — 07-18 패턴 그대로 재사용. 비교 데이터는 전부 이미 게시된 인접 주 페이지에서 실제 인용된 수치를 재사용(신규 조사 아님, 예: Tennessee 10%/$25,000, Illinois 5%/$10,000, Virginia 6%/$5,000, Missouri 9%/$5,000, Georgia 7%/$15,000, Florida 소액소송 $8,000, Texas 18%/$20,000, North Carolina 3년 시효/$10,000).
   - **Louisiana는 진짜 접경 주가 Texas 하나뿐**이라 비교표에 Texas 1개 행만 사용(07-18 원칙대로 허위로 접경 관계를 만들지 않음). 다만 민사법 체계라는 주제 자체가 독자적인 비교 콘텐츠 가치를 가지므로 콘텐츠 품질 기준(실제 가치 제공)은 충족한다고 판단.
   - 본문 870~987단어(FAQ 제외, 품질 기준 800단어 이상 충족), FAQ 포함하면 전부 1,100단어 이상.
   - `late-payment-fee.html` 비교표(29개 주로 확장) + 카드 그리드(5개 카드 추가) + dateModified 07-18→07-20 갱신, `blog/index.html` 최신순 5개 추가, `sitemap.xml` 5개 URL 신규 추가(lastmod 포함).
4. **검증**: 신규 5개 파일 전부 (1) `html.parser` 파싱 (2) `<div>`/`</div>` 개수 일치(13/13, 5개 전부) (3) JSON-LD `json.loads()` 유효성(스키마 2개씩) (4) FAQPage 스키마 항목 수(3개) = 화면 `<details>` 개수(3개) 일치 (5) `node --check`로 계산기 위젯 JS 문법 검증 (6) **jsdom으로 실제 계산 실행 — 기본값(1000/30일)과 변경값(3000/45일) 둘 다 검증, Louisiana만 1%/월 기본값(월 1.5%가 아닌 12%/년 상한 반영)이라 $10.00/$1010.00 → $45.00/$3045.00로 다르게 나오는 것까지 확인**, 나머지 4개 주는 $15.00/$1015.00 → $67.50/$3067.50로 기존 패턴과 일치. `late-payment-fee.html`/`blog/index.html`은 파싱+div짝+JSON-LD 재검증, `sitemap.xml`은 `ElementTree` 파싱 + 중복 URL 없음 + lastmod 5건 모두 존재 확인. 전부 통과.
5. **처리하지 않은 것 (의도적 보류, 재진단 후 보류로 결론)**: 처음엔 Washington(56노출/0클릭/페이지 평균 16.57위)을 포함해 Illinois/Texas/Colorado/Georgia/Pennsylvania/Wisconsin이 "고순위인데 클릭 0"인 CTR(제목/메타) 문제로 보여서 재작성을 검토했으나, **쿼리 단위로 재확인한 결과 착시로 판명**됨 — 실제 헤드키워드("[주] late fee calculator") 순위는 Illinois 71.12위/Pennsylvania 75.52위/Georgia 73.59위/Wisconsin 74위/Washington 36.7위로 전부 페이지 5~7 밖이라, 제목/메타를 손봐도 소용없는 순수 순위(경쟁) 문제로 재확인 — 상세 근거는 아래 "현재 열려있는 이슈" 07-20 항목 참고. 이번 세션엔 이 착시를 밝혀낸 것 외에 실질적인 보강 작업은 수행하지 않음. blog 57개 중 late-fee 시리즈 29개를 제외한 나머지 28개 blog와 정적 페이지의 sitemap lastmod 전수 스캔도 이번엔 범위 밖.

---

### 2026-07-24 세션 (late-fee 주 시리즈 밖으로 첫 확장)

**사용자 지시**: "키워드를 다양하게 해서 폭넓게 찾아봐라. 리스트 뽑고 경쟁강도 체크하고, 강하면 롱테일로, 가장 좋은 건 클러스터로 뚫는 거다. 중요기능은 경쟁이 강해도 결국 해야된다." — late-fee 주 시리즈(24→29개 주까지 확장 완료)를 벗어나 처음으로 다른 축의 키워드를 탐색한 세션.

1. **광범위 키워드 리서치 + 경쟁강도 체크** (웹서치로 5개 이상 클러스터 후보 조사):
   - **보류 (경쟁 매우 강함)**: 직업별 인보이스 템플릿(freelance graphic designer/writer invoice template — Canva/QuickBooks/Template.net/Plutio가 이미 직업별로 촘촘히 커버), 프리랜서 주별 소득세 계산기(setaxcalculator.com/countrytaxcalc.com이 이미 50개 주 전용 계산기 보유, YMYL 영역이라 신뢰도 검증도 까다로움), Upwork/Fiverr 수수료 계산기(Upwork 공식 계산기가 1위, Indy/Corcava 등도 이미 포화).
   - **진행 — Kill fee clause**: SitePoint/WorkContractReview/HostDevHub 등 소수 경쟁자만 있고 대형 플레이어 없음, contract-generator.html 툴과 바로 연결 가능해 채택.
   - **진행 — Freelance Isn't Free Act 주법**: late-fee 시리즈와 똑같은 "주별 법률 차이" 패턴인데 아무도 프리랜서 실용가이드 관점으로 안 판 완전한 빈틈 발견. 경쟁자 검색 결과가 전부 로펌 client-alert(Jackson Lewis/Nixon Peabody/Vedder Price/Littler 등)나 주정부 공식 페이지뿐 — "기업이 컴플라이언스 지켜야 할 것" 관점만 있고 "프리랜서가 이 법으로 뭘 할 수 있는지" 관점은 전무. 사용자에게 이 발견을 보고하고 진행 승인받음("찾으면 그때 하는게 맞다 다하자").
2. **Freelance Isn't Free Act 클러스터 실행**:
   - 1차 자료 교차검증(Illinois labor.illinois.gov, NY dol.ny.gov + Venable/KMM/Sova Law 등 로펌 알림, CA leginfo.legislature.ca.gov SB988 원문 + LCW/Fenton&Keller 등)으로 3개 주 정확한 수치 확보: **Illinois**(FWPA, 2024.7.1 시행, $500 문턱, 30일 지급, 3배 배상), **New York**(FIFA 주법, 2024.8.28 시행, $800 문턱, 30일 지급, 2배 배상+AG 벌금 최대 $25,000), **California**(SB 988/FWPA, 2025.1.1 시행, $250 문턱 — 셋 중 가장 낮음, 30일 지급, 2배 배상, **단 Labor Code §2778(b)(2)에 열거된 특정 "professional services" 직종에만 적용**되는 게 IL/NY보다 좁은 핵심 차이점).
   - 신규 허브 페이지 `blog/freelance-isnt-free-act-states-guide.html` 작성(970단어) — IL/NY/CA 3개 주법 + NYC(2017 원조)/LA(2023)/미니애폴리스/시애틀/콜럼버스(OH) 도시조례까지 비교표에 포함, "내가 해당되는지" 판단 기준(위치/금액/직종) 및 "클라이언트가 안 줄 때 뭘 해야하는지" 실행 단계까지 다룸. contract-generator.html·late-payment-fee.html·기존 3개 주 페이지로 상호링크.
   - **기존 New York 페이지에서 팩트 오류 발견 및 수정**: 기존 문구가 "FIFA는 NYC에만 적용, 뉴욕주 나머지 지역은 2배 배상 없음"이라고 돼있었는데 이는 2024.8.28 뉴욕주 전체 확대 이전 기준의 오래된 서술이었음. highlight-box로 "이전에 봤을 수 있는 오래된 안내를 정정한다"고 명시적으로 설명, FAQ 3개→4개(주 확대 관련 질문 추가), dateModified 07-24 갱신.
   - **기존 California 페이지에 SB 988 섹션 완전히 누락돼있던 것 발견 및 신규 추가**: 기존엔 AB5(근로자 분류 테스트)만 다루고 있었는데, SB988은 AB5와 별개의 법(계약/지급 요건)이라 혼동하기 쉬운 지점을 명시적으로 구분해서 설명, 직종 제한 목록도 highlight-box로 강조. FAQ 2개→3개, dateModified 07-24 갱신.
   - Illinois 페이지는 기존에 이미 정확하고 상세했으므로 내용 수정 없이 허브 페이지로의 상호링크 한 줄만 추가.
3. **Kill Fee Clause 클러스터 실행**: 신규 페이지 `blog/freelance-kill-fee-clause.html` 작성(933단어) — 킬피 개념(잡지/출판업계 용어 기원 설명), 단계별 요율 비교표(착수 전 없음/초기 25%/중반 50%/완료 후 75~100%), 보증금(deposit)과의 차이 설명, 실제 계약서에 바로 쓸 수 있는 조항 문구(clause-box), 클라이언트가 거부할 때의 대응 절차(Freelance Isn't Free 언급 → 소액소송 → 변호사 서면통지). contract-generator.html·late-payment-fee.html·신규 허브 페이지로 상호링크.
4. **연동**: `blog/index.html` 최신순 2개 추가(신규 허브 페이지가 최상단), 총 blog 파일 58개 = index.html 항목 58개 정확히 일치 확인. `sitemap.xml`에 신규 URL 2개 추가 + 수정된 IL/NY/CA 3개 페이지 lastmod를 07-18→07-24로 갱신.
5. **검증**: 신규 2개 + 수정 3개, 총 5개 blog 파일 + `blog/index.html` 전부 (1) `html.parser` 파싱 (2) `<div>`/`</div>` 개수 일치 (3) JSON-LD `json.loads()` 유효성 — 스크립트로 일괄 통과 확인. `blog/index.html`은 추가로 `node --check`로 posts 배열 JS 문법 검증. `sitemap.xml`은 `ElementTree` 파싱 + 중복 URL 없음 확인, 총 URL 105개.
6. **다음 배치 후보로 고려할 만한 것 (이번엔 진행 안 함)**: 이번 세션에 보류한 3개 클러스터(직업별 인보이스 템플릿/주별 소득세 계산기/플랫폼 수수료 계산기)는 경쟁이 매우 강하지만 "중요기능은 경쟁이 강해도 결국 해야된다"는 원칙에 따라 롱테일 진입 전략(예: 특정 소득 구간·특정 주 조합처럼 아주 좁힌 키워드)을 다시 설계해서 재검토할 가치가 있음 — 다음에 시간 여유 있을 때 논의.
7. **(같은 세션, 사용자 지적으로 보완)** 신규 2개 페이지가 처음엔 late-fee 시리즈와 달리 계산기/위젯 없이 콘텐츠+기존 툴 링크만 있었음 — 사용자가 "클러스터에 툴은 없어?"라고 지적해서 즉시 보완: `freelance-kill-fee-clause.html`에 **Kill Fee Calculator**(프로젝트 총액 + 취소 시점 단계 선택 → 킬피 금액/비율 계산) 추가, `freelance-isnt-free-act-states-guide.html`에 **"Am I Covered?" 체커**(주 선택 + 계약금액 입력 → IL/NY/CA 커버 여부·핵심보호내용 실시간 안내, 문턱 미달 시 120일 합산규칙 안내, 대상 외 주는 도시조례 안내로 대체) 추가. jsdom으로 4가지 케이스(킬피 기본값/변경값, FIFA 커버됨/문턱미달/비대상주) 전부 실행 검증 완료. **앞으로 새 클러스터/페이지를 만들 때는 처음부터 "이 페이지에 어울리는 간단한 인터랙티브 위젯이 있는가"를 기획 단계에서 먼저 자문할 것** — 콘텐츠만 쓰고 나중에 추가하는 것보다 처음부터 설계하는 게 효율적.
8. **(같은 세션, 사용자가 한 번 더 지적: "툴까지 클러스터 되는게 있으면 더욱 좋겠다")** 블로그 임베드 위젯과 `late-payment-fee.html` 같은 완전한 독립 툴 페이지는 다른 급이라는 지적. "kill fee calculator" 자체를 재검색해보니 emergencytoolbox.com 정도의 소규모 경쟁자만 있고 큰 플레이어가 없어 독립 툴로 만들 가치가 있다고 판단해 **`kill-fee-calculator.html` 신규 제작 — 19번째 툴**. `late-payment-fee.html`과 동일한 스캐폴드(헤더/계산기그리드/결과카드) 재사용: 프로젝트 총액 + 취소 단계(custom % 옵션 포함) + 기지급액 입력 → 킬피 금액/비율/총액 계산 + **단계에 맞춘 계약서 조항을 자동생성하고 클립보드 복사 버튼까지 제공**(단순 숫자 계산기보다 한 단계 더 실용적인 기능). 브라우저 자동저장(localStorage) 적용 — 기존 18개 툴과 동일 패턴 유지. `nav.js` 툴 배열에 추가, `contract-generator.html`의 "What to Use Next"에 카드 추가, blog 미니위젯에서 전체 툴로 가는 링크 추가, `sitemap.xml`에 URL 추가. jsdom 시뮬레이션 중 `DOMContentLoaded` 이벤트 타이밍 때문에 첫 테스트에서 오탐(false negative)이 나온 것을 발견 — 비동기 대기(`setTimeout`)를 넣어 재검증 후 정상 동작 확인. **앞으로 `DOMContentLoaded` 리스너를 쓰는 툴 페이지를 jsdom으로 검증할 때는 반드시 이벤트가 실제로 발생할 시간을 비동기로 기다린 뒤에 결과를 읽을 것 — 즉시 동기적으로 읽으면 초기 플레이스홀더 값만 보고 "버그"로 오판할 수 있음.** 이번 발견을 계기로, **다음에 late-fee 시리즈 밖 새 클러스터를 기획할 때는 처음부터 "블로그 콘텐츠 + 임베드 위젯"뿐 아니라 "이 주제가 독립 툴(nav.js 등재, 자체 URL, PDF/복사 등 실용 기능)로 승격할 가치가 있는가"까지 기획 단계에서 함께 판단할 것.**
9. **(같은 세션, 사용자가 세 번째로 지적: "다른 툴처럼 밑에 내용 좀 넣지 문제해결 위주로")** 처음 만든 `kill-fee-calculator.html`이 계산기+짧은 정보카드 3개뿐이라 `late-payment-fee.html`(How to Use 섹션 + FAQ 9개 + 주별 비교표까지 있는) 같은 다른 툴 대비 콘텐츠가 얕았음. 약 700단어 신규 추가: **분야별(글쓰기/디자인/개발/컨설팅/사진) 초기·중반 단계 요율 비교표**, **"클라이언트에게 킬피를 어떻게 설명할지" 협상 문제해결 섹션**, **"클라이언트가 거부할 때 실행 단계"**(서면통지→Freelance Isn't Free 언급→소액소송→변호사 서면통지, 관련 블로그 3개 상호링크). 이 과정에서 **FAQPage 스키마는 있는데 화면에 보이는 아코디언이 없었던 구조적 결함도 함께 발견해 수정**(4개 항목으로 신규 추가, 스키마=화면 개수 일치). **앞으로 신규 독립 툴 페이지를 만들 때는 계산기 자체보다 그 아래 콘텐츠 깊이(How to Use/문제해결 섹션/화면 FAQ)를 기존 18개 툴과 동일한 수준으로 처음부터 기획할 것 — 계산기만 만들고 나중에 콘텐츠를 채우는 패턴을 반복하지 말 것.**

---

### 2026-07-27 세션 (일요일 주간 작업을 앞당겨 진행)

**사용자가 이번 세션에 추가로 강조한 원칙**: ① 신규 콘텐츠는 기존 파일과 반드시 중복 확인 + 웹 검색으로 경쟁 강도 확인해서 롱테일 키워드 전략을 활용할 것. ② AI 검색(ChatGPT/Perplexity 등)은 도메인 권위보다 콘텐츠 자체 품질이 훨씬 중요해지고 있으므로, 페이지에 "문제해결/비교분석" 위주 콘텐츠를 넣으면 웹 검색과 AI 검색 양쪽에 유리하다는 원칙을 신규 작업에 더 적극적으로 반영할 것. ③ 수익화(애드센스 트래픽/클릭) 관점에서 우선순위 판단. ④ 대시보드/시각화 자료 대신 텍스트 분석으로 보고. 전부 이번 세션 작업에 반영함.

1. **GSC 데이터 재확인** (Performance + Coverage zip, 지난 3개월 기준 쿼리 198개/페이지 74개 — 07-20과 거의 동일 범위) + **GA4 데이터 신규 확인** (06-29~07-26, 활성 사용자 56명). 전체 쿼리를 기존 사이트 파일과 재대조. **신규 페이지 제작 근거는 이번에도 없음** — 노출은 있으나 매칭 페이지가 없는 키워드를 찾지 못함(전부 기존 blog/tool/email-template에 매칭 확인 완료).
2. **07-16/07-18/07-20 작업분 효과 관찰**: `late-payment-fee.html`은 여전히 사이트 최대 노출 페이지(623회)인데 클릭 0, 순위 69.14위 — "late fee calculator" 단독 쿼리도 87회 노출에 순위 79.1위로, 과거 세션에 이미 결론 내린 대로 전국구 헤드키워드는 CTR이 아니라 순수 경쟁(순위) 문제라는 진단이 재확인됨. 07-20에 신규 작성한 5개 주(Kentucky/South Carolina/Alabama/Louisiana/Oklahoma) 중 Alabama(2회)/Oklahoma(1회)/South Carolina(1회)는 이번에 처음 노출이 잡히기 시작함(색인 진행 중으로 추정) — Kentucky/Louisiana는 아직 노출 0. 07-24 신규 클러스터(`freelance-isnt-free-act-states-guide.html`, `freelance-kill-fee-clause.html`, `kill-fee-calculator.html`)는 작성 후 3일밖에 안 지나 이번 데이터에도 전혀 노출되지 않음 — 정상적인 색인 지연으로 판단, 다음 세션에 재확인.
3. **Late fee 주 시리즈 29개 주 → 34개 주 신규 확장**: West Virginia, Arkansas, Iowa, New Mexico, Delaware 5개 주 신규 작성.
   - **선정 기준**: 이번엔 특히 "이미 게시된 주와의 접경 밀도"를 최우선으로 고려함 — West Virginia(접경 5개 주 중 5개 전부 게시됨: OH/VA/MD/PA/KY, 시리즈 최고 밀도), Arkansas(접경 6개 중 5개 게시: MO/TN/OK/TX/LA), Delaware(접경 3개 주 전부 게시: MD/PA/NJ), New Mexico(접경 5개 중 4개 게시: TX/OK/AZ/CO), Iowa(접경 6개 중 4개 게시: IL/WI/MN/MO). 접경 밀도가 높을수록 "인접 주 비교" 콘텐츠의 실질적 깊이가 나온다는 점에서 프리랜서 인구 규모보다 이번엔 이 기준을 우선함.
   - **전부 1차 법령 자료로 교차검증** (code.wvlegislature.gov, law.justia.com, delcode.delaware.gov, legis.iowa.gov, 각 주 공식 법전 + docdraft.ai/nolo.com 등 2차 소스 교차 대조). 조사 과정에서 다음을 확인함:
     - **West Virginia**: 겉보기엔 6%/8%로 낮아 보이는 사용료 상한(W. Va. Code §47-6-5)이지만, §47-6-11이 "사업목적" 대출/할부판매를 사용료 규제에서 아예 면제 — 프리랜서의 B2B 인보이스는 사실상 이 상한 밖에 있을 가능성이 높음(Oklahoma 등에서 봤던 "서면화하면 상한 없음" 패턴과 유사). 소액소송 한도는 2025년 7월 HB 2761로 $10,000→$20,000 상향됐는데, 온라인에 아직도 구버전($10,000)을 인용하는 자료가 많다는 것도 확인(freshness 신호로 본문에 명시).
     - **Arkansas**: 서면계약 상한이 정확히 **17%/년**(Ark. Const. Amendment 89) — 프리랜서 표준인 18%(월 1.5%)보다 낮아서, 표준 문구를 그대로 쓰면 헌법상 상한을 초과할 수 있다는 실질적 문제를 발견. 콘텐츠에서 "1.4%/월"로 조정 권고. 소액소송(§16-17-606)에서 변호사가 아예 출석 금지라는 특이 조항도 확인.
     - **Iowa**: 일반 사용료 상한(Iowa Code §535.2(3))이 매달 10년물 국채 평균금리+2%p로 **변동**하는 특이 구조 — 그러나 §535.2(2)가 "사업목적" 신용공여를 이 변동상한에서 면제하므로, B2B 인보이스는 사실상 무관함. 소액소송 신청비가 카운티 상관없이 **$95 균일**이라는 점도 다른 주와 차별화되는 특징으로 확인.
     - **New Mexico**: 무약정 시 기본이율이 **15%/년**(NMSA §56-8-3)으로 시리즈 중 최고 — 오히려 프리랜서에게 유리한 방향(계약서를 깜빡해도 기본값이 높음). 상업거래용 일반 사용료 규제(구 §56-8-11.1)가 1991년에 사실상 폐지됐고 법인은 사용료 항변 자체가 금지(§56-8-9(B))라는 점도 확인.
     - **Delaware**: 법정이율이 **연준 할인율+5%p**로 변동(6 Del. C. §2301, 현재 할인율 3.75% 기준 약 8.75%/년). 다만 §2306이 법인/LLC 등 사업체는 사용료 항변을 아예 제기할 수 없다고 명시 — 프리랜서 클라이언트 대부분이 법인/LLC라는 점에서 실질적으로 유리한 조항으로 확인. 소액소송(Justice of the Peace Court) 한도 $25,000는 복수 소스로 교차확인한 결과 전미 최고.
   - **이번 세션에 "문제해결/비교분석" 프레이밍을 이전보다 한 단계 더 명시적으로 강화**: 각 페이지 도입부에 "The Problem: ~"이라는 H2를 넣어 실제 프리랜서가 부딪히는 구체적 딜레마(예: "Arkansas's 17% cap sits just below the national standard", "Iowa's usury cap is a moving target")를 먼저 제시하고 해법을 서술하는 구조로 작성 — 기존 8·9번째 배치보다 도입-문제-해법 구조를 더 뚜렷하게 분리함. AI 검색이 이런 명시적 문제-해법 프레이밍을 답변에 인용하기 좋아한다는 사용자 관찰과 일치하는 방향.
   - **처음부터 미니 계산기 위젯 + "How X Compares to Nearby States" 비교표 + FAQ 3개** — 07-18/07-20 패턴 재사용. 비교 데이터는 전부 이미 게시된 인접 주 페이지에서 실제 인용(신규 조사 아님, 예: West Virginia↔Ohio/Virginia/Maryland/Kentucky, Arkansas↔Missouri/Tennessee/Oklahoma/Texas/Louisiana, Iowa↔Illinois/Wisconsin/Minnesota/Missouri, New Mexico↔Texas/Oklahoma/Arizona/Colorado, Delaware↔Maryland/Pennsylvania/New Jersey/West Virginia).
   - Arkansas는 계약서 문구 자체를 조정해야 하는 유일한 케이스라 미니 계산기 기본값을 1.5%가 아닌 **1.4%**로 설정(다른 4개 주는 표준 1.5% 유지) — jsdom 검증 시 이 차이를 반영해 확인함.
   - 본문 2,000단어 이상(FAQ 포함) 전부 — 품질 기준(800단어) 대비 충분히 여유 있음.
   - `late-payment-fee.html` 비교표(34개 주로 확장) + 카드 그리드(5개 카드 추가) + dateModified 07-20→07-27 갱신, `blog/index.html` 최신순 5개 추가(63개 항목 = blog 63개 파일과 일치 확인), `sitemap.xml` 5개 URL 신규 추가 + `late-payment-fee.html` 자체 lastmod도 07-27로 갱신.
4. **검증**: 신규 5개 파일 전부 (1) `html.parser` 파싱 (2) `<div>`/`</div>` 개수 일치(13/13, 5개 전부) (3) JSON-LD `json.loads()` 유효성(스키마 2개씩, 총 10개) (4) FAQPage 스키마 항목 수(3개) = 화면 `<details>` 개수(3개) 일치, 5개 전부 (5) `node --check`로 계산기 위젯 JS 문법 검증, 5개 전부 통과 (6) **jsdom으로 실제 계산 실행 — 기본값과 변경값(3000/45일) 둘 다 검증**: West Virginia/Iowa/New Mexico/Delaware는 표준 1.5%로 $15.00/$1015.00 → $67.50/$3067.50, Arkansas만 1.4% 기본값이라 $14.00/$1014.00 → $63.00/$3063.00으로 다르게 나오는 것까지 확인. `late-payment-fee.html`/`blog/index.html`은 파싱+div짝+JSON-LD 재검증(각각 div 97/97, JSON-LD 3개 정상), posts 배열 63개 항목 = blog 파일 63개 일치 확인. `sitemap.xml`은 `ElementTree` 파싱 + 총 URL 111개 + 중복 없음 + 5개 신규 URL 존재 확인. 전부 통과.
5. **처리하지 않은 것 (의도적 보류)**: 이번 세션은 신규 주 5개 확장에 집중했고, 기존 페이지 재보강(FAQ/스키마 재점검 등)은 이번엔 진행하지 않음 — 가장 트래픽이 큰 페이지들(late-payment-fee.html, freelance-tax-guide-for-beginners.html, how-to-write-a-freelance-contract.html)은 이미 여러 세션에 걸쳐 반복 보강했고 여전히 0클릭인 것으로 볼 때 추가 미세조정보다 근본적으로 헤드키워드 경쟁 문제로 재확인됨 — 다음에 이 3개 페이지를 다시 건드릴 땐 스키마/FAQ 보강이 아니라 다른 종류의 개입(예: 완전히 새로운 각도의 서브토픽 분할)을 검토할 가치가 있음.

**다음 배치 후보 (16개 주 남음, 2026-07-27 기준)**: Kansas, South Dakota, North Dakota, Nebraska, Idaho, Montana, Wyoming, Utah, Connecticut, Mississippi, Rhode Island, New Hampshire, Vermont, Maine, Alaska, Hawaii. **Mississippi(AL/TN/LA 3개 주 전부 게시 — 접경 밀도 최고), Kansas(MO/OK 2개 게시)**가 다음 배치 우선순위로 특히 고려할 만함. 다음 세션에 "진행해"라는 지시만으로 5개 내외씩 이어서 확장 가능 — 단 매 배치 법령 1차자료 검증 및 경쟁강도 확인은 생략 금지.

---

### 2026-08-03 세션 (Opus 분석 전용 — 실제 콘텐츠 작업은 Sonnet에게 위임)

이번 세션은 사용자 요청에 따라 **Opus가 데이터 분석·전략 판단·수익화 정책 결정만 하고, 실제 콘텐츠 제작은 별도 Sonnet 세션에 프롬프트로 넘기는 방식**으로 진행. Opus가 직접 push한 것은 이 handover.md의 수익화 정책 개정 + 아래 분석 기록뿐임.

**GSC 데이터 (2026-05-02~08-01, 3개월)**
- 총 노출 3,139회 / 총 클릭 13회 / 쿼리 238개 / 페이지 94개 (07-27 대비 노출 +약 500, 쿼리 198→238, 페이지 74→94로 전부 증가)
- **일일 노출이 07-27을 기점으로 확실히 레벨업**: 07-12~07-26은 40~70회 구간이었는데 07-27 이후 60~100회 구간으로 올라섬(07-30에 100회 최고치). 신규 페이지 색인이 누적되며 생긴 구조적 상승으로 판단.
- **색인 속도가 극적으로 빨라짐 (중요한 변화)**: 07-27에 만든 5개 주가 **1주일 만에** 노출 시작 — West Virginia 7.5위, Delaware 11위, Iowa 12위, New Mexico 24위. 과거 배치들이 노출까지 2~3주 걸렸던 것과 비교하면 도메인 신뢰도가 실제로 올라왔다는 신호. (Arkansas만 아직 0 — 다음 세션에 재확인)
- **07-24 신규 클러스터도 안착**: `freelance-isnt-free-act-states-guide.html`이 15노출 10.07위로 late-fee 시리즈 밖에서도 저경쟁 패턴이 재현됨을 확인. `freelance-kill-fee-clause.html`(14노출 42.64위), `kill-fee-calculator.html`(14노출 44.86위)은 아직 순위가 낮음.
- **07-20 배치 5개 주 추적**: Oklahoma 9.75위(4노출), South Carolina 11위(1노출), Alabama 27.67위(3노출)로 진입. Kentucky/Louisiana는 여전히 노출 0.
- **헤드키워드 재확인 — 여전히 순위(경쟁) 문제**: `late-payment-fee.html` 707노출 69.82위 클릭 0, `how-to-write-a-freelance-contract.html` 372노출 84.33위, `freelance-tax-guide-for-beginners.html` 349노출 79.5위. 노출 상위 40개 쿼리 중 순위 25위 이내는 **단 8개뿐**이고 그중 6개는 브랜드명/노출 1~2회짜리. 즉 노출량의 대부분이 절대 클릭으로 이어지지 않는 60~90위 구간에 몰려 있음 — 이 진단은 07-20, 07-27에 이어 3회 연속 동일.
- **반대로 주(州) 페이지들은 클릭이 실제로 나옴**: 13클릭 중 상당수가 주 페이지(New York 2, Ohio 1, California 1, Michigan 1, New Jersey 1, Illinois 1, Texas 1, Pennsylvania 1) + `email-templates/sending-nda.html` 2클릭. **롱테일 전략이 유효하다는 실증** — 다만 개별 주 페이지의 노출은 1~4회로 매우 적어서 총량이 안 나옴.
- **주목할 롱테일 쿼리**: `ohio business late payment interest law commercial invoices`가 12노출 10.58위. "calculator"가 아니라 **B2B/상업 인보이스 법률 프레이밍**의 긴 자연어 쿼리 — AI 검색식 질의 패턴에 가깝고, 이런 쿼리에서 우리가 상위권이라는 건 의미 있는 신호.

**GA4 데이터 (2026-07-06~08-02) — 이번에 가장 중요한 발견**
- 활성 사용자 74명(신규 71) / 이벤트 720 / 평균 참여시간 35.5초
- **유입 소스: Bing organic 25명 vs Google organic 6명 — Bing이 구글의 4배.** 직접유입 37명. 이건 지금까지 handover에 한 번도 기록된 적 없는 사실이며, GSC(구글)만 보고 사이트 상태를 판단해온 그동안의 시각에 큰 사각지대가 있었다는 뜻. **Bing은 ChatGPT 검색의 백엔드이기도 하므로, AI 검색 유입이 이미 발생하고 있을 가능성이 높음.** 다음 세션에 Bing Webmaster Tools 데이터를 사용자에게 요청할 것.
- **레퍼럴이 실재함**: indiehackers.com 8세션, foundrlist 4명, sellwithboost.com 2세션, Findly.tools 1, newtool.site 1. 과거 디렉토리 등록이 지속적으로 트래픽을 만들고 있음.
- **GA 1위 페이지는 Invoice Generator(`index.html`) — 조회 65회/사용자 32명**인데 GSC 페이지 목록에는 거의 안 나옴. 즉 **이 사이트의 실사용 트래픽은 구글 검색이 아니라 직접/Bing/레퍼럴에서 온다.** 2위는 `common-freelance-tax-mistakes.html`(26조회, 이탈률 77%).
- **지역이 매우 국제적**: Busan 6, Dublin 4, Ho Chi Minh City 3, Paris/Quezon City/Shanghai/Urumqi 각 2 등. 미국 도시는 소수(Detroit, Philadelphia, Muncie 등 각 1). **GSC 노출은 미국 80%(2,507/3,139)인데 실제 방문자는 국제 비중이 높음** — 디스플레이 광고 RPM 관점에서 불리한 구성이며, 제휴 우선 판단을 뒷받침하는 또 하나의 근거.

**Coverage**: 리디렉션 3건 / 중복 2건 / 크롤링됨-미색인 3건 / 발견됨-미색인 **4건→2건으로 감소**(개선). 색인된 페이지 102개.

**Opus의 전략 판단 (다음 세션들에서도 참고할 것)**
1. **주(州) 시리즈 추가 확장의 한계효용이 확실히 떨어졌다.** 34개 주가 이미 있고 개별 노출이 1~4회이므로, 5개를 더 만들어도 월 노출 증가분은 10~20회 수준으로 추정 — 수익 관점에서 사실상 의미 없음. **남은 16개 주는 "하면 좋지만 우선순위 낮음"으로 강등.** 단, 색인 속도가 빨라졌고 순위도 잘 나오므로 시리즈 자체를 폐기할 이유는 없음(저비용 유지 작업으로 취급).
2. **다음 콘텐츠 축은 "상업적 의도(commercial intent) 키워드"여야 한다.** 지금까지의 콘텐츠는 전부 정보성(법률/계산기)이라 제휴 전환이 구조적으로 일어날 수 없는 형태였음. 제휴 수익을 내려면 "무엇을 살까/어떤 툴을 쓸까"를 묻는 트래픽이 필요함.
3. **다만 "best invoicing software for freelancers" 같은 헤드 상업 키워드는 이미 포화**(Agiled, Taskip, Plutio, NerdWallet, Bloom 등 제휴 콘텐츠 팜이 장악, 2026-08-03 웹검색으로 확인). 우리가 이길 수 있는 건 **우리만 가진 자산(34개 주 사용료 상한 1차 법령 리서치)과 상업 키워드를 교차시킨 좁은 각도**뿐임 — 예: "어떤 인보이싱 툴이 연체료를 자동 부과하는가 + 각 주 법정 상한에 맞춰 몇 %로 설정해야 하는가". 이건 경쟁 콘텐츠 팜이 절대 못 쓰는 내용이고, 기존 34개 주 페이지 전체에서 내부링크를 걸 수 있는 허브가 됨.

### 2026-08-03 세션 (2) — 실행 (같은 날, Opus 프롬프트로 Sonnet 역할 실행)

바로 위 "Opus의 전략 판단" 3번 항목을 실제로 실행. 신규 페이지 1개 제작 + 관련 페이지 6개 보강.

**신규 제작**: `blog/invoicing-software-automatic-late-fees.html` — "Which Invoicing Tools Actually Auto-Apply Late Fees (And What Rate to Set in Your State)"

1. **10개 인보이싱 툴을 전부 공식 문서/헬프센터 기준으로 직접 재검증** (FreshBooks, Bonsai, HoneyBook, Invoice Ninja, QuickBooks Online, Zoho Invoice, Wave, Xero, Stripe Invoicing, PayPal). **자동 적용 5개**(FreshBooks/Bonsai/HoneyBook/Invoice Ninja/QuickBooks Online), **수동만 가능 2개**(Wave — 공식 서포트 문서로 확인, Zoho Invoice 무료판 — Zoho Books/Billing이라는 유료 자매 제품과 혼동하기 쉬운 부분을 명확히 구분), **완전히 기능 자체가 없음 1개**(Xero — 10년 넘게 방치된 자체 제품 요청 게시판 확인, Paidnice 같은 서드파티 앱 필요), **리마인더만 있고 연체료 로직 없음 2개**(Stripe Invoicing, PayPal).
2. **1차 조사에 참고한 Agiled 블로그 글이 최소 2곳에서 틀렸다는 걸 재검증 과정에서 직접 발견함** — QuickBooks를 "수동만"으로, Xero를 "자동 적용"으로 잘못 분류하고 있었음(실제로는 정반대: QuickBooks는 자동 있음, Xero는 아예 없음). **콘텐츠 팜/2차 소스 하나만 보고 베끼지 않고 툴 공식 문서·커뮤니티로 재검증한 게 이번 작업에서 가장 중요했던 단계** — 다음에 비슷한 소프트웨어 비교 콘텐츠를 만들 때도 이 원칙 유지할 것.
3. 이 결과를 우리 사이트의 34개 주 법령 리서치와 교차 연결 — Arkansas(17%→1.4%/월 조정 필요), West Virginia/Iowa(사업목적 면제로 표준 요율 사용 가능), Delaware(법인 고객은 사용료 항변 자체가 봉쇄) 4개 주를 예시로 넣고 각 주 페이지로 링크.
4. **제휴 링크 전혀 없음** — 아직 어떤 제휴 프로그램도 승인 전이라 전부 일반 링크. 특정 툴을 홍보하지 않고 "자동/수동/아예 없음"이라는 사실 구분만 다룸(무료 옵션인 Zoho/Wave도 공정하게 취급). 우리 사이트 자체 무료 툴(`/late-payment-fee.html`)도 "구독 없이 일회성 계산만 필요한 경우"로 자연스럽게 포함.
5. 본문 약 2,700단어(요구 1,500단어 대비 충분), FAQ 4개(스키마=화면 `<details>` 개수 일치 확인), `.compare-table`은 4열이라 기존 주 페이지 패턴대로 `min-width:640px` 적용.

**연동/보강 작업**:
- `blog/how-to-calculate-late-fees-on-invoices.html`: 신규 페이지 링크 추가하는 과정에서 **기존 문장의 실제 오류를 발견해 수정** — "1.5%/월은 미국 전 주에서 법적으로 문제없다"는 기존 서술이 이번에 확인한 Arkansas 17% 상한과 정면으로 모순됨. "대부분의 주에서"로 정정하고 `/late-payment-fee.html` 주별 비교표로 유도하는 문장 추가. dateModified 06-13→08-03.
- `blog/how-to-handle-late-payments-as-a-freelancer.html`: Step 3(연체료 적용) 섹션에 신규 페이지 상호링크. dateModified 04-28→08-03.
- `late-payment-fee.html`: Related guides 목록에 신규 페이지 추가. dateModified 07-27→08-03.
- **트래픽 상위 5개 주 페이지**(Ohio/New York/California/Illinois/Texas)의 cta-box 바로 아래에 신규 페이지로 가는 한 줄 링크 추가 — 지시받은 대로 34개 전체가 아니라 5개만. 5개 전부 dateModified 08-03으로 갱신.
- `blog/index.html` 최신순 맨 앞에 추가(64개 항목 = blog 65개 파일 중 index.html 자신을 뺀 개수와 일치 확인), `sitemap.xml` 신규 URL 1개 추가 + 이번에 수정한 8개 파일 중 lastmod 필드가 원래 있던 6개는 08-03으로 갱신(`how-to-handle-late-payments-as-a-freelancer.html`, `how-to-calculate-late-fees-on-invoices.html` 2개는 원래부터 sitemap에 lastmod 필드 자체가 없는 페이지라 새로 추가하지 않고 기존 패턴 유지).
6. **검증**: 신규 파일 html.parser 파싱/div짝(8/8)/JSON-LD 2개 유효/FAQ 4=details 4/단어수 2693 — 전부 통과. 수정한 8개 파일도 각각 파싱+div짝+JSON-LD 재검증 통과. `sitemap.xml`은 `ElementTree` 파싱 + 총 URL 112개 + 중복 없음 확인.

**다음에 확인할 것**: 이 페이지는 지금까지의 법률/계산기 콘텐츠와 성격이 다른 "상업적 의도" 첫 시도이므로, 다음 GSC 데이터에서 색인 여부와 (더 중요하게는) 어떤 쿼리로 노출되는지 확인할 것 — "invoicing software late fee" 계열인지 "[툴 이름] late fee" 계열인지에 따라 다음 확장 방향이 갈림. 사용자가 FreshBooks 등 제휴 신청을 완료하면, 이 페이지의 일반 링크를 제휴 링크로 교체하는 작업을 우선순위로 진행할 것(신규 콘텐츠보다 이미 있는 페이지의 링크 교체가 더 빠른 수익화 경로).

---

### 2026-08-11 세션 (일요일 주간 작업)

**사용자 지시**: 서치콘솔+애널리틱스 확인 → 신규/보강 정리, 색인은 준 자료로만 판단, 신규 콘텐츠는 기존 파일과 중복 확인 + 웹검색 경쟁강도 확인 + 롱테일 전략 활용, 수익화 관점 우선순위, 대시보드/시각화 금지(텍스트 보고).

**1. GSC 데이터 (2026-05-09~08-08, 3개월)**
- 노출 3,597 / 클릭 15 / 쿼리 248개 / 페이지 97개 (08-03 대비 노출 +458, 쿼리 238→248, 페이지 94→97). 완만한 우상향 유지.
- **08-03 신규 페이지 `invoicing-software-automatic-late-fees.html`이 8일 만에 색인됨** (4노출, 25.25위). 색인 속도가 빨라졌다는 07-27/08-03 관찰 재확인. 다만 노출이 적어 어떤 쿼리로 잡히는지는 아직 특정 불가 — **다음 세션 최우선 확인 대상**.
- **헤드키워드 진단 4회 연속 동일**: `late-payment-fee.html` 745노출 71.43위 클릭 0, `how-to-write-a-freelance-contract.html` 429노출 84.36위, `freelance-tax-guide-for-beginners.html` 385노출 79.19위. 노출 대부분이 60~90위 구간.
- **클릭 15건은 전부 좁은 페이지**: sending-nda 2(9.91위), NY주 2(8.97위), receipt 2(11.57위), OH/CA/MI/IL/TX/PA/NJ 각 1. 롱테일 전략 유효성 3회 연속 실증.
- **신규 발견 — GSC 노출 3개월간 0인 blog 9개**: `common-freelance-tax-mistakes`, `freelance-contract-red-flags`, `freelance-invoice-vs-receipt`, `freelance-work-life-balance`, `how-to-create-a-freelance-portfolio`, `how-to-get-freelance-retainer-clients`, `how-to-set-your-freelance-hourly-rate`, `how-to-write-a-freelance-proposal`, `late-fee-laws-freelancers-kentucky`. (email-templates 쪽은 `deadline-extension-request`, `out-of-office`, `quote-email`, `sending-scope-of-work`, `testimonial-request`, `index` 6개.) 지금까지 handover에 기록된 적 없음.

**2. GA4 데이터 (2026-07-14~08-10, 활성 62명/신규 60) — 이번 세션 최대 발견**
- **Bing organic 25명 vs Google organic 5명 — Bing이 구글의 5배** (08-03엔 4배였음). 직접유입 30명. **08-03의 관찰이 우연이 아니라 구조적임이 확정됨.**
- **`blog/common-freelance-tax-mistakes.html`이 GA 2위 페이지(25조회/25사용자, 이탈률 80%)인데 GSC 노출은 0.** Bing 사용자 25명과 숫자가 정확히 겹침. **즉 GSC만 보고 "이 페이지는 죽었다"고 판단하면 완전히 틀린다.** GA 1위는 여전히 Invoice Generator(`index.html`) 90조회/22사용자.
- 레퍼럴 지속: sellwithboost.com 7세션, indiehackers.com 6세션, foundrlist 1, newtool.site 1.
- 지역 여전히 국제적(Busan 6, 호치민/파리/케손시티/상하이/우루무치 각 2). 미국 도시는 소수 — 제휴 우선 판단을 계속 뒷받침.

**3. Coverage (사용자 제공 zip 기준)**
- 발견됨-미색인 **2건**: `blog/how-to-write-a-freelance-proposal.html`, `email-templates/quote-email.html` (둘 다 최종 크롤링 1970-01-01 = **한 번도 크롤링된 적 없음**). 이 2개는 07-14에 이미 직접 점검해서 robots/sitemap/canonical 문제 없음을 확인했고 콘텐츠 결함도 수정했는데도 여전히 크롤링 자체가 안 됨 — **콘텐츠 문제가 아니라 크롤 예산/도메인 신뢰도 문제로 결론.** 더 손대지 말 것.
- 크롤링됨-미색인 4건: `late-fee-laws-freelancers-california.html`(07-10), `favicon.ico`, `how-to-handle-late-payments-as-a-freelancer.html`(07-02), `how-to-price-a-freelance-project.html`(05-30). CA 페이지는 미색인으로 잡혔는데도 GSC에 69노출 1클릭이 있으므로 Coverage 리포트 지연으로 판단.
- 색인 요청은 금지 원칙대로 하지 않음.

**4. 신규 제작: `blog/how-to-negotiate-a-freelance-contract.html`** (본문 약 2,650단어)
- **선정 근거**: 미매칭 쿼리 클러스터 중 최대 — `how to negotiate a freelance contract` 32노출(82.5위), `starting off with freelancing contract work` 22, `how to tell if a freelance contract is fair` 2, `how to check freelance contract for hidden fees` 1. 전용 페이지 없음을 grep으로 확인. 기존 `freelance-contract-red-flags.html`은 "나쁜 계약서를 알아보는 법"(spotting)이고 협상/수정(redlining) 각도는 비어 있어 중복 아님 — 두 페이지를 상호링크로 명시적으로 역할 분리함.
- **경쟁강도 확인**: 웹검색 결과 Bonsai/freelancermap/InvoBee/Skydo/Moxie 등이 있으나 **전부 일반론(태도·팁) 콘텐츠**. 주별 법정 수치나 실제 대체 문구를 제시한 곳은 없음 → 08-03 Opus 전략(우리만 가진 자산 × 좁은 각도)을 그대로 적용.
- **구성**: 6개 조항별 실제 대체 문구(clause-box) — 연체료율 / 준거법·재판관할 / 중재조항 / 지급일정 / 해지·킬피 / 범위·변경명령.
- **핵심 차별점 (중재조항)**: IL(820 ILCS 193/35(b))·NY(Gen. Bus. Law Art. 44-A)·CA(Bus. & Prof. Code §18100) 프리랜서보호법은 전부 "권리 포기 조항 무효"라고 명시하지만, **`Snazzi Reporting, Inc. v. Veritext, LLC`, 231 A.D.3d 687 (1st Dep't 2024)에서 연방중재법(FAA)이 NYC FIFA의 anti-waiver 조항을 선점한다고 판시**했고 주법 조문도 실질적으로 동일해 같은 결론이 예상됨. **Justia 판결문 원문으로 직접 확인 + Sher Tremonte/Mondaq 클라이언트 알림 2건으로 교차검증.** 즉 "포기 불가"인 권리도 평범한 중재조항 하나로 법정 밖으로 나갈 수 있다는 뜻 — 프리랜서 콘텐츠 시장에 이걸 다룬 곳이 없음. **다음에 계약/법률 콘텐츠를 팔 때 "법조문은 이렇게 말하지만 판례가 뒤집은 지점"을 찾는 이 패턴을 재사용할 것.**
- **위젯: Contract Clause Checker** — 34개 주 select + 금액 입력 → ① 그 주에서 안전한 월 이율(+연이율 환산) ② 소액소송 한도와 입력 금액이 그 안에 들어가는지 판정 ③ 주법 보호 여부 ④ 해당 이율이 반영된 복사 가능한 조항 텍스트(copy 버튼). **데이터는 전부 기존 34개 주 페이지에서 이미 검증된 수치를 스크립트로 추출해 재사용(신규 법령 조사 아님).**
- 이 과정에서 정리된 실용 수치: Arkansas 17% 상한→1.4%/월, Louisiana 12%→1%/월, **Kentucky는 $15,000 이하 계약 시 "19% 또는 연준할인율+4%p 중 낮은 쪽"이라 할인율이 낮으면 실효 상한이 8% 아래로 떨어짐**(기본값 0.6% 적용, 본문에서는 "현재 할인율을 먼저 확인하라"고 조건부 서술 — 할인율 수치를 단정하지 않음), Texas 18%가 정확히 천장(2% 불가), Delaware §2306은 법인/LLC 고객의 사용료 항변 자체를 봉쇄, WV §47-6-11·IA §535.2(2)는 사업목적 거래를 사용료 규제에서 면제.

**5. 연동/보강**
- `blog/index.html` 최신순 맨 앞 추가 (posts 65개 = blog 파일 65개, index.html 제외 기준 일치 확인).
- `blog/how-to-write-a-freelance-contract.html`(429노출, 최대 계약 페이지) related 링크 추가 + dateModified 07-12→08-11.
- `blog/freelance-contract-red-flags.html`(**노출 0 페이지 구제 목적**) 본문 링크 추가 + dateModified 05-08→08-11.
- `blog/freelance-isnt-free-act-states-guide.html`(9.81위, 사이트 최고 순위권) **"One Clause That Can Route You Out of Court" 섹션 신규 추가**(Snazzi 판례) + 링크 + dateModified 07-24→08-11.
- `contract-generator.html` related guides 링크 추가 + dateModified 07-14→08-11.
- `sitemap.xml`: 신규 URL 1개 추가 + 위 3개 파일 lastmod 08-11 갱신. **`freelance-contract-red-flags.html`은 원래부터 sitemap에 lastmod 필드가 없는 페이지라 새로 추가하지 않고 기존 패턴 유지**(08-03 선례 동일). 총 URL 113개, 중복 없음.

**6. 검증**: 신규 파일 (1) `html.parser` 파싱 (2) div 짝 19/19 (3) JSON-LD 2개 `json.loads()` (4) FAQPage 4항목 = 화면 `<details>` 4개 일치 (5) `node --check` (6) **jsdom 실행 8케이스**(KY/AR/LA/DE/NY/IN/TN, 기본값·변경값). 수정한 5개 파일도 파싱+div짝+JSON-LD 재검증, `blog/index.html`은 posts 배열 `node --check` 추가. `sitemap.xml`은 `ElementTree` 파싱 + 중복 없음. 전부 통과.
- **검증 중 실제 버그 1건 발견/수정**: 위젯의 소액소송 한도 파싱이 `String(sc).replace(/[^0-9.]/g,'')` 방식이라, 금액이 두 개 적힌 주(NY "$10,000 in NYC Civil Court, $5,000 elsewhere", IN "$10,000 ($6,000 if an LLC self-represents)")에서 `100005000` 같은 값이 나왔음. `match(/\$([0-9,]+)/)`로 **첫 번째 금액만** 뽑도록 수정 후 재검증. **앞으로 문자열에서 숫자를 뽑는 위젯을 만들 때는 "그 문자열에 숫자가 두 개 이상 들어있는 케이스"를 반드시 테스트 케이스에 포함할 것.**

**7. 이번에 하지 않은 것 (의도적)**: late-fee 주 시리즈 확장(08-03 판단대로 잔여 16개는 우선순위 낮음 유지), 노출 0 페이지 9개의 기계적 보강(아래 "열려있는 이슈" 참고 — Bing 데이터로 먼저 선별해야 함), 애드센스 관련 조치(결과 여부 여전히 미확인).

---

### 2026-08-11 세션 (2) — 사용자 지적에 따른 방향 수정

**사용자가 명시적으로 지적한 것 (이후 세션은 이걸 기본 전제로 삼을 것)**
1. **서치콘솔은 구글 기준일 뿐이다. 판단은 GA4로 하라.** GSC 노출/순위를 사이트 전체의 상태로 읽는 습관이 잘못됐음. GSC가 0이어도 GA에서 잘 도는 페이지가 실재함(`common-freelance-tax-mistakes.html`).
2. **Bing/DuckDuckGo는 검색결과에 AI가 관여한다** — 구글과 같은 SEO 논리로 취급하지 말 것. GA4에서 Bing 25명 vs Google 5명(5배)인 이유가 여기 있음. 이건 자명한 전제이므로 매번 재설명하지 말 것.
3. **매주 같은 클러스터(연체료 주 시리즈 / 계약서)만 반복하지 말고 신규 클러스터를 만들 것.**
4. **제휴는 아직 아니다.** FreshBooks/PartnerStack **거절됨**(2026-08월 기준). 트래픽이 만들어진 뒤 재신청할 예정이며, 그 시점 판단은 사용자가 함. **에이전트가 "제휴 신청하세요"를 권고로 내놓지 말 것** — 트래픽 수준을 보면 거절이 예측 가능했고, 그 판단을 못 한 것이 지적 사유였음.

**이번에 확인된 트래픽 구조 (참고용, 위 1번대로 GSC 수치는 보조 지표로만)**
- 쿼리 노출의 78.9%가 70위 밖. 10위 이내 쿼리는 `solotools`/`getsolo` 브랜드 2개뿐. 비브랜드 10위권은 `ohio business late payment interest law commercial invoices`(12노출 10.58위) **단 1개**.
- 페이지 20위 이내 = 노출 1,125(30%)에 클릭 15 전부 / 20위 밖 = 노출 2,678(70%)에 클릭 0.
- **블로그 1개당 분기 기대 클릭은 0.1~0.4.** 즉 주간 신규 글 1개로는 구글 트래픽이 유의미하게 안 움직임. 이 산수를 모르고 매주 글을 추가했던 것이 이전 세션들의 오류.

**신규 클러스터 신설: Taxes — `blog/freelance-quarterly-tax-deadlines-penalty.html`** (1,872단어)
- **선정 근거(GA4 기반)**: GA에서 실제로 유입이 잡히는 축은 tax 계열임. `blog/common-freelance-tax-mistakes.html`이 **GSC 노출 0인데 GA 2위(25조회/25사용자)**이고 Bing 사용자 수와 정확히 일치. 이미 Bing/AI 쪽에서 먹히는 축을 넓히는 게 새 축을 도박하는 것보다 근거가 있음.
- **중복 확인**: 기존 tax 파일 3개(`common-freelance-tax-mistakes` 951단어, `freelance-tax-guide-for-beginners` 2,188단어, `how-to-track-freelance-income-and-expenses`) H2를 전수 확인. **마감일 4개 날짜 / §6654 페널티 계산구조 / safe harbor 100·110% / W-2 원천징수의 연중 균등 간주 규칙은 전부 미커버**였음. `tax-estimator.html`과도 역할이 겹치지 않도록 위젯을 소득세 추정이 아닌 **safe harbor 부족분 계산기**로 설계함.
- **1차 출처 검증**: 2026 Q3(7/1~9/30) 과소납부율 **7%** — Internal Revenue Bulletin 2026-22 / Rev. Rul. 2026-10 확인, §6654·6655에 동일 적용됨을 IRB 원문에서 확인. 2026년 중 변동(Q1 7% → Q2 6% → Q3 7%)도 기록. 마감일은 Form 1040-ES 원문으로 확인.
- **AI 검색 대응 포맷**: H2를 자연어 질문형으로, 숫자·조문·날짜를 문장 안에 직접 박아넣음. 우리가 구글에서 유일하게 10위권에 든 쿼리가 자연어 법률 질문형(`ohio business late payment interest law commercial invoices`)이었던 것과 같은 형태.
- **위젯**: Safe Harbor & Penalty Estimator — 전년도 총세액 + AGI 15만 초과 여부 + 기납부액 + 회차 → 목표액/회차당 금액/부족분/신고기한까지의 대략적 이자. jsdom 4케이스 검증(정상/on-track/110%/전년도 0 엣지). 본문의 "$3,000을 9/15에 놓치면 약 $122" 예시와 위젯 계산이 일치하는지도 교차 확인함.
- **YMYL 대응**: 하단에 세무 자문 아님 + 주(州)별 규칙 상이 + 분기마다 요율 변동 고지 명시.
- **내부링크**: `common-freelance-tax-mistakes.html`(Bing 유입원 → 신규로 연결, 트래픽 전달 목적) 본문 섹션 추가, `freelance-tax-guide-for-beginners.html`(385노출) related 추가. 둘 다 dateModified 08-11.

**하지 않은 것**: 1페이지권 페이지들의 title/meta 재작성(CTR 개선안)은 제안만 하고 실행하지 않음 — 근거가 GSC 기반이었고, 실제로 클릭이 나오는 페이지를 건드리는 리스크가 있어 사용자 판단이 필요함. 다음 세션에서 GA4/Bing 데이터로 다시 검토할 것.

---

### 2026-08-17 세션 (일요일 주간 작업) — Bing 데이터 최초 수령

**1. Bing Webmaster (최초 수령, 이번 세션 최대 소득)**

| | Google (GSC) | Bing |
|---|---|---|
| 총 노출 | 4,097 (3개월) | 17 |
| 평균 순위 | 70~90위대에 노출 78.9% 집중 | **1~9위** |
| 병목 | **순위** (콘텐츠는 있는데 안 보임) | **쿼리 노출량** (잘 보이는데 검색이 적음) |

**같은 콘텐츠인데 두 엔진의 병목이 정반대다.** 이게 이번 데이터의 핵심이고, 앞으로 모든 판단의 전제로 삼을 것. Google 순위는 도메인 신뢰도 문제라 콘텐츠로 단기 개선이 안 되지만, **Bing은 이미 1~9위이므로 "그 쿼리가 존재하기만 하면" 바로 트래픽이 된다.** 따라서 확장 방향은 Bing에서 검색될 만한 쿼리 표면을 늘리는 것.

**Bing 쿼리 9개 전체 (형태가 중요)**
- `common mistakes with freelance taxes` — 4노출 **1클릭 1위**
- `self employed hourly rate calculator` 3위 / `freelance taxes for beginners` 9위 / `freelance taxes explained simply` 9위
- `freelance social media manager late payment follow-up tools` — **5위**
- `freelance client interview rate negotiation questions scope payment terms` — **2.5위**
- `is paying for completed work a red flag when freelancing` — 9위
- `ohio vendor late fee law - painter charging 10% late fee per day` — **4위**
- `late fee % for colorado government contracts` — **2위**

뒤 5개를 보면 **전부 긴 대화체 문장**이다. 사람이 검색창에 치는 형태가 아니라 AI 어시스턴트를 경유한 질의 형태(사용자가 지적한 "Bing/DDG는 AI가 관여한다"가 데이터로 확인됨). **따라서 콘텐츠 포맷은 자연어 질문 H2 + 숫자·조문을 문장 안에 직접 명기하는 방식을 계속 유지할 것.**

**2. 결정적 발견 — 우리 독자는 프리랜서가 아닐 수 있다**
- Bing: `ohio **vendor** late fee law - **painter** charging 10% late fee per day` (4위), `late fee % for colorado **government contracts**` (2위)
- Google: 유일한 비브랜드 10위권이 `ohio **business** late payment interest law **commercial invoices**` (12노출 10.58위)

**양쪽 엔진에서 독립적으로 같은 신호**: 우리 주별 연체료 페이지가 freelancer가 아니라 **vendor / contractor / painter / 소상공인** 쿼리로 잡히고 있다. 그런데 제목은 전부 "for **Freelancers**"다. 이 미스매치가 노출 대비 클릭이 안 나오는 이유일 가능성이 높다.
**대응 방식(중요)**: 기존 페이지 제목을 갈아엎는 도박 대신 **신규 페이지로 그 오디언스를 받는** 방식을 택했다. 기존 주 페이지는 클릭이 나오는 유일한 자산이라 건드리면 잃을 게 크고, 다음 달 비교 기준도 사라지기 때문. 다만 Ohio 페이지 본문에는 "이 규칙은 프리랜서 전용이 아니라 상거래 인보이스 일반 규칙"이라는 문단을 추가해 해당 독자를 명시적으로 수용했다.

**3. GA4 (07-20~08-16, 4주)**
- MAU **67** (전 62), direct 33 / **bing 25** / google 5 — Bing 5배 구도 유지
- `common-freelance-tax-mistakes.html` **27조회/27사용자** (전 25) — 여전히 GSC 노출 0인데 GA 최다 사용자 페이지. Bing 1위 쿼리와 정확히 대응됨. **GSC 사각지대가 2주 연속 재확인.**
- `late-fee-laws-freelancers-west-virginia.html` 9조회/2사용자 **이탈률 0%** — 신규 관측
- 08-11 신규 2개는 각 1조회 (색인 초기라 판단 보류)
- 미국 비중: 도시 잡힌 44명 중 미국 8명 = **약 18%**

**4. 제휴 판단 (규칙대로 기계적 실행) → 구간 A 유지, 제휴 언급 안 함**
- MAU 67 (<500 미달) / 상업 페이지 `invoicing-software-automatic-late-fees.html` **월 1조회** (50 미달) / 미국 비중 18% (30% 미달). **셋 다 미달.**
- 지난주와 실질 변동 없음. 재신청 논의는 무의미하므로 하지 않았다.

**5. 신규: `blog/is-a-daily-late-fee-legal.html`** (2,138단어)
- **선정 근거**: 위 2번의 양 엔진 동일 신호. Bing에서 이미 4위로 잡히는 쿼리에 전용 페이지가 없었다.
- **중복 확인**: `how-to-calculate-late-fees-on-invoices.html`과 `late-payment-fee.html`에 "daily" 언급이 있으나 **전부 계산 방식(연이율÷365) 얘기이고, "하루 X% 청구가 합법인가"라는 법적 각도는 완전히 비어 있었음.** penalty/liquidated damages 법리는 Florida 주 페이지에 한 번 스쳐 지나갈 뿐.
- **경쟁 확인**: 웹검색 결과 liquidated damages 일반론은 많으나 전부 임대차·건설 맥락. **"인보이스 일일 연체료를 연이율로 환산해 주별 상한과 교차 검증"하는 조합은 없음.**
- **검증한 법리**: UCC §2-718(불합리하게 큰 액수는 penalty로 무효), Cal. Civ. Code §1671(b)(비소비자 계약은 유효 추정, 무효 주장하는 쪽이 입증책임 — Justia/FindLaw 조문 원문 확인), Ridgley v. Topa Thrift & Loan Ass'n(CA 대법원이 징벌적 조항 무효화), 연방 Prompt Payment Act(31 U.S.C. §3901 et seq.). **정부계약 부분은 요율을 단정하지 않고 "관할별 개별 확인" 수준으로만 서술** — Colorado 정부계약 쿼리(Bing 2위) 대응은 하되 미검증 수치는 쓰지 않음.
- **위젯**: Daily Late Fee Checker — 일율(% 또는 정액$) → 연율 환산 → 34개 주 상한 교차 → 4단계 판정(정상/공격적/상한초과/거의 확실히 무효). jsdom 7케이스 검증(기본/정상범위/AR·TX 상한초과/LA 상한내/정액$/금액0 엣지).
- **오디언스 확장 장치**: 제목·본문에서 freelancer로 한정하지 않고 vendor/contractor/supplier를 명시. "청구하는 쪽"과 "청구당하는 쪽" 양쪽 섹션을 둠.
- 연동: Ohio(양 엔진 business 쿼리 페이지), how-to-calculate-late-fees, late-payment-fee(810노출 최대 페이지), blog/index, sitemap 115개.

**5-2. 신규: `blog/client-discovery-call-questions.html`** (2,227단어)
- **근거**: Bing `freelance client interview rate negotiation questions scope payment terms` **2.5위**, 전용 페이지 없음.
- **중복 확인**: `freelance-client-onboarding-checklist`(1,015단어)는 **계약 체결 후** 킥오프 콜이고, `client-intake-form.html`은 폼 생성기, `freelance-rate-negotiation-guide`는 이미 프로젝트를 아는 상태의 가격 협상. **견적 전 자격심사 단계는 완전히 비어 있었음.**
- **경쟁 확인**: AIGA / Wethos / Pollen / Harlow / Matt Olpinski / Briefance 등 "질문 리스트" 콘텐츠가 조밀함. **일반 리스트로는 이길 수 없다고 판단** → 각도를 "각 답변이 계약 조항·숫자로 어떻게 연결되는가"로 전환. 특히 **"고객 사업자 등록 주(州)"** 질문(연체료 상한 + 소액소송 한도 결정)은 경쟁군 어디에도 없는 우리 자산 활용.
- 위젯: Client Qualification Scorer — 4문항 점수(0~12) → 보증금 %/지급 구조 + 주별 안전 이율·소액소송 한도. jsdom 6케이스 검증.
- 내부링크 8개 전부 실존 확인 후 삽입.

**5-3. 신규: `blog/retainer-client-not-paying.html`** (2,037단어)
- **근거**: Bing `freelance social media manager late payment follow-up tools` **5위**.
- **버티컬 복제를 의도적으로 피함**: "social media manager를 위한 연체 대응"은 기존 `how-to-handle-late-payments-as-a-freelancer`(937단어 + 이메일 템플릿 5종)와 법리·절차가 100% 동일한 얇은 doorway가 됐을 것. 대신 **리테이너의 구조적 차이**를 축으로 잡음 — ① 멈출 마일스톤이 없음 ② 노출이 매 사이클 전액 누적 ③ 고객 계정 접근권 보유. `how-to-get-freelance-retainer-clients`(2,236단어)는 리테이너 *획득*만 다루고 미납은 고객 선별 기준으로 한 줄 스칠 뿐임을 확인.
- **가장 중요한 안전 서술**: "내 노무를 중단하는 것"과 "타인 소유 계정·재산을 보류/잠그는 것"의 구분을 명시. 후자는 미수금 액수와 무관하게 본인이 방어해야 하는 분쟁으로 성격이 바뀜. 광고계정/도메인/애널리틱스/관리자권한/기지급 산출물은 고객 것. 반대로 **미지급 사이클의 미인도 산출물**은 IP 조항이 지급에 연동돼 있으면 보류 가능.
- 위젯: Retainer Exposure Calculator — **"한 사이클 더 일하면 소액소송 한도 밖으로 나간다"** 경계를 잡아주는 것이 핵심 판정. jsdom 6케이스 검증(CA 4사이클에서 정확히 경계 넘어감 확인).

**6. 사이트 전체 결함 발견/수정 — `.article-body a` 규칙 누락 총 13개 파일**
지난주 2개 파일에서 발견해 고쳤는데 **같은 결함이 9개 더 있었다**(본문 링크가 브라우저 기본 파란색+밑줄로 렌더). 포함된 페이지: `freelance-tax-guide-for-beginners`(413노출, GSC 3위 페이지), `late-fee-laws-freelancers-california`(6.46위, 클릭 1), `late-fee-laws-freelancers-texas`, `freelance-payment-terms-guide`(본문 링크 11개), `late-fee-laws-freelancers-illinois`/`new-york`(둘 다 클릭 발생 페이지) 등. 최종 잔여 0.
**스캔 자체에서 두 번 실수했다 — 이것도 기록해 둘 것.** 1차 스캔은 `<div class="article-body">…</div></div>` 정규식으로 본문을 잘라냈는데 이 패턴이 안 맞는 파일에서 본문을 빈 문자열로 반환해 **9개만 잡히고 4개를 놓쳤다.** 이를 고치려고 파일 전체를 대상으로 바꿨더니 이번엔 **푸터 링크가 걸려 48개로 오탐**했다. 최종적으로 `article-body` 시작 위치 ~ `<footer>` 직전까지를 본문으로 잘라 13개(9+4)를 정확히 확정. **본문 영역 판정은 "여는 태그 위치부터 footer 직전까지"로 자를 것.**
**교훈**: 이 사이트는 페이지마다 CSS가 인라인 중복이라 **한 파일에서 발견한 결함은 반드시 전수 스캔할 것.** 개별 수정으로 끝내면 2주 연속 같은 일이 반복된다.

---

### 2026-08-24 세션 — 외부 소스 발굴 + 사실오류 정정

**사용자 지시**: 키워드를 폭넓게 뽑고 경쟁강도 체크 후 강하면 롱테일로, 새 클러스터 추가, **GSC나 보유 자산 안에서만 보지 말고 구글·네이버·레딧 등 다양한 곳에서 "문서 수는 적은데 관심은 있는" 것을 찾을 것.**

**1. 탐색 과정 (기각한 후보를 남겨둠 — 같은 길을 다시 파지 않도록)**
- **국제 결제/환전 수수료** → 기각. Wise·Remitly·Payoneer가 자사 콘텐츠로 완전 장악. 제휴 미끼 영역이라 대기업 SEO 예산과 정면충돌.
- **1099-NEC $2,000 임계값 변경(OBBBA)** → 기각. 최신 이슈라 기대했으나 Avalara·Jackson Hewitt·1800Accountant 등 CPA/세무 소프트웨어사가 이미 포화. 우리가 이길 각이 없음.
- **판결 집행 절차(garnishment/levy/lien)** → 기각. Nolo·LegalZoom·LegalClarity·LegalAtoms·trysmallclaims가 주별로까지 커버 중.
- **채택**: 위 3번을 조사하다 Blind·HN 실제 게시물에서 병목 발화를 발견 — *"I could file a small claims but even if I win, the court is not responsible for collecting the money."* **절차를 몰라서가 아니라 "해봤자 무슨 소용이냐"에서 막혀 있음.** 경쟁사는 전부 *절차* 가이드라 이 질문에 답하지 않는다. → 각도를 **"소송할 가치가 있는가"라는 의사결정 산수**로 잡음.

**2. 신규: `blog/is-it-worth-suing-a-client-unpaid-invoice.html`** (2,163단어)
- **중복 확인**: 기존 `how-to-handle-late-payments`는 독촉 시퀀스(937단어)이고 소액소송은 마지막에 한 줄, `retainer-client-not-paying`은 리테이너 구조, 34개 주 페이지는 한도 숫자만 제시. **"얼마 들고 얼마 남는가"는 사이트 어디에도 없었음.**
- **핵심 차별화**: IL/NY/CA의 **변호사비 전가(fee-shifting)**가 중소 청구의 경제성을 뒤집는다는 점. 배액배상보다 이게 더 중요하다 — $3,000 분쟁은 원래 변호사를 못 붙이는데, 상대방이 내 변호사비를 물면 그 규모에서도 대리가 성립한다. 경쟁 콘텐츠 어디도 이 연결을 안 한다.
- 소멸시효(주별 4~6년, CA §337 / TX §16.004 / FL §95.11 / NY CPLR §213(2) / IL 735 ILCS 5/13-206) — **인용 가능한 주만** 표로 제시하고 나머지는 "확인 요망"으로 처리. 34개 주 전부를 억지로 채우지 않았음.
- 위젯: Should You Sue 계산기 — 금액·주·시급·투입시간·계약서 유무·고객 지급능력 → 배수 적용 청구액 / 소액소송 적합 / 내 시간비용 / 위험조정 회수액 / **순액**. jsdom 8케이스 검증(IL·KY 한도초과·TX 3만·순액마이너스·NY 2중표기·구두계약·금액0·MA 93A).
- **의도적으로 "쓰고 털어라"가 정답인 조건을 명시**했다(1,000달러 미만·상대 파산·서면 없음·한도초과+전가불가). 전부 소송을 부추기면 사용자를 손해보게 만든다.

**3. 사실오류 정정 — Illinois는 triple이 아니라 double damages (중요)**
- 신규 페이지를 쓰다 우리 위젯 데이터(`triple damages`)와 handover 기록(`double damages`)이 **서로 모순**인 것을 발견 → 1차 확인 결과 **double이 정답**. Jackson Lewis / SHRM / Levin Ginsburg / Gutwein Law / Baker Sterchi 5개 소스 일치: 미지급 청구는 **미지급액의 2배 + 변호사비·비용**. (서면계약 미제공은 별개로 "500달러 또는 계약금액 중 큰 쪽"의 법정손해배상 — 이 둘을 합쳐 "triple"로 오인한 것으로 추정.)
- **오류가 5개 파일에 퍼져 있었음**: `freelance-isnt-free-act-states-guide`(**9.81위, 사이트 최고순위 페이지** — 표·위젯데이터·meta·JSON-LD·FAQ 전부), `late-fee-laws-freelancers-illinois`(3곳), `blog/index`(2곳), `kill-fee-calculator`(1곳).
- Massachusetts 93A의 "double or treble"는 **실제로 정확**하므로 유지.
- **교훈(재발 방지)**: 위젯 데이터와 본문/handover가 어긋나면 그건 표기 문제가 아니라 **둘 중 하나가 틀렸다는 신호**다. 발견 즉시 1차 소스로 확인할 것. 이번엔 우연히 신규 페이지에 인용하려다 걸렸는데, 안 걸렸으면 최고순위 페이지가 계속 틀린 법률 정보를 내보내고 있었을 것.

**4. 재발 방지 스캔 2종 (지난 2주 결함) — 모두 통과**
링크색 `.article-body a` 잔여 0, 스크롤 힌트 위치 잔여 0. **단, 신규 페이지 작성 중 스크롤 힌트를 또 컨테이너 안에 넣었다가 DOM 검증에서 잡아 수정했다.** 새 페이지를 만들 때마다 반복되는 실수이므로, **표를 넣으면 반드시 `t8.js`류 DOM 검증을 돌릴 것.**

**5. 제휴 판단 (규칙대로 실행) → 구간 A 유지**
이번 세션은 신규 데이터 업로드가 없어 08-17 실측(MAU 67 / 상업 페이지 월 1조회 / 미국 비중 18%)이 최신이며, 셋 다 미달이므로 제휴 언급하지 않음.

---

### 2026-08-31 세션

**1. Bing이 5배 성장 — 이 채널이 유일하게 작동한다는 것이 확정**

| | 08-17 | 08-24 |
|---|---|---|
| Bing 노출 | 17 | **84** |
| Bing 클릭 | 1 | **9** |
| GSC 노출(3개월) | 4,097 | 4,670 |
| GSC 클릭(3개월) | 15 | 17 |

`common mistakes with freelance taxes` 4→**33노출 7클릭 1위 CTR 21%**. GSC는 여전히 노출 78.5%가 70위 밖이고 **10위 이내 쿼리가 0개**로 오히려 악화. **Bing:Google 클릭비가 9:0이다. 판단은 전적으로 Bing/GA로 할 것.**

**2. 08-17 신규 3개의 Bing 흡수 — 아직 안 됨 (솔직한 1차 검증 결과)**
Bing 페이지 리포트에 `is-a-daily-late-fee-legal` / `client-discovery-call-questions` / `retainer-client-not-paying` **셋 다 없음**. 근거가 된 쿼리들은 여전히 **기존 페이지**에 매핑돼 있다:
- `freelance social media manager late payment follow-up tools`(5위) → `how-to-handle-late-payments`(신규 retainer 페이지 아님)
- `freelance client interview rate negotiation questions...`(2.5위) → `freelance-rate-negotiation-guide`(신규 discovery 페이지 아님)
- `ohio vendor late fee law - painter charging 10% late fee per day`(4위) → `late-fee-laws-ohio`(신규 daily-fee 페이지 아님)

**즉 "Bing 쿼리 표면 확장" 전략은 2주차 시점에 확인도 반증도 안 됐다.** 색인 지연인지 기존 페이지가 계속 우선되는 것인지 불명. GA에서는 `is-a-daily-late-fee-legal`이 7조회/이탈률 0%로 살아있으므로 페이지 자체는 문제없음. **다음 데이터에서도 Bing 페이지 리포트에 안 나타나면 "신규 페이지가 기존 페이지를 대체하지 못한다"는 가설을 세우고, 신규 생성 대신 기존 페이지 보강 쪽으로 무게를 옮길 것.** (이번에 kill fee를 신규가 아닌 보강으로 처리한 것도 같은 이유.)

**3. GA4 (07-27~08-23)**: MAU **77**(전 67). direct 40 / **bing 21** / google 7 / **chatgpt.com/ai-assistant 1** / duckduckgo 1. AI 어시스턴트 유입이 처음으로 소스에 잡혔다. 미국 비중 12/56 = **약 21%**.

**4. 제휴 판단 (규칙대로) → 구간 A 유지.** MAU 77(<500) / 상업 페이지 `invoicing-software-automatic` 월 1조회(<50) / 미국 21%(<30%). 셋 다 미달, 언급하지 않음.

**5. 신규: `blog/freelance-service-tiers-scope.html`** (1,980단어)
- **근거**: Bing `scope of work basic standard premium website freelance` **4.67위**. 기존 `how-to-write-a-scope-of-work`(1,568단어) / `scope-of-work.html` / `how-to-price-a-freelance-project` **세 파일 모두 tier·package 언급 0건** — 완전한 공백.
- **경쟁회피 판단**: 티어드 가격은 Ignition·Wayfront·FutureFirm·FreshBooks·Fiverr 가이드로 **포화**. 정면으로 가면 진다. 그런데 **쿼리의 핵심어는 pricing이 아니라 scope of work**였다 — 가격이 아니라 티어 간 *범위 경계*를 묻고 있음. 경쟁군은 전부 가격 심리학(앵커링·골디락스·중간티어)이고 "Standard 고객이 Premium 작업을 요구할 때 어디가 경계냐"는 아무도 안 쓴다. 우리 SOW·개정캡·변경명령 자산 위에 바로 얹힘.
- **위젯 설계에서 실제 결함을 잡았다(기록 가치 있음)**: 처음엔 Premium 시간을 표준시간×1.7 고정배수로 계산했는데, 그러면 실효시급이 **항상** 상승해서 "역전 함정" 판정이 **구조상 절대 발동 못 하는 죽은 코드**였다. 페이지의 핵심 주장을 검증하는 기능이 작동하지 않는 상태. → Premium 시간을 **사용자 입력**으로 바꿔 실제로 역전이 잡히게 수정. **위젯에 판정 분기를 넣었으면 그 분기가 실제로 도달 가능한지 반드시 테스트할 것.**

**6. 보강: `blog/freelance-kill-fee-clause.html`**
Bing에서 kill fee 관련 쿼리 4개(`kill fee for written material not used` 7.5위, `what is a kill fee for social media content` 7위, `kill fee for freelance contracts` 6위, `how to kill wires freelancers cut deposit` 5위)가 잡히는데 **5~7.5위로 사이트 내 최약 구간**(다른 Bing 쿼리는 1~3위). 원인 확인 결과 페이지에 journalism/written material 언급 1회, social media **0회** — 하위질문 미커버였다. FAQ 3→6개(스키마·화면 동기화): 출판 킬피 원형(권리 반환, 비게재 트리거), 소셜 배치 단위 과금, 착수 전 취소 미발생.
**신규 페이지를 만들지 않고 보강을 택한 이유**: kill fee 자산이 이미 2개(블로그 1,292단어 + 툴 1,015단어)라 3번째는 자기잠식 위험. 2번 항목의 "신규가 기존을 대체 못 할 수 있다"는 관찰과도 일관.

---

### 2026-08-31 세션 (2) — 사전 등록 규칙 발동, 보강으로 전환

**1. 판단 규칙이 실제로 작동했다 (이 방식을 계속 쓸 것)**
지난주 handover에 **미리** 써둔 기준: *"신규 3개 중 하나라도 Bing 페이지 리포트에 등장하면 기존 전략 유지, 0개면 보강 우선."*
결과: **3주 연속 0개.** Bing 페이지 리포트 20개 항목 중 신규 6개(`is-a-daily-late-fee-legal`, `client-discovery-call-questions`, `retainer-client-not-paying`, `is-it-worth-suing`, `freelance-service-tiers-scope`, `quarterly-tax-deadlines`) 전부 없음. 근거 쿼리는 여전히 기존 페이지에 매핑:
- `scope of work basic standard premium website freelance`(4.67위) → `how-to-write-a-scope-of-work` (신규 tiers 페이지 아님)
- `ohio vendor... 10% late fee per day`(4위) → `late-fee-laws-ohio` (3주째)
- `freelance social media manager late payment...`(5위) → `how-to-handle-late-payments` (3주째)

**반대 증거도 나왔다**: 지난주 kill fee **보강**은 효과가 있었다. 페이지 순위 **6.0 → 5.57**, 노출 6→7, 그리고 새 쿼리 `what is the typical percentage for a kill fee?`가 **3위**로 유입. 즉 **같은 노력이면 보강이 신규보다 회수가 빠르다**는 증거가 처음 나왔다. → 이번 주는 신규 0건, 보강만 수행.

**주의**: 이건 "신규를 영원히 하지 말라"가 아니다. GSC에서는 신규 페이지가 정상 색인되고 **순위도 좋다**(`is-it-worth-suing` 5.5위, `retainer-client-not-paying` 6.8위, `quarterly-tax` 6.0위, `is-a-daily-late-fee-legal` 10.0위). 문제는 그 쿼리들의 Google 검색량이 거의 0이라는 것. **신규는 자산으로 남되, 주간 우선순위는 보강에 둔다.**

**2. 데이터**
- **Bing 노출 84 → 130, 클릭 9 → 10.** 3주 연속 성장. `common mistakes with freelance taxes` 33→48노출 8클릭 1위 유지.
- **GSC는 여전히 정체**: 3개월 노출 5,440 / 클릭 17. **10위 이내 쿼리 0개**(2주 연속). 클릭 17개 중 **11개가 34개 주 시리즈**(NY 3, OH/MI/WI/CA/NJ/TX/PA/IL 각 1). **주 시리즈가 Google 유일한 클릭 엔진임이 확인됨.**
- **GA4 (08-03~08-30)**: MAU **69**(전 77, 감소). direct 37 / bing 15 / google 3 / **chatgpt.com/ai-assistant 1**(2주 연속) / kittylaunch.com 신규 레퍼럴 4.
- **제휴 → 구간 A 유지**: MAU 69(<500) / 상업 페이지 `invoicing-software-automatic` 월 1조회(<50) / 미국 비중 미달. 언급 안 함.

**3. 보강 1 (핵심): `hourly-rate.html`** — Bing 최대 미충족 클러스터
- **근거**: Bing에서 시급 관련 쿼리가 **8개**로 최다, 페이지는 2.4위 2클릭(사이트 2위 클릭원). 그런데 쿼리 형태가 전부 **"현재 급여 → 프리랜서 시급 환산"**이었다: `calculate houlr rate to go self employed`, `how much to charge as self employed for a rate of $50 normally`, `self employed hourly rate calculation worksheet`, `to be ok what rate should you charge be self employed`, `self employed contractor hourly rate for 45 worked` 등.
- **공백 확인**: `hourly-rate.html`(1,748단어)과 `blog/how-to-set-your-freelance-hourly-rate.html`(1,146단어) **둘 다 "목표 소득 → 시급"** 구조이고 `salary`·`W-2`·`PTO` 언급 **0회**. 출발점이 다르다.
- **경쟁회피**: Plutio·Rize·WorkCalcs·Valuefy·salarytohour 등 계산기 사이트가 "salary to hourly"를 포화 점유. 전부 **배수만 제시**(1.3x/1.5x/2x/25~50%)하고 그 배수가 **어디서 나오는지, 언제 틀리는지**는 없다. → 4개 항목 스택으로 분해하고 **각 항목이 빠지는 조건**(배우자 보험이면 최대 항목 소멸, 매치 없던 직장이면 대체할 것 없음)을 명시. 그리고 utilization이 혼자서 나머지 전부보다 크다는 점(0.65로 나누면 +54%)을 수치로 제시.
- **경쟁군 전원이 놓친 지점**: SE세는 순 자영소득의 **92.35%**에 부과되고(IRC §1402(a)(12)) 그 **절반이 AGI 산정 시 공제**된다(§164(f)). 따라서 청구율에 7.65%를 단순 가산하면 과대계상이다. 사회보장 부분은 연간 임금기준액에서 멈추고 메디케어는 계속됨도 명시. **연도별 임금기준액 수치는 검증하지 않았으므로 일부러 숫자를 쓰지 않았다** — 다음에 쓰려면 SSA 1차 확인 필요.
- FAQ 8→11개(스키마·화면 동기화).

**4. 보강 2·3**
- `blog/how-to-set-your-freelance-hourly-rate.html`: 급여 환산 문단 추가 + hourly-rate로 링크, dateModified 04-28→08-31(4개월 방치 페이지였음).
- `blog/late-fee-laws-freelancers-florida.html`: Bing Florida 쿼리 4개 중 2개가 government/business 각도(`state of florida business laws charge government late fees...`, `how much can you chsrgr in florida for late payment from a business`)인데 페이지에 government/prompt payment 언급 **0회**. 정부기관은 prompt payment 법령이 우선 적용된다는 섹션 + 일일 연체료는 별개 문제라는 안내 추가(요율은 미검증이므로 단정하지 않고 "해당 법령 확인" 수준으로만 서술).

**5. 회귀 스캔**: 링크색 결함 **2건 검출·수정**(이번에 링크를 넣은 두 페이지 — 3주 연속 같은 패턴으로 걸리고 있다. **본문 링크를 추가하면 그 파일에 `.article-body a` 규칙이 있는지 먼저 확인할 것**). 스크롤 힌트 0건, 신규 표 overflow 컨테이너 OK.

---

### 2026-09-07 세션 — 지난주 결론을 뒤집음

**1. 가장 중요한 것: 1주 데이터로 전략을 바꾼 것이 성급했다**

지난주 나는 "신규가 3주 연속 Bing 리포트에 0개, 보강은 1주 만에 순위 개선 → 보강 우선"이라고 결론냈다. **이번 주에 정반대 결과가 나왔다.**

| | 지난주 결론의 근거 | 이번 주 실제 |
|---|---|---|
| 신규 Bing 진입 | 3주 연속 0개 | **2개 진입** — `client-discovery-call-questions` **2위**, `is-a-daily-late-fee-legal` 7위 |
| 신규 GSC 클릭 | 0 | **`retainer-client-not-paying` 첫 클릭** (12노출 7.0위 1클릭) |
| 보강 효과 | kill fee 6.0→5.57 개선 | **전부 악화**: hourly-rate 2.4→**2.83**, florida 3.0→**3.4**, kill fee 5.57→**5.78** |

**결론: 신규 페이지는 3~4주 지연 후 흡수된다.** 08-17 제작분이 09-07에 진입했으니 정확히 3주다. 지난주 kill fee 보강의 개선(6.0→5.57)은 노이즈였고 1주 뒤 되돌아갔다.

**교훈(다음 세션이 반드시 지킬 것)**: **1주 데이터로 전략을 뒤집지 말 것.** 사전 규칙을 정해두는 것 자체는 좋았지만(그래야 자기합리화를 막는다), **관측 기간을 최소 3주로 잡았어야 했다.** 신규 페이지의 성패는 제작 후 **4주 시점**에 판정할 것. 그 전 데이터는 색인 지연과 구분이 안 된다.

**2. 데이터**
- **Bing 노출 130 → 179, 클릭 10 → 12.** 4주 연속 성장. `common mistakes with freelance taxes` 48→65노출 10클릭 1위.
- **GSC 클릭 17 → 20.** 3개월 노출 6,133. 여전히 노출 76%가 70위 밖. 클릭 20개 중 **13개가 34개 주 시리즈**(NY 5, OH/MI/WI/TX/CA/PA/NJ/IL 각 1). 주 시리즈 우위 지속.
- **GA4 (08-10~09-06)**: MAU 69 → **75** (회복). direct 43 / bing 13 / **google 7**(3→7 증가) / chatgpt.com/ai-assistant 1 / duckduckgo 1 / **cn.bing.com 1**(신규) / twelve.tools 디렉터리 1.
- **제휴 → 구간 A 유지**: MAU 75(<500) / 상업 페이지 월 1조회 미만(<50) / 미국 비중 미달(도시 상위가 Busan·Singapore·Tianjin). 언급 안 함.

**3. 신규: `blog/milestone-payment-schedule-long-projects.html`** (1,754단어)
- **근거**: Bing 마일스톤 쿼리가 **6개로 최다 미충족**. `if i have a project that starts at 9/8 for 149k split across 17 weeks what is the monthly breakdwon`(3위), `shop fabricated skid package payment milestone percentage`(4.33위), `payment milestone calculation example`(5위), `consulting project milestone payment schedule percentage deliverables`(7위), `3d visualization freelance payment terms milestone 2 months project`(3위), `yes, please include automated formulas for payment milestones`(2위).
- **중복 확인**: 마일스톤 전용 블로그 **없었음**. `milestone-calculator.html`은 953단어 도구 페이지, `freelance-payment-terms-guide`에 25-30% 3분할 H2 하나뿐. 두 파일 모두 **exposure·duration 언급 0회**.
- **경쟁회피**: Skydo·fynk·Freelancers Union·selfemployed.com·delivvo·Toggle·Workstamped·MaxPerformance100·Landolio·Billerbear가 "30/30/40 개념 + 계약 문구"로 **포화**. 그런데 **실제 쿼리는 개념이 아니라 산수**를 묻는다(149k를 17주에, 계산 예시, 자동 수식, 산업용 fabrication까지). → **프로젝트 길이에서 마일스톤 개수를 도출**하고 **최대 노출(delivered-but-unpaid의 최댓값)**을 계산하는 축으로 우회. 경쟁군 어디도 이 수치를 계산하지 않는다. 우리 house style(경쟁사는 rule of thumb, 우리는 그게 언제 깨지는지 산수로)과 일치.
- 위젯: 총액·기간·보증금·회차 → 주차별 일정표 자동 생성 + 최대 노출 + **표준 30/30/40 대비 얼마나 안전/위험한지** 비교.
- 비프리랜서 맥락(retainage, 자재비 선투입)도 짧게 다뤄 fabrication/consulting 쿼리 수용.

**4. 지난주 기록한 "죽은 분기" 원칙이 실제로 작동했다**
verdict 5개 분기를 각각 발동시키는 테스트를 돌린 결과 **`over-engineered` 분기가 도달 불가**였다(조건 `interval < 2`인데 선택지 조합상 최소 2.1). 임계값 2.5로 수정 후 5개 분기 전부 도달 확인. **이 테스트 방식을 계속 쓸 것** — 지난주에 원칙만 적어두지 않았으면 또 죽은 코드를 배포했을 것이다.

**5. 스크롤 힌트를 4주 연속 컨테이너 안에 넣었다.** 매번 DOM 검증에서 잡히긴 하지만, 새 페이지를 쓸 때마다 반복된다. **표를 넣을 때 힌트를 `<div class="table-scroll">` 앞에 쓰는 것을 손에 익힐 것.**

---

### 2026-09-14 세션

**1. 지난주 가설 확인: 보강도 3~4주 지연이 있다**

| 페이지 | 08-31 | 09-07 | 09-14 |
|---|---|---|---|
| hourly-rate | 2.4위 | 2.83위 (악화) | **2.59위 / 노출 12→17** |
| florida | 3.0위 | 3.4위 (악화) | **3.33위 / 노출 5→6** |
| kill fee | 5.57위 | 5.78위 (악화) | **5.46위** |

**3건 전부 회복했다.** 09-07의 악화는 노출 증가에 따른 자연 희석이었고, 지난주에 세운 그 가설이 맞았다. **보강도 신규와 같이 3~4주 관측이 필요하다.** `freelance-tax-guide-for-beginners`는 36→48노출로 크게 늘었다.
- 신규 `milestone-payment-schedule-long-projects`는 제작 1주라 3~4주 룰대로 **판정 보류**. 09-28~10-05 데이터에서 볼 것.
- 신규 중 Bing 유지: `client-discovery-call-questions` 2위, `is-a-daily-late-fee-legal` 7위. GSC에서 `retainer-client-not-paying` 15노출 7.1위 1클릭 유지.

**2. 사실오류 정정 — 1099-NEC 임계값이 $600으로 낡아 있었다 (중요)**
OBBBA(Public Law 119-21 §70433)로 **2026-01-01 지급분부터 $600 → $2,000**, 그리고 **클라이언트별** 판정이다. 우리 페이지 3곳이 아직 $600이라고 서술했다:
- `blog/common-freelance-tax-mistakes.html` — **Bing 1위, 11클릭, 사이트 최대 클릭원 페이지**
- `blog/freelance-tax-guide-for-beginners.html` — FAQ 스키마 + 화면 2곳
OnPay / TurboTax / Monaco CPA / Tax47 / Ourtaxpartner 등 다수 출처 교차검증 후 정정. **핵심 구분을 본문에 명시했다: $2,000은 "지급자가 서식을 보낼 의무", $400은 "내가 SE세를 낼 의무"다.** 임계값이 올라가 서식 없이 들어오는 소득이 늘어나므로 "1099 안 받았으니 세금 없다"는 오해 위험이 커진다 — 이게 2026년 가장 오해되는 변경이라 콘텐츠 가치도 높다.
**교훈**: 이번에도 보강 작업 중 우연히 걸렸다. Illinois triple/double(08-24)에 이어 두 번째 사실오류다. **세법·법령 수치는 연도가 바뀌거나 법 개정이 있으면 낡는다. 세금 페이지를 건드릴 때는 임계값·요율·한도를 그 자리에서 재검증할 것.**

**3. 보강 1: `blog/freelance-tax-guide-for-beginners.html`**
- **근거**: Bing **48노출 7.0위 0클릭** — 미실현 가치 최대 지점. tax 클러스터가 Bing 클릭 13개 중 **11개**를 만드는 유일한 엔진인데 이 페이지만 순위가 낮아 클릭이 0이다. (Google에서는 514노출 75위로 헤드키워드 정체 구간.)
- **title 불일치 발견**: H1은 "Freelance Tax Preparation Guide **for Beginners**", slug도 `freelance-tax-guide-for-beginners`인데 **`<title>`에만 "for Beginners"가 없었다.** Bing 최상위 쿼리가 `freelance taxes for beginners`(29노출 7.14위)와 `freelance taxes explained simply`(15노출 7.73위)이므로 직접 대응하도록 title을 "Freelance Taxes for Beginners, Explained Simply: ..."로 변경. **양 엔진 클릭이 0이라 변경 리스크가 없었다** — 클릭이 나는 페이지의 title은 계속 건드리지 말 것.
- "explained simply" 의도 대응으로 **평문 요약 박스**(5문장) 신설, FAQ 6→8.

**4. 보강 2: `blog/freelance-kill-fee-clause.html`** — Bing kill fee 쿼리가 **9개로 확대**(이전 4개). 신규 하위질문 4개가 미커버였음: `kill fee benchmarks 25 50 75 100 creator contract industry standard`(4.5위), `contract kill fee 50% remaining contract value interpretation`(7위), `are kill fees enforceable without a milestone definition`(4위), `freelance event services cancellation fee kill fee contract percentage cancellation notice`(6위). FAQ 6→10. 특히 **"잔여 계약금액의 50%"는 총액의 50%와 전혀 다른 불리한 조건**(80% 진행 시점에 1,000달러 vs 8,000달러 인도)이라는 해석 함정을 명시 — 경쟁 콘텐츠에 없는 지점.

**5. 신규를 만들지 않은 판단** — `freelance designer revision pricing models...`(4위) 등 개정 가격 쿼리가 보였으나, `how-to-write-a-scope-of-work`에 이미 개정 횟수 기준과 "$X per round or $X/hour" 요율 안내가 있고 `freelance-service-tiers-scope`에도 티어별 개정 캡이 있다. 쿼리는 1노출뿐이고 자기잠식 위험이 크므로 **의도적으로 만들지 않았다.**

**6. 데이터**
- **Bing 노출 179 → 249, 클릭 12 → 13.** 5주 연속 성장. `common mistakes with freelance taxes` 65→**79노출 11클릭 1위**.
- **GSC 클릭 20 → 25.** 3개월 노출 6,398. 클릭 25개 중 **15개가 34개 주 시리즈**. `late-fee-laws-freelancers-arizona`·`delaware`가 신규로 클릭 발생.
- **GA4 (08-17~09-13)**: MAU 75 → **78**. **google organic 12 / bing 9 — Google이 처음으로 Bing을 추월했다**(direct 46). 지난주 7/13에서 역전.
- **제휴 → 구간 A 유지**: MAU 78(<500) / 상업 페이지 조회 0(<50) / 미국 비중 미달. 언급 안 함.

---

### 2026-09-22 세션 — 주 시리즈 확장 재개

**1. 판단: 열어둔 "잔여 16개 주 확장 재검토" 근거가 충족됐다**
- GSC 클릭 26개 중 **18개(69%)가 주 시리즈** — 60%(09-14) → 69%로 계속 상승. Georgia가 첫 클릭.
- **이번 주 주 페이지 3개(CA·MO·OR)가 Bing에서도 첫 클릭** — 이전까지 Bing 클릭은 전부 tax·hourly였다.
- GA에서 **Google organic이 2주 연속 Bing 추월**(14 vs 7).
→ 주 시리즈는 **두 엔진 모두에서 클릭이 나는 유일한 클러스터**다. 누락 16개 중 인구 최대 2개(**Connecticut 3.68M, Utah 3.5M**)를 선정. 나머지 14개는 전부 2M 이하(Kansas 2.95M, Mississippi 2.94M, Idaho 2.0M ...).

**2. 신규: `late-fee-laws-freelancers-connecticut.html`**
- **§37-4 12% 고리대금 상한은 "대출"용이다.** Justia 판례 주석: 신용판매엔 부적용(3 Conn. App. 306), **대출이 아닌 서비스 구매 채무엔 부적용**(53 Conn. App. 455). 프리랜서 서비스 인보이스엔 헤드라인보다 훨씬 약한 제약. 단 명문 예외가 아니라 판례 기반이라 **보수적으로 1%/월(12%/년) 권고**, 미니 계산기 기본값도 1%.
- **차별화 포인트 §37-3a**: 연체료 조항이 **없어도** 법원이 "지급기일 후 금전 지체에 대한 손해"로 **연 10%까지** 인정 가능, **대출 외 채무**(=인보이스)에 적용. 재량이지만 DiLieto v. County Obstetrics 판결로 "본안 승소만으로 부당 지체 성립" — 문턱 낮음. §37-1은 합의 없을 때 8%.
- 소액소송 **$5,000**(§51-15(d), 주택개량·신축만 $15,000), 수수료 $95, 법원이 우편 송달. 소멸시효 6년(§52-576).
- 비교표에 MA의 **c.231 §6C(계약 채무 12%, 조항 유무 무관)**를 CT §37-3a와 대비 — 같은 방향의 제도라 좋은 비교점.

**3. 신규: `late-fee-laws-freelancers-utah.html`**
- **§15-1-1: 2019 개정으로 "서비스 계약"과 "서면·구두·묵시적 계약"을 명문으로 포함.** 당사자 합의 시 **어떤 이율이든** 가능. 미합의 시 **연 10%**. 대출 중심 고리대금법에서 유추해야 하는 대부분의 주와 달리 Utah는 문제 자체를 없앴다.
- **"연 10%이지 월 10%가 아니다"** — 계약에 이율이 없는데 lien에 "월 10%"(=연 120%)를 청구한 실제 분쟁 사례로 짚음. 일일 연체료 페이지와 연결.
- **소액소송 $20,000** — **1차 법령 §78A-8-102(2022-05-04 시행)** 기준: 2025-01-01~2029-12-31 $20,000, **2030-01-01부터 $25,000** 단계 인상. 소멸시효 서면 6년(§78B-2-309), 구두 4년(§78B-2-307). 판결 후 이자 = 연방 판결후이율 + 2%(§15-1-4).

**4. 오류를 사전에 잡은 것 2건 (기록 가치 있음)**
- **Utah 소액소송**: Taylorsville 시 법원 공식 페이지가 **$15,000**이라고 했다 — 2024년까지의 낡은 수치. 1차 법령을 확인해서 $20,000으로 잡았다. **정부 사이트라도 2차 출처다. 법령 원문(le.utah.gov 등)을 확인할 것.** 페이지 본문에도 "오래된 출처는 $15,000으로 표시됨"을 명시해 독자 혼란을 선제 차단.
- **비교표 NY "9%/year statutory"**: 작성 중 넣었다가 **이번 세션 미검증이고 우리 NY 페이지에도 없는 수치**임을 확인하고 "Contract-dependent"(허브 표의 검증값)로 교체. 소멸시효 열도 인접주 다수가 이번 세션 미검증이라 **아예 제외**했다. **비교표는 과거 세션 검증값만 재사용할 것.**

**5. 일관성 갱신 — 36개 주로 전환**
- 위젯 5개(`how-to-negotiate`, `is-a-daily-late-fee-legal`, `client-discovery-call-questions`, `retainer-client-not-paying`, `is-it-worth-suing`)에 CT·UT 추가. 전부 옵션 36개 확인.
- **UT 표시값에 금액이 2개**(`$20,000 (to $25,000 in 2030)`) — **08-11 NY/IN 파싱 버그와 동일 유형.** 경계값 9케이스로 검증: UT $19,000 "적합" / **$22,000 "초과"** / CT $4,500 "적합" / $6,000 "초과" — 두 번째 금액을 잘못 읽지 않음. `how-to-negotiate`는 08-11에 고친 첫 금액 추출 정규식 덕에 안전, 나머지 3개는 숫자 필드 `sc`로 비교해 표시 문자열과 무관.
- "34 states" 텍스트 **11곳 → 36**, 허브 `late-payment-fee.html` 비교표 행 + 주 카드 2개(주 링크 36개).
- **다음에 주를 추가할 때 체크리스트**: ① 신규 주 페이지 ② 위젯 5개 데이터 ③ "N states" 텍스트 전수 치환 ④ 허브 표 행 + 카드 ⑤ blog/index ⑥ sitemap ⑦ 경계값 테스트. 하나라도 빠지면 위젯에서 "36개 주 커버"라고 하면서 선택지엔 없는 불일치가 생긴다.

**6. 보강: `email-templates/sending-scope-of-work.html`** — 이번 주 최대 신규 신호
- Bing **2 → 20노출 2.15위, 0클릭.** 쿼리가 전부 B2B·산업용: `professional email template scope of work oem vendor`(2.75위), `...clarification supply chain executive`(1위), `how to email attached is the scope of work for egg grading... we don't have scope of work yet`(1위). 페이지에 vendor·supplier·clarification 언급 **0회**, 619단어.
- **08-17 이후 3번째 "비프리랜서 독자" 독립 신호**(08-17 vendor/painter, 이번 OEM/공급망/양계 설비). 이 사이트 독자의 상당수는 프리랜서가 아니라 **B2B 거래 실무자**일 가능성이 점점 높다.
- 템플릿 3종 추가: 공급사 견적 요청 / 범위 명확화 요청 / SOW가 아직 없을 때. FAQ 4→6 + **FAQPage 스키마 신설**(원래 없었음).
- **함정 발견**: 기존 `copyTemplate()`이 `querySelector('.copy-btn')`·`getElementById('templateContent')`로 **첫 템플릿에 하드코딩**돼 있었다. 템플릿을 추가하면 **어느 Copy 버튼을 눌러도 1번만 복사**된다. 범용 `copyTpl(btn)`(가장 가까운 `.template-box` 기준) 신설 + 기존 함수 선택자를 `#templateBox .copy-btn`으로 고정. jsdom 검증: 4개 버튼 각자 자기 템플릿 복사, 제목 4/4 고유. **다른 이메일 템플릿 페이지에 템플릿을 추가할 때도 같은 함정이 있을 것이다.**

**7. 추적 결과**
- `freelance-tax-guide-for-beginners` title 변경(09-14): Bing 48노출 7.0위 → **63노출 6.79위**, 여전히 0클릭. 미세 개선이나 **1주차라 판정 보류**(10-05 전후 판정).
- `milestone-payment-schedule-long-projects`(09-07): 아직 양 엔진 미등장. 2주차, 판정 보류.
- `client-discovery-call-questions`: Bing 1→**3노출 2.67위**로 성장. `invoicing-software-automatic-late-fees`가 Bing 첫 등장(1노출 1위).

**8. 데이터**: Bing 노출 249→**349**(+40%), 클릭 13→**18**(6주 연속 성장). GSC 클릭 25→26. GA MAU 78→74, **google 14 / bing 7**.
**제휴 → 구간 A 유지**: MAU 74(<500) / 상업 페이지 월 조회 1 미만 / 미국 비중 미달. 언급 안 함.

---

## 기술 주의사항

### nav.js
- 반드시 `<body>` 바로 다음에 삽입. 새 툴 추가 시 배열도 업데이트 필요 (현재 계획 없음).

### blog/index.html
- `posts` 배열 수동 관리 (최신 글이 배열 맨 앞). desc의 아포스트로피(`'`)는 반드시 큰따옴표(`"`)로 감싸기.

### jsPDF
- ASCII 문자만 지원. PDF 내 Subtotal/Tax/Total 정렬은 `totalsX`/`totalsRight`가 좌우 대칭 패딩(4mm)을 갖도록 맞춰져 있음 — 건드릴 때 대칭 깨지지 않게 주의.

### `.cta-btn` 텍스트 안 보임 (CSS 명시도 충돌, 2026-07-14 발견)
- 일부 blog 페이지에 `.article-body a { color: var(--accent) }` 같은 래퍼-레벨 링크 색상 규칙이 있는데, 이게 `.cta-btn { color: #fff }`(class 단독, 명시도 0,1,0)보다 명시도가 높아서(class+tag, 0,1,1) 파란 배경 버튼 위에 글자도 파란색으로 깔려 안 보이는 버그 발생. `late-fee-laws-freelancers-ohio.html`, `blog/freelance-rate-negotiation-guide.html` 2건에서 실제 발견 및 수정 완료(`.article-body a.cta-btn { color: #fff }` 오버라이드 추가).
- 앞으로 새 페이지 작성/기존 페이지 CSS 수정 시: `.article-body`/`.article-wrap`/`.content` 등 콘텐츠 전체를 감싸는 래퍼 클래스에 `a { color: ... }` 규칙을 넣을 땐 반드시 `.cta-btn`도 같이 오버라이드했는지 확인할 것. `toc`/`related-links`/`related-section`/`footer-links` 같은 클래스는 보통 cta-box와 형제(sibling) 관계라 영향 없음(2026-07-14에 실제 확인) — 진짜 위험한 건 cta-box를 실제로 감싸는 상위 래퍼 클래스에 링크 색상 규칙이 있는 경우.

### flex + min-width 버그
- `body`가 `display:flex`인 페이지에 폭 고정된 자식 요소를 넣을 땐 조상 flex item에 `width:100%; min-width:0;` 확인할 것. (`late-payment-fee.html`, `blog/*` 등 대부분의 신규 페이지는 `body`가 flex가 아니라서 해당 없음 — 작업 전에 먼저 `body { display:flex }` 여부부터 확인.)

### 반응형 테이블 (`.table-scroll`)
- 테이블이 있는 페이지는 반드시 `.table-scroll-hint` 클래스(모바일 전용, `@media (max-width:700px)`에서만 `display:flex`)를 테이블 바로 위에 넣을 것. 새로 테이블을 추가하는 경우 이 패턴을 그대로 재사용.
- 2026-07-20 기준 테이블이 있는 파일 18개: `late-payment-fee.html`, `blog/freelance-invoice-vs-receipt.html`, `blog/freelance-tax-guide-for-beginners.html`, `blog/how-to-write-a-freelance-expense-report.html`, `blog/how-to-write-a-scope-of-work-for-freelance-projects.html`, `blog/late-fee-laws-freelancers-ohio.html`, `invoice-tracker.html`, `time-tracker.html`, `blog/late-fee-laws-freelancers-tennessee.html`, `blog/late-fee-laws-freelancers-missouri.html`, `blog/late-fee-laws-freelancers-maryland.html`, `blog/late-fee-laws-freelancers-oregon.html`, `blog/late-fee-laws-freelancers-nevada.html`, `blog/late-fee-laws-freelancers-kentucky.html`, `blog/late-fee-laws-freelancers-south-carolina.html`, `blog/late-fee-laws-freelancers-alabama.html`, `blog/late-fee-laws-freelancers-louisiana.html`, `blog/late-fee-laws-freelancers-oklahoma.html`. **신규 5개는 처음부터 `.table-scroll`/`.table-scroll-hint`/`min-width:420px` 패턴을 적용해서 작성함 — 07-18에 겪었던 사후수정 실수를 반복하지 않음.**

### sitemap.xml
- **중복 URL이 생기기 쉬움** (2026-07-12에 3건 발견/수정). 새 URL 추가 시 반드시 `grep -oP '(?<=<loc>)[^<]+' sitemap.xml | sort | uniq -d`로 중복 없는지 확인 후 push.

### 파일 검증 습관 (필수, 매번)
- HTML 수정 후 `python3`의 `html.parser.HTMLParser`로 파싱 검증
- JSON-LD 스키마는 `json.loads()`로 유효성 검증
- **FAQPage 스키마를 넣을 땐 반드시 화면에도 보이는 아코디언(`<details>`)을 같은 개수로 넣을 것 — 스키마 항목 수와 화면 `<details>` 개수가 일치하는지 항상 확인.** (2026-07-24, `kill-fee-calculator.html`을 처음 만들 때 FAQPage 스키마만 넣고 화면 아코디언을 깜빡한 적 있음 — 신규 툴 페이지를 만들 때 특히 주의. blog 페이지들은 지금까지 계속 잘 지켜왔음.)
- JS 있는 파일은 `node --check`로 문법 검증
- 계산기 위젯은 가능하면 jsdom으로 실제 실행 검증. **단, `window.addEventListener('DOMContentLoaded', ...)` 패턴을 쓰는 페이지(대부분의 독립 툴)는 jsdom에서 이벤트가 비동기로 발생하므로, `new JSDOM()` 직후 곧바로 동기적으로 결과를 읽으면 초기 플레이스홀더 값만 보고 오탐(false negative)할 수 있음 — 반드시 `setTimeout`이나 `await`로 잠깐 기다린 뒤에 결과를 읽을 것.** (2026-07-24, `kill-fee-calculator.html` 검증 중 실제로 겪음 — 즉시 읽었더니 전부 $0으로 나와서 버그인 줄 알았으나 비동기 대기 후 재확인하니 정상이었음.)
- `sitemap.xml`은 `xml.etree.ElementTree.parse()`로 유효성 검증 + 위 중복 체크
- **위젯에 판정 분기(verdict/경고)를 넣었으면 그 분기가 실제로 도달 가능한지 테스트할 것.** 2026-08-31에 티어 위젯의 "실효시급 역전" 경고가 입력값 구조상 절대 발동할 수 없는 죽은 코드였다(Premium 시간을 고정배수로 계산해서 시급이 항상 상승). 페이지의 핵심 주장을 검증하는 기능이 작동하지 않는 상태였고, jsdom으로 전 분기를 강제로 밟아보고서야 발견했다. **모든 verdict 분기를 각각 한 번씩 발동시키는 테스트 케이스를 만들 것.**
- **위젯 데이터와 본문/handover 기록이 어긋나면 표기 문제가 아니라 둘 중 하나가 틀렸다는 신호다. 즉시 1차 소스로 확인할 것.** 2026-08-24에 Illinois 배상액이 위젯에는 `triple`, handover에는 `double`로 적혀 있었고 확인 결과 **double이 정답**이었다. 오류가 5개 파일에 퍼져 있었고 그중 하나가 사이트 최고순위 페이지(9.81위)였다. 신규 페이지에 인용하려다 우연히 걸렸을 뿐, 안 걸렸으면 계속 틀린 법률 정보를 내보내고 있었을 것이다. **법률 수치를 재사용할 때는 재사용 시점에 한 번 더 검증한다.**
- **표 가로스크롤 힌트(`.table-scroll-hint`)는 반드시 `.table-scroll` 컨테이너 *바깥*, 바로 앞 형제로 둘 것.** 컨테이너 *안*에 넣으면 표를 옆으로 밀 때 힌트도 같이 밀려나가 "Scroll sideways to see all columns" 문구가 화면 밖으로 사라진다(2026-08-17에 사용자가 스크린샷으로 지적). 기존 주(州) 페이지들은 원래 바깥에 있었는데, 08-11·08-17에 새로 만든 5개 파일에서 안쪽에 넣어 재현됨. 올바른 형태:
  ```html
  <p class="table-scroll-hint"><span aria-hidden="true">↔</span> Scroll sideways to see all columns</p>
  <div class="table-scroll"><table class="compare-table">…</table></div>
  ```
  검증은 정규식보다 DOM으로: `h.closest('.table-scroll')`가 null이어야 하고, 힌트의 `nextElementSibling`이 `.table-scroll`이어야 한다. 스크롤 컨테이너가 인라인 스타일(`style="overflow-x:auto"`)인 페이지도 있으므로 `div[style*="overflow-x"]`도 같이 볼 것.
- **본문에 내부 링크를 추가할 때는 그 파일에 `.article-body a` 규칙이 있는지 먼저 확인할 것.** 3주 연속으로 "링크를 새로 넣은 파일"이 링크색 스캔에 걸렸다. 링크 삽입과 규칙 확인을 한 세트로 처리하면 사후 스캔에 의존하지 않아도 된다.
- **한 파일에서 CSS/구조 결함을 발견하면 반드시 전수 스캔할 것.** 이 사이트는 페이지마다 CSS가 인라인으로 중복돼 있어 같은 결함이 여러 파일에 흩어져 있다. 2026-08-11에 `.article-body a` 누락을 2개 파일에서 고쳤는데, 08-17에 스캔해보니 **9개가 더 있었다**(GSC 3위 페이지와 클릭 나오는 CA 페이지 포함). 개별 수정으로 끝내면 같은 일이 매주 반복된다. 스캔 예시:
  스캔 시 **본문 영역은 `class="article-body"` 위치부터 `<footer>` 직전까지로 자를 것.** 정규식으로 `</div></div>`까지 매칭하면 패턴이 안 맞는 파일에서 본문을 빈 값으로 반환해 결함을 놓치고, 파일 전체를 훑으면 푸터 링크가 오탐된다(2026-08-17에 둘 다 실제로 겪음 — 9개 누락 → 48개 오탐 → 최종 13개 확정).
- **문자열에서 숫자를 뽑아 쓰는 위젯은 "그 문자열에 숫자가 두 개 이상 들어있는 케이스"를 반드시 테스트할 것.** (2026-08-11, `how-to-negotiate-a-freelance-contract.html`의 Contract Clause Checker에서 실제로 겪음 — 소액소송 한도를 `replace(/[^0-9.]/g,'')`로 뽑았더니 New York("$10,000 in NYC Civil Court, $5,000 elsewhere")과 Indiana("$10,000 ($6,000 if an LLC self-represents)")에서 `100005000` 같은 값이 나옴. `match(/\$([0-9,]+)/)`로 첫 번째 금액만 뽑도록 수정.)

### 토큰/remote 관련
- 세션마다 새 토큰을 받으면 기존 clone이 남아있어도 `git remote set-url origin https://canghun13:{새토큰}@github.com/canghun13/getsolotools.git`으로 갱신 후 사용할 것. (예전 토큰이 remote에 남아있으면 push 시 "Invalid username or token" 에러 발생함 — 2026-07-10에 실제로 겪음.)
- **(2026-09-28) 세션 중 환경이 재시작되면 토큰 URL push가 git proxy에서 403("not in this session's authorized repository set")으로 막힐 수 있다.** 이때는 `add_repo`(owner canghun13, repo getsolotools, access push)로 저장소를 세션에 붙이고, `git remote set-url origin https://github.com/canghun13/getsolotools.git`(토큰 없는 URL)로 바꾸면 프록시가 자격증명을 주입해 push된다. 기존 `/home/claude/repo` 작업본은 그대로 쓰면 되고 새로 clone할 필요 없음.

---

### 2026-09-28 세션 — 주 시리즈 38개 + B2B 제목 테스트

**1. 데이터 (전주 대비)**
- **GSC 클릭 26 → 33** (3개월, 노출 6,948). 클릭 33개 중 **21개가 주 시리즈**(NY 4, CA 4, NJ·TX·DE 각 2, GA·MI·WI·IN·AZ·PA·IL 각 1). 일별로 **09-22~25 나흘에 8클릭** — 처음으로 가속 구간. 모바일 평균 19.25위 vs 데스크톱 57위.
- 비주(非州) GSC 클릭: `kill-fee-calculator` 3(96노출 20.8위), `sending-nda` 2(122노출 8.9위 — 단 쿼리 단위로는 nda 쿼리 전부 67~96위, 07-20 교훈대로 페이지 평균 착시), `retainer-client-not-paying` 2(29노출 7.2위), `receipt.html` 2.
- **Bing 노출 349 → 414, 클릭 18 → 19** (7주 연속 성장). `common-freelance-tax-mistakes` 106노출 14클릭 1.01위. `freelance-tax-guide-for-beginners` 75노출 **6.39위**(6.79→6.39, 여전히 0클릭). `sending-scope-of-work` 20→**35노출 1.97위** 0클릭. `deadline-extension-request` Bing 첫 등장(3노출 4.33위).
- **GA4 (08-31~09-27)**: MAU 74 → **82**. **google organic 22**(14→22) / bing 7 / direct 45 / ecosia 2 / chatgpt 1 / qwant 1. 페이지: Invoice Generator 27, **Kill Fee Calculator 10조회/6명**(급증), tax mistakes 9, CA 6, NY 4, **Connecticut 2명(도시 Hartford 2)**, Utah 1 — **CT·UT는 제작 1주 만에 GA 유입 발생**(GSC coverage에선 아직 "발견됨-미색인" → Bing 경유 추정).
- **제휴 → 구간 A 유지**: MAU 82(<500) / 상업 페이지 월 조회 1 미만 / 미국 비중 미달(도시 상위 Shanghai·Singapore). 언급 안 함.
- Coverage: 발견됨-미색인 4건(proposal 블로그 + **CT·UT·milestone-long-projects** — 신규 3개는 정상 지연), 크롤링됨-미색인 4건(favicon, how-to-handle-late-payments, project-management-tips, contract-generator). 색인 요청 안 함.

**2. 판단: CT·UT 판정(10-13~20)을 기다리지 않고 주 시리즈 확장 계속**
- 4주 룰은 "전략을 뒤집을 때" 쓰는 것이지, 이미 양 엔진에서 검증된 클러스터(주 시리즈 = GSC 클릭 64%, Google organic 14→22)의 확장을 멈추는 근거가 아니라고 판단. 사용자 지시 "공격적 확장전략 바꾸지마"와도 일치. CT가 1주 만에 GA 유입(Hartford)을 낸 것도 근거.
- 다음 후보 순서대로 **Kansas(2.95M) + Mississippi(2.94M)** 제작. 남은 순서: **Idaho(2.0M) → Nebraska(1.99M) → ...**

**3. 신규 2개 — 제목 B2B 테스트 시작**
- 두 페이지 모두 title/H1을 **"... for Freelancers & Small Businesses"**로 설정(기존 36개는 그대로). B2B 독자 신호 3건(08-17, 09-22)에 대한 첫 실험. **10-26 전후**에 KS/MS가 기존 주 페이지 대비 vendor/business 쿼리를 더 받는지 비교할 것.
- **Kansas**: K.S.A. 16-201 무약정 시 연 10%(만기 후) / 16-207 서면 상한 연 15%, 단 **"business or agricultural transaction" 제외** → B2B 인보이스는 상한 밖일 가능성이 높으나 보수적으로 **1.25%/월(=15%)** 권고. **소액소송 $4,000 → $10,000 (L. 2024 ch. 22, 2024-07-01 시행, K.S.A. 61-2703)** — 다수 2차 출처가 아직 $4,000. 변호사 원칙적 불가(상대가 변호사면 예외, Nolo). 소멸시효 서면 5년(60-511)·구두 3년(60-512). 이웃 비교: MO/OK/CO/IA (값은 기존 검증값 재사용).
- **Mississippi**: § 75-17-1(1) 법정이율 연 8% — **"notes, accounts and contracts"로 계정(인보이스)을 명문 포함**. (2) 계약 상한 = max(연 10%, 할인율+5) → **1.5%/월은 부적합**, 위젯 권고 **0.8%/월**. § 75-17-27 연체료 = max($5, 4%), 서면 약정 + **15일 초과 연체 후 회차당 1회**. **차별화 포인트 § 11-53-81**: 오픈 어카운트에서 **정확한 금액 + 항목별 명세서를 담은 서면 독촉 후 30일 미지급 → 승소 시 변호사비 회수**(피고 승소 시 피고도 회수). Justice Court $3,500(courts.ms.gov). 소멸시효 3년(§ 15-1-29, 일반 § 15-1-49 — **§ 15-1-49는 이번 세션 원문 미확인**, 다음에 MS 건드리면 확인).
- 7단계 체크리스트 전부 수행: 위젯 5개(옵션 38 확인, KS $9k 적합/$12k 초과, MS $3k 적합/$4k 초과, MS § 11-53-81 note 노출), "36 states" 10곳 + "36-state" 1곳 → 38, 허브 표 행·카드 2개, blog/index, sitemap.
- **미확인으로 뺀 것**: Kansas 소액소송 연간 건수 제한(20건설), 수수료 금액($35/$55은 Nolo 기준이나 2024 개정 후 미검증 → "clerk 확인"으로 처리).

**4. 사실오류 정정 (3번째 연속 — 이번엔 "최고 한도" 표현)**
- **California 페이지가 "$12,500 소액소송 한도는 미국 최고"라고 3곳에서 서술** — 틀림(DE·TN $25,000, UT·TX·WV $20,000). "이웃 주 중 최고"로 정정, 본문 1곳은 법인 $6,250 병기로 교체. **CA는 GSC 4클릭·Bing 클릭이 나는 페이지라 오류 노출이 컸다.**
- Delaware "highest in the nation" → **"tied with Tennessee"** (페이지 3곳 + 허브 카드 + blog/index desc). 열린 이슈 해소.
- **교훈**: "최고/최저/유일" 같은 최상급 표현은 우리 38개 주 데이터로 즉시 반증 가능하다. 주 페이지를 만들거나 고칠 때 최상급 표현은 위젯 데이터(S 객체)와 대조할 것.

**5. 보강 2건**
- `late-fee-laws-freelancers-california.html`: Bing 롱테일 6개(`5% per day`, `10% per month`, `can i charge a late fee for being a 1099`, `cap or limit on late fee on invoices`, `finance fee after due date`, `daily interest`)에 직답하는 H2 "Can You Charge 5% a Day, 10% a Month, or Daily Interest in California?" 신설 — Civil Code § 1671(b)(비소비자 계약 합리성 추정)·(d), **§ 3289(b) 무약정 시 연 10%**, 1099 계약자도 사업자. FAQ 3→6. **title은 클릭 나는 페이지라 안 건드림.**
- `freelance-invoice-vs-receipt.html`: Bing `should you send a receipt ... when you receive the money transfer`(2변형 3~4위) 대응 H2 신설(계좌이체·ACH·wire·Zelle은 자동 확인이 없다 → 금액·입금일·인보이스 번호·잔액). **FAQ 0 → 3 + FAQPage 스키마 신설**, `.article-body a` 규칙 추가. payment-received 템플릿·receipt 툴로 내부링크.

**6. 이번 주 하지 않은 것 (의도적)**
- `kill-fee-calculator` GA 급증(10조회)·GSC 3클릭 — 09-14 kill-fee-clause 보강이 10-05 판정 대기 중이고, 계산기 페이지를 같은 쿼리로 보강하면 자기잠식. **10-05 판정 때 둘을 같이 볼 것.**
- `sending-scope-of-work` Bing 35노출 0클릭 — 09-22 보강 1주차. 판정 보류.
- `Project Status Update Email Template` 9조회는 1명 반복 방문 → 신호 아님.
- tax guide title 변경(09-14) 6.79→6.39위, 아직 0클릭 — 10-05 판정.

---

### 2026-10-05 세션 — 판정 묶음 + 정액 연체료 신규 + 주 40개

**0. 토큰 없이 진행됨.** 사용자가 토큰 문자열을 안 붙였지만, 09-28에 `add_repo`로 세션에 저장소를 붙여둔 덕에 프록시가 자격증명을 주입해 pull/push 모두 됐다. 다음 세션에 토큰이 없어도 먼저 `git pull`을 시도해볼 것.

**1. 데이터 (전주 대비)**
- **GA4 (09-07~10-04)**: MAU 82 → **97**. **bing organic 7 → 22**, google 19(22→19), direct 47. `common-freelance-tax-mistakes` 9 → **24조회/23명**(Bing 1위 클릭이 그대로 GA에 찍힘). Kill Fee Calculator 10조회 유지. **KS·MS 각 1명 — 제작 1주 만에 GA 유입**(CT·UT와 같은 패턴).
- **Bing 노출 414 → 약 450, 클릭 19 → 25**. `common mistakes with freelance taxes` 121노출 **20클릭** 1위. 8주 연속 성장.
- **GSC 클릭 33 → 34** (3개월, 노출 7,160). 주 시리즈 21/34. `retainer-client-not-paying` 3클릭(36노출 7위), `kill-fee-calculator` 3클릭(129노출 17위), CA 3클릭(119노출 6.7위).
- **제휴 → 구간 A 유지**: MAU 97(<500) / 상업 페이지 월 조회 1 미만 / 미국 비중 미달(도시 상위 New York 4 = Shanghai 4 = Singapore 4). 언급 안 함.
- Coverage: 09-28과 동일(발견됨-미색인: proposal·CT·UT·milestone-long / 크롤링됨-미색인 4건). 단 **milestone-long-projects는 GSC 성과에 9노출 10위로 이미 등장** — coverage 리포트가 늦는 것.

**2. 10-05 판정 묶음 결과**
- **tax guide title 변경(09-14)**: Bing 노출 48 → 63 → 75 → **97**, 순위 7.0 → 6.79 → 6.39 → **6.15**. `freelance taxes explained simply` 15 → 35노출, 7.73 → 5.74위. **노출·순위는 확실히 효과 있음. 클릭은 4주째 0** → 남은 레버는 스니펫이라 **meta description을 "explained simply" 약속 + 숫자(25–30%, 분기 4개 날짜, 2026 1099 변경)로 재작성**. 클릭 나는 페이지가 아니라 리스크 없음. **11-02 전후 클릭 발생 여부로 재판정.**
- **kill-fee-clause FAQ 보강(09-14)**: Bing 5.46 → 5.26 → **5.29위 정체**, 24노출. 효과 미미. GSC는 kill-fee-calculator가 129노출 17위 3클릭으로 클러스터의 실제 클릭원. **판정: 블로그 추가 보강 중단.** 계산기 페이지는 클릭이 나고 있어 건드리지 않음.
- **milestone-long-projects(09-07, 4주)**: GSC 9노출 10위로 진입. Bing 미진입. **판정: 진입 성공(Google 먼저)**, 클릭은 다음 4주에 볼 것.
- **CT·UT(09-22) 중간 관찰**: 둘 다 GA 2명씩 유입 지속, GSC 성과엔 아직 없음. 10-13~20 판정 유지.

**3. 신규: `blog/flat-late-fee-and-interest.html`** — 이번 주 최대 미충족 신호
- **근거**: Bing 독립 쿼리 4개가 같은 질문: `texas allows for 1.5% per month can i also add a fixed late fee and can it repeat every month`(3위), `texas allows ... with a repetable flat fee`(4위), `if alabama allows 1.5% per month late fee ... why can a utility or medical office charge a flat fee of $10`(10위), `proposed 5% flat late fee is also an unenforceable penalty ... dobson bay club ii v. la sonrisa de siena (ariz. 2017)`(3위 — 사용자가 판례명을 직접 검색).
- **중복 확인**: "정액+이자 병과"를 다루는 페이지 없음. `is-a-daily-late-fee-legal`에 한 문장, `how-to-calculate-late-fees`에 "월 정액" 선택지 소개만 있음.
- **경쟁 회피 장치**: 경쟁 콘텐츠는 "둘 다 가능/계약에 쓰라" 수준. 우리는 **"각 요금이 다른 손실을 보상해야 한다"는 법리 축** + 판례 2건으로 차별화: ① **Dobson Bay(Ariz. 2017)** — 지연이자는 인정, 5% 정액은 **이자와 중복되고 지연 기간과 무관**해서 무효(Restatement § 356) ② **Garcia v. Texas Cable Partners(Tex. App. 2003)** — 잔액과 무관한 $5 정액 연체료는 **비용 추정이지 이자가 아님** → 텍사스 18% 상한 계산에 안 들어감. 여기에 **반복 정액은 시간 따라 커지므로 이자처럼 취급될 위험**(Mississippi § 75-17-27 "회차당 1회" 명문 예시) 연결.
- **체커 위젯**: 금액·정액·반복 여부·월 이율·연체 개월·상한 → 총액, **시간 비례 요금의 연환산율**(1회 정액은 비용 회수로 보고 제외, 반복 정액은 포함), 신호 3개(정액 > 송장 5% / 매월 반복 / 상한 초과) → 0개 ok, 1개 mid, 2개+ risk. **8개 케이스로 세 분기 전부 도달 확인**, 부동소수점(1.5×12=18.000…04) 오판 방지용 허용오차 추가 — 기본값이 "상한 초과"로 잘못 뜨는 버그를 사전에 막음.
- 내부 링크: Texas·is-a-daily·how-to-calculate에서 연결.

**4. 주 시리즈 38 → 40: Idaho · Nebraska** (B2B 제목 테스트 계속 — "for Freelancers & Small Businesses")
- **Idaho**: § 28-22-104 **기본이율 12%**(인접주 최고) — 단 **오픈 어카운트는 마지막 항목 후 3개월부터**. 서면 약정 이율 **일반 상한 없음**. **2026 HB 649(30% 또는 prime+10 상한안)는 03-25 위원회 재회부 후 미성립** — 본문에 명시(신선도 신호). **§ 12-120(3): 서비스 계약·상거래 소송 승소자에게 변호사비 지급(쌍방향)**, § 12-120(1): $35,000 이하 + 소송 10일 전 서면 독촉. 소액 $5,000(§ 1-2301), 변호사 불가. 소멸시효 서면 5년(§ 5-216)·구두 4년(§ 5-217). 위젯 m 1.5, cap null.
- **Nebraska**: § 45-102 **기본이율 6%**(낮음 → 계약서 이율이 핵심이라는 각도). § 45-101.03 일반 상한 16%, § 45-101.04 예외(법인·파트너십·신탁 대출, 사업목적, $25,000 초과, 오픈 크레딧 계정). 보수적 **1.25%/월** 권고. **소액 $7,500(2025-07-01부터, § 25-2802; 2024-07~2025-06은 $6,000)**, 변호사 불가, **주 2건·연 10건 제한**(§ 25-2803). 카운티법원 $70,000(2025-07~2030-06). 위젯 m 1.25, cap 16.
- 7단계 체크리스트 + 최상급 표현 점검 수행: 위젯 5개 옵션 40 확인·경계값(ID $4,500 적합/$6,000 초과, NE $7,000/$8,000), "38 states" → 40(12곳), 허브 표·카드, blog/index, sitemap.
- **미확인으로 뺀 것**: Nebraska § 25-1801(4,000달러 이하 청구 변호사비 — 금액 산식이 출처마다 불명확해 본문 미기재), Nebraska 소멸시효 조문 번호(5년/4년은 기재, 조문 번호는 미기재).

**5. 보강 3건**
- `email-templates/declining-project.html`: Bing `professional email template declining project with counteroffer deadline scope rate`(**1위**), `how to reply declining freelance project concerns deadline scope rate`(5위). **역제안 변형 템플릿**(범위 축소/기한 연장/요금 인상 3안) + "두 개 고정, 하나만 움직인다" 섹션 + FAQ 1개 추가, **FAQPage 스키마 신설**(원래 없었음). 변형은 `.variant`(복사 버튼 없음)라 **복사 함수 하드코딩 함정에 안 걸림** — 확인함.
- `blog/freelance-tax-guide-for-beginners.html`: 위 2번 meta 재작성 + **사실오류 정정: SEP-IRA·Solo 401(k) 고용주 기여를 "순 SE 소득의 25%"라고 써 있었음 → 자영업자는 실질 약 20%**(25%는 SE세 공제 후 '보수' 기준). **09-14에 미검증으로 남긴 2026 수치는 전부 확인 완료**: 401(k) $24,500, catch-up $8,000, 60–63세 $11,250(→ $83,250), 415(c) $72,000(IRS IR-2025-111), QBI $201,750/$403,500, 상한 $276,750/$553,500(Rev. Proc. 2025-32).
- `blog/late-fee-laws-freelancers-texas.html`: "1.5%면 **well within** legal limits"가 틀린 뉘앙스(18% = 상한 그 자체) → "at the line"으로 정정, "2%도 enforceable할 수 있다" 완화, 정액 병과 단락 + 신규 페이지 링크. `how-to-calculate-late-fees-on-invoices`: "월 정액 $25/$50" 소개에 **$50/월 × $500 송장 = 연 120%** 주의 문장 추가.

**6. 하지 않은 것 (의도적)**
- `sending-scope-of-work` Bing 37노출 2.19위 0클릭(09-22 보강 2주차) — 10-13 이후 판정.
- 다중 통화 계좌 안내 이메일 쿼리 1건, `freelancer anti-retaliation double damages`(3위, FIFA 가이드가 이미 수용) — 신규 불필요.
- Project Status Update 템플릿 9조회는 여전히 1명 반복 방문.

---

### 2026-10-12 세션 — 구형 주 페이지에서 중대 사실오류 발견

**0. (같은 날 사용자 지적) NJ 페이지 CTA 버튼 텍스트가 안 보였다** — 이번에 `.article-body a { color: var(--accent); }`를 추가하면서 `.cta-btn`(흰 글씨)보다 명시도가 높아져 **파란 버튼 위 파란 글씨**가 됐다. 07-14에 기록한 "`.cta-btn` 텍스트 안 보임" 함정의 재발. 사이트 전수 스캔 결과 **22개 블로그 파일**이 같은 상태(링크색 규칙 有, `a.cta-btn` 예외 無) → 전부 `.article-body a.cta-btn { color: #fff; text-decoration: none; }` 추가. 함께 **CSS 문법 오류(`.footer-copy {...} }` 여분 괄호) 3개 파일** 발견·제거(다음 규칙이 통째로 무시될 수 있는 오류). jsdom 계산 스타일로 129개 전 페이지 검사: 글자색=배경색 요소 0, CSS 파싱 오류 0.
**규칙: `.article-body a` 링크색 규칙을 넣을 때는 반드시 `.article-body a.cta-btn { color: #fff; }`를 같이 넣을 것. 검증 스크립트에 "solid 버튼 계산 색이 흰색인지" 항목을 고정으로 넣을 것.**

**1. 데이터 (전주 대비)**
- **GA4 (09-14~10-11)**: MAU 97 → **104**. **bing 28 / google 17**(Bing 우위 재확대), direct 48, chatgpt 2. tax mistakes **30조회/29명**(9주 연속 성장). Kill Fee Calculator 11조회. **flat-fee(10-05)·ID·NE·KS·MS 각 1명 — 신규 페이지가 1주 안에 GA 유입을 내는 패턴이 6주째 반복.**
- **Bing 노출 ~450 → 550, 클릭 25 → 27.** `common mistakes with freelance taxes` 128노출 21클릭. **kill-fee-clause 첫 Bing 클릭**(`how much do designers charge for kill fees` 1위). tax guide 97 → 109노출, 6.06위, 여전히 0클릭(meta 재작성 1주차 — 11-02 판정 유지).
- **GSC 클릭 34 → 37** (노출 7,365). 주 시리즈 24/37(65%). NY 6, CA 4, kill-fee-calculator 4(165노출 15.8위), retainer 3, DE 3. `declining-project` GSC 첫 등장(8노출), `flat-late-fee` 1노출 10위.
- **Coverage**: 발견됨-미색인이 **5건으로 증가**(proposal + CT·UT·**KS·MS**). ID·NE·flat-fee는 아직 목록에도 없음. 크롤링됨-미색인 4건 동일. **Google 신규 주 페이지 색인이 3주 넘게 밀리는 중** — 다만 Bing/GA 유입은 1주 안에 붙으므로 확장 중단 사유는 아님(사용자 전략 유지).
- **제휴 → 구간 A 유지**: MAU 104(<500) / 상업 페이지 월 조회 1 미만 / 미국 비중 미달(도시 1위 Singapore 6). 언급 안 함.

**2. 가장 중요한 것: 7월 이전 구형 주 페이지에 사실오류가 아직 묻혀 있다**
Bing NJ/PA 쿼리(`pennsylvania's 1.5% per month ... does nj have a similar statute`)를 확인하려고 NJ 페이지를 열었다가 발견:
- **`late-fee-laws-freelancers-new-jersey.html`이 "New Jersey Freelance Worker Protection Act(2023 시행)"를 서술 — $250 문턱, 30일 지급, 2배 배상, 민사벌금까지 구체적으로. 이 법은 존재하지 않는다.** A1526(2018–19)은 **2020-01 포켓 거부권**, 이후 미제정(basil.so 2026 정리, legiscan 확인). NJ는 GSC 2클릭 나는 페이지였다. → 해당 3개 섹션 전면 재작성("왜 NJ엔 없는가 + 계약서가 유일한 보호" 각도), **본문에 '이 페이지의 이전 버전도 틀렸다'고 명시**(신뢰 회복), FAQ 2개 추가. **title은 유지**(클릭 자산).
- 같은 오류가 퍼진 곳: 허브 표("Yes — FWPA") + 허브 카드, `blog/index` desc, `how-to-write-a-freelance-contract`(주별 목록), `michigan` 비교 문장 — 전부 정정. **허브 표 수정 중 replace-all 실수로 Illinois 행까지 "No"로 바뀌었다가 즉시 복구**(같은 문자열이 두 행에 있었음). 이때 **California 행이 "Contract-dependent"(=보호법 없음)로 틀려 있던 것도 발견** → "Yes — SB 988", 기본이율 "10% (Civ. Code § 3289)"로 정정.
- **NJ 소액소송 $3,000 → $5,000**(njcourts.gov 공식 FAQ 2곳 확인). **위젯 4개 + 본문 9개 파일**(negotiate 표·FAQ, discovery FAQ 2곳, CT·DE·PA·NY 비교문, NJ 본문)에 퍼져 있었음. "KY $2,500·NJ $3,000"이라던 최저 한도 예시는 "KY $2,500·AZ/MS $3,500"으로 교체.
- **Illinois triple damages 잔존**: 08-19에 "5개 파일 정정" 기록했지만 **IL 페이지 본문 3곳 + MO 페이지 + FIFA 가이드 "double or triple"이 남아 있었다.** 전부 double로 정정(Jackson Lewis 재확인: 미지급액의 2배 + 변호사비).
- **Missouri**: 판결 이자를 "prime + 5%, 약 12–13%"로 서술 → **RSMo 408.040.2: 비불법행위(계약) 판결은 9% 또는 9% 초과 계약이율**(prime 아님, 불법행위는 Fed Funds 목표금리+5%). 정정.
- **Virginia**: 60일 자동이자 조문을 "§ 6.2-302(C)"로 3곳 표기 → **§ 6.2-301(C)**가 맞음(lis.virginia.gov 원문). 위젯 포함 정정.
- **교훈(이번 주 최대)**: 08-19 정정 때 "5개 파일" 목록을 grep 1회로 만들고 끝냈다. **사실오류를 정정할 때는 그 사실의 모든 변형 표현(triple/treble/3×, $3,000/3,000 dollars/"3,000")을 전수 grep할 것.** 그리고 7월 이전에 쓴 주 페이지 24개는 1차 출처 검증 없이 쓴 문장이 남아 있을 가능성이 높다 → 아래 감사 대기열.

**3. 보강 2건 (Bing 롱테일)**
- **Virginia** — 쿼리 3개(`what is the legal max interest late fee ... virginia on a past due invoice`, `in virginia what can a service company charge for a late fee`, `in the commonwealth of virginia can interest be charged on a late fee`), Bing 5노출 7.4위 신규. **Va. Code § 6.2-400**: 대출자·**판매자**의 late charge = 계약 명시 + **지급분의 5% 이하** + **7일 유예**, 초과분 무효 → "버지니아 최대 연체료" 직답 섹션 신설. "late fee에 이자 붙여도 되나"는 조문이 없어 **"잔액에만 이자, late fee는 1회"를 실무 원칙으로 제시**(조문 없음을 명시). 권장 범위 "1.5–2%/월" → "1–1.5%/월 + 별도 5% 1회". FAQ +2, 정액+이자 페이지로 내부링크.
- **Missouri** — `legal late fee in the state of missouri for invoice that was due upon receipt`(7위), `missouri late payment calculator` 4노출 8.5위 6주째 고정. **RSMo 408.020 원문 확인: 서면계약은 만기부터 9%, 서면계약 없는 account는 만기 + 지급 요구(demand) 후부터 9%** → "due upon receipt" 섹션(조항 있음/서면계약만/둘 다 없음 3분기) + FAQ 1. 권장 범위도 1–1.5%로.

**4. 주 시리즈 40 → 42: New Hampshire · Maine** (B2B 제목 테스트 계속)
- **New Hampshire**: RSA 336:1 I **사업 거래 기본 10%**(서면 합의 시 다른 이율, **단리 외 요금(복리 등)도 서면으로 허용** — 드문 조항), 소비자 신용 제외. 판결·판결전 이자 = 26주 T-bill + 2%p(336:1 II). **소멸시효 3년(RSA 508:4)** — 대부분 주보다 짧음을 핵심 경고로. 소액 **$10,000**(RSA 503:1, 공식 법원 페이지 확인), District Division 민사 $25,000. 위젯 m 1.5, cap null.
- **Maine**: **기본 법정이율이 인보이스에 자동으로 붙지 않음** — 14 M.R.S. § 1602-B: 판결전 이자 = 1년 T-bill + 3%, **notice of claim 송달 시점부터(없으면 소 제기일부터)**, **소액소송에선 계약 이율이 없으면 판결전 이자 자체가 불가**. 계약 이율이 있으면 그 이율. § 1602-C 판결후 = 계약이율과 T-bill+6% 중 큰 쪽. **소액 $6,000 → $10,000 (P.L. 2025 c.261, 2026-01-01 시행)** — 대부분 2차 출처가 아직 $6,000. B2B 일반 상한 없음, 소비자는 Maine Consumer Credit Code(9-A). 소멸시효 6년. 위젯 m 1.5, cap null.
- 8단계 체크리스트 수행: 위젯 5개 옵션 42 확인, 경계값(ME $9,000/$11,000, NJ $4,500/$6,000), "40 states" → 42(12곳), 허브 표·카드, blog/index, sitemap.
- **이번 세션 미확인으로 뺀 것**: Maine 소멸시효 조문 번호(6년만 기재), Maine 소액 변호사 규칙, NH 26주 T-bill 연도별 실제 이율.

**5. 하지 않은 것**
- kill fee 신규 쿼리(`whats a fair cancellation fee for a project that has been started?` 2위, Reedsy 표지 디자이너) — 10-05에 블로그 보강 중단 판정. 클릭이 붙기 시작했으니(첫 클릭) **11월 판정까지 유지.**
- `freelanceisnt free act washington state`(2위) — WA는 시애틀 조례만 있음(FIFA 가이드·WA 페이지가 이미 다룸).

---

### 2026-10-19 세션 — 감사 1차(NY·CA·DE·TX) + RI·MT

**1. 데이터 (전주 대비)**
- **GA4 (09-21~10-18)**: MAU 104 → **107**. **bing 32 / google 20**, direct 49. tax mistakes **38조회/33명**(10주 연속 성장). **9월 이후 신규 주 페이지 8개 중 7개가 GA 각 2명**(CT·UT·KS·ID·ME·NE·NH; MS 1명) — 페이지당 월 2명 수준으로 수렴.
- **Bing 노출 550 → 638, 클릭 27 → 32** (10주 연속 성장). `common mistakes with freelance taxes` 150노출 **26클릭**. tax guide 132노출 6.08위, **여전히 0클릭**(meta 재작성 2주차).
- **GSC 클릭 37 → 38**(노출 7,561). 주 시리즈 23/38. CA 노출 133 → **204**(Bing 롱테일 보강 후 Google 노출도 증가), kill-fee-calculator 207노출 4클릭.
- **Coverage — 발견됨-미색인 7건**: proposal + CT·UT·KS·MS·**ID·NE**. 9월 이후 Google은 신규 주 페이지를 **단 하나도 크롤하지 않았다**(전부 최종 크롤 1970-01-01). NH·ME·RI·MT도 같은 대기열로 갈 것.
- **제휴 → 구간 A 유지**: MAU 107(<500) / 상업 페이지 월 조회 1 미만 / 미국 비중 미달(도시 1위 Singapore 8). 언급 안 함.

**2. CT·UT 4주 판정 (09-22 제작)**
- **Google: 실패(미크롤).** 4주가 지나도 발견됨-미색인 상태. 사이트 수준 크롤 예산/신뢰 문제로 판단 — 07-14에 proposal 블로그에서 이미 본 패턴.
- **Bing/GA: 성공(소규모).** 두 페이지 모두 GA 월 2명 유지.
- **결론**: 신규 주 페이지는 **"Bing에서 월 2명씩 쌓는 자산"**이지 Google 클릭원이 아니다. 사용자 지시(공격적 확장 유지)대로 확장은 계속했지만, **남은 6개 주(HI·SD·ND·AK·VT·WY)는 인구가 작아 기대값이 더 낮다.** 다음 확장 판단 때 이 수치를 근거로 볼 것.

**3. 구형 주 페이지 감사 1차 — NY·CA·DE·TX (GSC 클릭 상위 4개)**
- **Delaware(3클릭)**: ① "$25,000 small claims, **highest in the U.S.**" 단독 최상급 표현 **6곳** → "Tennessee와 공동". ② "할인율 **3.75%** → 약 **8.75%**"라는 **근거 없는 현재 수치** → 공식만 남기고 예시("할인율 4%면 9%")로 대체(허브 표 행 포함). ③ "**법인은 JP 법원에서 반드시 변호사 대리**" → **틀림**: 법원 Form 50(artificial entity 대리 증명서)으로 임원·직원이 출석 가능(courts.delaware.gov). ④ §2306 대상에 LLC 포함은 **원문 확인으로 맞음**(corporation, LP, statutory/business trust, LLC). 판결후 이자 "법정/계약 중 낮은 쪽"도 원문 확인으로 맞음. ⑤ 비교표 NJ "~8-30%" → "6%".
- **Texas(2클릭)**: FAQ "Tennessee($25,000)·**Georgia($15,000)**처럼 더 높은 주" → **Georgia는 더 낮음**. "Delaware·Tennessee만 더 높고 UT·WV가 동률"로 정정. **누락 법리 2개 보강**: ① **Tex. Civ. Prac. & Rem. Code § 38.001** — 용역·계약 청구 승소 시 **계약 조항 없이도 변호사비 회수**(2021 개정으로 LLC 등 "organization" 포함), §38.002 청구 제시 후 30일 미지급 + 변호사 선임 요건 ② **Finance Code § 302.002** — 무약정 시 **만기 30일째부터 연 6%**. 기존 "fee-shifting 조항이 있으면 일부 경우"라는 서술은 사실상 틀린 축소였다. FAQ 2% 표현도 본문과 일치시킴.
- **New York(5클릭)**: "16% 민사 고리대가 consumer loan에 적용" → 대출용이며 **법인은 항변 불가**, **형사 고리대 25%(Penal Law §190.40)는 모두에게 적용**으로 정정. "2%/월(24%)도 standard" 권고 삭제(25% 바로 아래). **누락 법리 보강**: **CPLR 5001/5004 — 계약 위반 시 만기부터 연 9% 이자가 당연 인정**(조항 불필요), 2021 개정으로 개인 대상 소비자채무만 2%. Bing `laws regarding late fees for professional services in new york`(1위) 대응. "FIFA 6년 시효" → CPLR 213 계약 시효 6년으로 근거 교체. 위젯: 일일연체료 체커의 NY cap null → **25**.
- **California(4클릭)**: SB 988 수치(250달러/120일, 4년 보관, 최대 2배, 변호사비) LCW로 재확인 — **맞음**. 보강: **Civil Code § 1717 — 변호사비 조항은 쌍방향**(고객 승소 시 고객이 받음). "1.5–2%/월 표준" → "1.5%".
- **감사 대기열 갱신**: 완료 NY·CA·DE·TX(전체 6항목), NJ(10-12). **다음: GA·MI·WI·IN·AZ·PA** → 나머지 구형 페이지.

**4. 주 시리즈 42 → 44: Rhode Island · Montana** (B2B 제목 테스트 계속)
- **Rhode Island**: **R.I. Gen. Laws § 9-21-10 — 손해배상 판결 시 법원 서기가 청구 발생일부터 연 12%를 자동 가산**(계약에 이율이 있으면 계약 이율), 판결후 12%. **§ 6-26-2 고리대 상한 = max(21%, T-bill 연동 대체율), 일반 B2B 면제 없음** → 1.5%/월 OK, 2%/월 불가, 1%/월 미만으로 쓰면 오히려 손해. 소액 **$5,000**(§ 10-16-1, **2021-07-03 $2,500→$5,000**). 시효 10년. 위젯 m 1.5, cap 21.
- **Montana**: **MCA § 31-1-106 — 만기 후 연 10%**(서면 증서·account stated). **§ 31-1-107 — 서면 합의 상한 = max(15%, prime+6)**, 대출 조문이라 인보이스 적용은 미정 → **1.25%/월** 권고. 소액 **$7,000**(§ 25-35-502 원문). 시효 서면 8년·구두/account 5년(§ 27-2-202 원문). 위젯 m 1.25, cap 15.
- 8단계 체크리스트 수행: 위젯 5개 옵션 44, 경계값(RI $4,500/$6,000, MT $6,500/$8,000), "42 states" → 44(12곳), 허브 표·카드, blog/index, sitemap. **최상급 점검**: RI 초안의 "two most generous"·"almost no other state does"를 발견해 완화(NY도 9% 당연 인정, Idaho도 12%).

**5. 지난주 사용자 질문("사이트 접어야 하나")에 대한 답 — 결정 대기**
내 답: **접지(삭제) 말고, 2027-01 말을 결정 시점으로 두고** ① Google 오가닉 월 100명+ ② GSC 월 클릭 100+ ③ 수익 경로 1개 이상 작동 — 미달이면 유지보수 모드(정정·깨짐만). **사용자가 아직 동의/거절하지 않았으므로 확정된 규칙이 아니다.** 사용자가 "그렇게 하자"고 하면 이 항목을 열린 이슈 최상단으로 올릴 것.

---

### 2026-10-26 세션 — 감사 2차 + kill fee 계산기 보강

**1. 데이터 (전주 대비)**
- **GSC 클릭 38 → 42**(노출 7,838). **`kill-fee-calculator` 6클릭 / 270노출 / 14.6위 → GSC 최대 클릭 페이지가 됐다**(4 → 6). CA 294노출(204→294, 2주 연속 증가), NY 5, retainer 4. `how-to-find-freelance-clients` 첫 클릭 2. 주 시리즈 23/42.
- **Bing 노출 638 → 711, 클릭 32 → 34.** `common mistakes` 161노출 27클릭. tax guide 148노출 6.07위, **3주째 0클릭**(meta 재작성 3주차).
- **Bing kill fee 쿼리가 업종별로 분화**: `how much percentage is a kill fee for graphic design`(1.5위), `what is a standard 50 percent kill fee?`(5), `standard kill fee for artwork for hire`(4.5), `what to charge for a kill fee for photos`(2), `whats a standard kill fee to cancel an event`(2), `project cancellation fee calculation`(1), `what is a reasonable kill fee when the writing work is not good`(3.5, 반복).
- **GA4 (09-28~10-25)**: MAU 107 → **103**(소폭 감소), bing 30 / google 18 / direct 49, cn.bing 3. tax mistakes 39조회. **도시 1위 Singapore 12**(증가) — 미국 비중 여전히 낮음. NJ 페이지 8조회/1명(사용자 본인 확인으로 추정).
- **Coverage**: 발견됨-미색인 **9건**(proposal + CT·UT·KS·MS·ID·NE·**ME·NH**). RI·MT도 곧 합류 예상. 크롤링됨-미색인은 `how-to-get-freelance-retainer-clients`(09-05 크롤)로 바뀜.
- **제휴 → 구간 A 유지**: MAU 103 / 상업 페이지 월 조회 1 미만 / 미국 비중 미달. 언급 안 함.

**2. kill fee 계산기 보강 (`kill-fee-calculator.html`, title 유지)**
- 판단: 10-05에 블로그(clause) 보강은 중단했지만, **계산기는 GSC 최대 클릭원**이고 Bing 업종별 쿼리가 계산기/clause로 흩어져 들어온다. 신규 "업종별 kill fee" 페이지는 계산기에 이미 업종 표가 있어 **자기잠식** → 만들지 않고 계산기를 보강.
- 경쟁 확인: kill fee 일반 정의 페이지는 포화(freelancefigures, whatshouldicharge, teamzlab 등 "October 2026" 날짜 박힌 AI형 글 다수). 차별화는 **1차 출처 인용**: **Graphic Artists Guild 계약 용어집 — kill fee 범위 20~100%(완성 단계에 따라)** + **cancellation fee vs rejection fee 구분**(작업이 브리프 충족 vs 미충족). AMWA: 잡지 25% 또는 50%.
- 추가: 표에 **일러스트/아트워크 포 하이어**, **이벤트/라이브 제작(날짜 구간형)** 행 / H2 "Is 50% a Standard Kill Fee?" / H2 "Cancellation Fee vs. Rejection Fee: What If the Client Says the Work Isn't Good?"(Bing 'writing work is not good' 반복 쿼리 직답) / FAQ +3(4→7).

**3. 구형 주 페이지 감사 2차 — GA·MI·WI·IN·AZ·PA: 6개 전부 오류 또는 누락**
- **Georgia**: "18% 초과도 상거래면 허용" → **틀림**. **O.C.G.A. § 7-4-16(상업 계정 = 용역 포함)**: 30일 이상 연체분에 **월 1.5%까지** — 인보이스 전용 조문인데 페이지에 없었음 → 섹션 신설, 위젯 일일연체료 GA cap null → **18**, 허브 행 갱신. 시효 FAQ 추가(서면 6년 § 9-3-24, 오픈 어카운트 4년 § 9-3-25).
- **Michigan**: "소비자 대출 상한일 뿐 B2B 무관" → MCL 438.31 대출 서면 상한 7%, **법인·LP는 25%까지(438.61), 형사 고리대 25%(438.41)**(Michigan DIFS 상한표 확인). "1.5–2% 안전, 3% 이상 주의" → 1.5% 권고. "Unique 6-Year SOL" 제목에서 Unique 삭제(최상급 성격). 위젯 MI cap → 25.
- **Wisconsin**: 소액 접수료 **"$22, 전국 최저 수준" → 틀림, $94.50**(Washington County 서기 페이지). 존재 불명확한 "§ 138.05(3) 1%/월" 인용 → Wisconsin Consumer Act 일반 서술로 교체.
- **Indiana**: ① 기본 8% 조문 **§24-4.6-1-101 → -102**(101은 판결이자). ② **서면계약 시효 "10년, 전국 최장급" → 지급 목적 서면계약은 6년(IC 34-11-2-9)**. ③ **"LLC는 $6,000 초과 시 변호사 필수" → 2025-01-01 Small Claims Rule 8(C) 개정으로 $10,000까지 비변호사 직원 대리 가능**(Indiana 법원 소액 매뉴얼 2026). ④ "2021 통합" → "2021-07-01부터 $8,000→$10,000". 위젯 IN 표시값 정정.
- **Arizona**: 판결이자 "10% 또는 계약이율" → **계약이율, 없으면 10%와 prime+1% 중 낮은 쪽, 판결 시 고정**(A.R.S. § 44-1201(B)). 위젯 AZ note(Justice Court $10,000) 추가.
- **Pennsylvania**: "필라델피아 임금체불 조례가 **일부 프리랜서까지 확대 적용**" → **확인 불가·사실상 틀림**. 조례는 고용주-피고용인 구조이고, Temple Law LPPP(2024-01)가 "기존 임금체불 조례는 프리랜서를 보호하지 못한다"며 프리랜서 조례를 **제안**하는 단계. → "오분류(실질 피고용인)일 때만 적용"으로 전면 재작성. **허브 카드의 "필라델피아가 2020년 Freelance Worker Protections Ordinance 통과" → 허위**, 허브 표 "Philadelphia ordinance only" → "No (proposals only)". blog/index desc도 정정. 강제중재 "$35,000" → 카운티별 상한(최대 $50,000).
- **교훈**: 감사한 10개 구형 페이지 중 **10개 모두에서** 오류 또는 핵심 누락이 나왔다. 07월 이전 페이지는 "존재하지 않는 법"(NJ FWPA, 필라델피아 프리랜서 조례)과 "낡은 수치"(NJ $3,000, IN $6,000 규칙, WI 수수료)를 동시에 품고 있다고 가정할 것.

**4. 신규 주 추가 안 함 (의도적)**
남은 6개(HI·SD·ND·AK·VT·WY)는 인구 1M 안팎이고 신규 주 페이지는 Google 미크롤·Bing 월 2명 수준(10-19 판정). 감사 대기열의 구형 페이지들이 실제 클릭을 받고 있어 오류 정정의 기대값이 더 크다고 판단. **확장 전략은 유지** — 감사가 끝나면 남은 6개를 순서대로 진행.

### 2026-11-02 세션 — 감사 3차(FL·OH·MN) + 미수채권 매각 신규

**1. 데이터 (전주 대비)**
- **GSC 3개월 클릭 42 → 42, 노출 7,838 → 7,809(정체).** 클릭 상위: CA 6(377노출, 6.63위) · `kill-fee-calculator` 6(323노출, **14.6 → 12.34위**, 10-26 보강 후 개선) · NY 6 · retainer 4 · DE 3. 주 페이지 클릭 23/42(11개 페이지). **Ohio 273노출 8.82위 0클릭**(→ 이번 감사로 제목 약속 부합하는 내용 확충).
- **Bing 페이지 노출 711 → 775, 클릭 34 → 38.** `common mistakes` 176노출 29클릭. **tax guide 168노출 첫 클릭 1**(10-05 meta 재작성 4주차 — 약한 긍정, `freelance taxes for beginners` 83노출 6.8위). FL 16노출 5.4위.
- **Bing FL 쿼리**: `florida contract law late fee 5%`, `can you charge a monthly late fee on invoices in florida?`, `appropriate late fee small invoices past due florida`, `by law can i charge 25 in florida for a late fee for bookkeeping` → FL 페이지에 직답 H2/FAQ로 반영.
- **GA4 (10-05~11-01)**: MAU 103 → **95**(2주 연속 감소), google organic 20 / bing 20 / direct 49, cn.bing 4, chatgpt 1. tax mistakes 27조회. Singapore 13(1위 유지).
- **Coverage**: 발견됨-미색인 **11건**(proposal + CT·UT·KS·MS·ID·NE·ME·NH·**RI·MT**) — 09-22 이후 신규 주 페이지는 **전부 Google 미크롤**. 크롤링됨-미색인 **8건**(retainer-clients, favicon, price-a-project, nda, handle-late-payments, contract-red-flags, project-management-tips, contract-generator). 구형 페이지가 빠지는 추세 → 품질 신호 문제 가능성, 감사 우선 유지 근거.
- **제휴 → 구간 A 유지**(MAU 95). 언급 안 함.

**2. 신규: `blog/sell-overdue-invoice-collection-agency-factoring.html`**
- 각도: "미수 인보이스를 팔 수 있나 — 팩토링 vs 추심대행 vs 채권매각 vs 소액소송 순수령액 비교 계산기". suing/retainer 페이지의 '포기 직전' 단계 다음 질문. 일반 팩토링 페이지(금융사 장악)와 경쟁하지 않고 **'이미 연체된 소액 프리랜서 채권'** 롱테일로 좁힘.
- 계산기(svAmount/svDays/svClient/svDocs/svSC/svHours): 스팟 팩토링(30일 이내만), 추심 수수료(35/30/20%, 180일 초과 +10), 채권매각(강/약 서류 0.60/0.45), 소액소송. 판정 4종 전부 도달 테스트 완료. FAQ 5.
- 양도 시 잃는 것(NE·KS 소액법원 양수채권 금지, IN 변호사 필수) + 먼저 쓸 무료 지렛대(TX §38.001, ID §12-120, MS §11-53-81, NY 9%, RI 12%).
- 내부링크: suing(write-off 섹션), retainer(When to Stop Waiting). blog/index·sitemap 추가.
- **판정 시점: 11-23~11-30** (3~4주 룰). Google은 신규 미크롤 상태라 Bing/GA 기준으로 볼 것.

**3. 구형 주 페이지 감사 3차 — FL·OH·MN: 3개 전부 중대 오류**
- **Florida**: "상업 연체료 상한 없음 / 월 3% 이상부터 문제" → **틀림. Fla. Stat. § 687.03이 대출·채권추심 유예·'other obligation'에 연 18% 단리 상한**(§ 687.071: 25% 초과 형사). 1.5%/월은 '상한선'이고 월복리 시 19.6%로 초과. 5%·$25 정액 연체료 별도 가능(Kirschenbaum) H2 신설. 법정이율 **분기 변동(§ 55.03): 2026-10-01부터 7.87%** — 허브의 "8% (as of 2024)"도 틀림(2024는 9.09~9.50%). **County Court $30,000 → $50,000(2023-01-01~)**, § 57.105(7) 변호사비 상호성. FAQ +2(5% 연체료, 월 연체료). 위젯 FL daily cap null → **18**.
- **Ohio**: "Columbus 등 도시 조례 없음" → **틀림. Columbus Freelance Worker Protections(2023-05-31~, 4개월 $250 이상, 서면계약·30일 지급·보복금지, Chapter 377 신고, 배액배상 없음)**. 정부 이자 "~3–5%" → **ORC 126.30 + 5703.47 = 2026년 7%**(카운티 등 지방정부는 126.30 대상 아님). "월 2%까지 문제없음" → 근거 없음, 1.5% 권장. **핵심 누락 법리: Minster Farmers v. Meyer (2008-Ohio-1259) — 인보이스에만 적힌 이율은 '서면계약' 아님, 양측 동의 문서 필요.** ORC 1343.01 8% 상한은 일시불·사업대출 면제((B)(5)–(6)) 설명으로 교체. Municipal Court "간이 절차" → 정규 민사. FAQ +2.
- **Minnesota**: **Minneapolis 프리랜서 조례(2021-01-01~, 연 $600 또는 7일 $200, 서면계약·30일·배액 liquidated damages·$250 과태료)** 섹션 신설. **검증 불가 판례 인용(American Druggists v. Thompson Lumber, 349 N.W.2d 569) 삭제.** "1.5% 일반적" → **MN은 § 334.01 8% 상한이 실제 위험한 주 — 보수 권장 8%/년(0.66%/월) + 정액 연체료**로 전환. 미니계산기 기본값 1.5 → 0.66, 위젯 MN m 1.5 → **0.66**(negotiate·discovery·retainer). 판결이자 "6% §334.01" → **§ 549.09: $50,000 이하 연동(법원행정처 연 1회 고시), 초과 10%**. "tied for one of the highest" → "one of the higher (TX $20k, TN·DE $25k 위)".
- **연쇄 정정**: 허브 표/카드(FL·OH·MN — 보호법 열 "Columbus/Minneapolis ordinance only"), negotiate 비교표 MN 행, Iowa("Twin Cities $15,000 특례" 허위 → MN 주 전역 $15,000), West Virginia(Ohio 행 "8%/10% 서면" → 7%/8% 면제, 시효 varies → 6년, "4~8배" 비율 정정), Alabama(FL 8% → 7.87% 분기 변동).
- **교훈 누적**: 감사 13개 중 **13개 모두** 오류/누락. 이번에 새 유형 2개: **① 실재하지 않거나 확인 안 되는 판례 인용(MN)** ② **반대로 실재하는 도시 조례를 '없다'고 단정(OH)**. 감사 시 "도시 조례 존재 여부"와 "판례 인용 실재 여부"를 항목에 추가할 것.

**4. 신규 주 추가 안 함** — 10-26 판단 유지(감사 기대값 > 남은 6개 소형 주). 확장 전략은 유지.

### 2026-11-09 세션 — 감사 4차(MA·CO·WA) + 이웃 주 비교표 연쇄 정정

**1. 데이터 (전주 대비)**
- **GSC 3개월 클릭 42 → 50, 노출 7,809 → 8,618(첫 반등).** 11-03~04 일 노출 208·265로 급증. `kill-fee-calculator` 8클릭(12.34 → **11.37위**), NY 8, retainer 7(6.08위), CA 6, DE 3. **Ohio 첫 클릭 1**(273노출, 8.49위) — 11-02 감사 직후. 미국 클릭 40/50.
- **Bing 페이지 노출 775 → 830, 클릭 38 → 43.** common mistakes 196/32. tax guide 182노출 클릭 1 유지(`freelance taxes explained simply` 74노출 4.8위에서 1클릭).
- **GA4 (10-12~11-08)**: MAU 95 → **108**(반등), google organic 20 → **26**(세션 36), bing 21, direct 57. NY 9조회/7명, kill fee 계산기 9/8. **신규 sell-overdue 페이지 첫 조회 1**(1주 만에 GA 진입).
- **Coverage**: 11-02와 **완전히 동일**(발견됨-미색인 11, 크롤링됨-미색인 8). 변화 없음.
- **제휴 → 구간 A 유지**(MAU 108).
- **Bing 주별 쿼리가 감사 대상 주로 몰림**: MA(`can you charge a flat rate late fee in massachusetts for services` 1위 등 3개), CO(`late fee % for colorado government contracts` 2위, `can contracts set late payment higher than state`, `denver legislative late payment interest rate`, 건설), WA(`freelanceisnt free act washington state`, `can you ... charge a late fee in a private business`, 한도), SC 4개, IA 3개, FL 다수(11-02 반영분).

**2. 감사 4차 — MA·CO·WA: 3개 전부 오류**
- **Massachusetts**: ① c.231 §6C를 "계약과 무관하게 12%"로 서술 → **계약 이율이 있으면 그 이율, 없을 때만 12%**(계약에 12% 미만 쓰면 손해라는 점 추가). ② **"1.5–2%/월은 20% 형사 이자제한(c.271 §49) 아래" → 2%/월 = 24%로 초과, 틀림.** ③ **"93A는 30일 demand letter 필수(§9)" → §9는 소비자용, B2B §11은 불필요**(NatLawReview 확인). ④ 단순 계약위반은 93A 아님 명시. ⑤ **빠진 핵심 법리: c.149 §148B ABC 테스트 + §150 임금법 필수 3배 배상**(오분류 시) H2 신설. ⑥ 정액 연체료 H2 + FAQ 2개(Bing 쿼리 직답). NY 비교 FAQ "contract-dependent" → CPLR 9%. (소액 수수료 $40–$150은 mass.gov 확인, 맞음.)
- **Colorado**: ① **정부 계약 "§24-91-103, 8%" → 틀림. C.R.S. §24-30-202(24): 주 기관 45일 내 지급, 이후 월 1%**(선의 분쟁·계약상 지급일 예외). 분쟁 절차 시 §24-109-301(계약이율과 월 1% 중 큰 쪽). §24-91-103은 공공건설로 한정. ② **"Denver gig worker ordinance(DRMC Chapter 28)" → 확인 불가, 섹션 삭제**(Chapter 28은 인권 조항). "Denver/콜로라도 프리랜서 보호법 없음, Denver Labor는 피고용인 대상"으로 교체. ③ **빠진 법리: §5-12-103 서면 이율 상한 45%**(Bing "contracts set higher than state" 직답), **§13-80-103.5(1)(a) 확정채무 6년 시효**(일반 계약 3년). ④ 위젯 CO daily cap null → **45**.
- **Washington**: ① **"주 기본이율 없음" → RCW 19.52.010 무약정 12%**(오리건 9%보다 높음). ② 상한 없음의 근거 = **RCW 19.52.080 사업목적 거래 usury 항변 불가**(소비자 거래 제외) 명시. ③ **소액 $10,000은 개인 원고만, LLC 등 사업체 원고는 $5,000**(RCW 12.40.010) — 핵심 누락. ④ Seattle ICPO: "$600 이상 계약 서면 필수 / double damages + 변호사비" → 확인 범위로 교체(2022-09-01, 시애틀에서 수행된 작업·연 합산 $600, 사전 공개·지급 시 공개, 30일, 보복금지, OLS 조사; **배액·변호사비는 확인 못 해 삭제**). 셀프스토리지 박스(무관) 삭제.
- **연쇄 정정**: Oregon 비교표·문단(WA "기본이율 없음"·"WA 한도의 2배" 허위, CA 행), Idaho("이웃 중 최고 기본이율" → WA와 12% 동률), Montana·Kansas·Nebraska·Utah의 CO/WA 행, 허브 표·카드(WA·CO·MA), 위젯(negotiate MA/WA/CO r, daily WA/CO, suing WA note — LLC $5,000).
- **교훈 누적**: 감사 16개 중 **16개 모두** 오류/누락. 이번 신유형: **③ 이웃 주 비교표가 오류를 복제**(WA "기본이율 없음"이 5개 페이지에 퍼져 있었다). 감사할 때 해당 주를 언급하는 **다른 주 페이지의 비교표까지 grep**할 것(`<tr><td>주이름</td>`).

**2-b. 같은 날 오후 추가 — SC·IA 감사 (도구 한도 해제 후)**
- **South Carolina**: 오류는 경미(수수료 "$80 + $40 송달" → 근거 약해 완화). **빠진 법리 2개 추가**: ① B2B 서면 이율 상한 없음(소비자는 Consumer Protection Code) + 연체료 계산 예시 H2(Bing `how to calculate late fees interest and penalties in south carolina`, `1 percent monthly` 직답) ② **주 기관 § 11-35-45: 30 근무일 경과 후 연 15% 이내 지연가산**(고등교육기관은 인보이스에 고지 필요). 건설 § 29-6-50 고지 요건 문구 정확화. FAQ +2.
- **Iowa**: 기존 법리(§535.2 변동 상한·사업목적 면제)는 **원문 확인 결과 맞음** + 법인 차주 면제 추가. 정정: "clerk가 등기우편 송달 무료" → 우편료 원고 부담, 판결이자 "6.5–7%" → §535.3 1년 국채+2%p 월 고시, **비교표 Missouri "10년(open account)" → 10년은 서면 지급약속, open account는 5년**, Wisconsin "18% if written / varies" → 5% / $10,000. "사업자가 연체료 청구 가능한가" H2+FAQ(Bing 3개 쿼리 직답).

**2-c. 같은 날 추가 — KY·OR 감사 + Seattle 구제수단 확인**
- **Kentucky — 중대 오류**: 본문이 "$15,000 이하는 19%까지라 1.5%/월 안전"이라고 결론 → **틀림. KRS 360.010(1)(a)는 19%와 '90일 CP 할인율+4%p' 중 낮은 쪽**(통상 8~9%대) → 18%가 초과될 수 있음(위젯은 이미 m 0.6으로 맞아 있었고 본문만 반대였다). **KRS 360.025: 법인은 usury 항변 불가** → 법인 고객이면 1.5% 안전, 개인·LLC·$15,000 이하면 0.6~0.7%/월 + 정액 연체료로 재작성. "1976년 이후 불변" 삭제(미확인), "IL보다 긴 시효" → 동일 10년, 판결이자 "2018 인하" 연도 삭제. FAQ +1.
- **Oregon**: **빠진 핵심 법리 ORS 20.082 — $10,000 이하 계약 청구 + 계약에 변호사비 조항 없음 → 승소자 변호사비, 원고는 제소 20일 전 서면 독촉 필요**(H2 신설, suing 위젯 OR note). **ORS 82.010(3) 대출 $50,000 이하 상한(12% 또는 할인율+5 중 큰 쪽, 위반 시 이자 전부 몰수)** — 일반 인보이스는 대출 아님, 분할상환 약정 전환 시 주의. 정정: "변호사 제한은 거의 오레곤만" 과장 수정, "SB 484로 $20,000 인상 예정" 미확인 삭제 → 배심재판 이관권($750 초과, ORS 46.455) 박스로 교체, 수수료 "$37–50" 삭제, 상소 불가 ORS 46.485(4) 확인. FAQ +2.
- **Seattle ICPO**: Lasher 확인 — **liquidated damages 최대 미지급액 2배(계약으로 포기 불가), 민사벌·과태료, 사적 소권 있음.** WA 페이지 반영. (사적 소송 변호사비는 여전히 미확인 → 쓰지 않음.)
- 연쇄: 허브 KY 행·카드, OR 카드, WV KY 행, Idaho OR 행, negotiate OR r, daily KY/OR note.

**3. 신규 없음 (의도적)** — 신규 sell-overdue는 1주 만에 GA 진입(판정은 11-23~30). Bing 쿼리 대부분이 감사 대상 기존 페이지에 붙어 있어 감사 EV가 신규보다 크다고 판단. 확장 전략 유지(감사 종료 후 HI·SD·ND·AK·VT·WY).

### 2026-11-16 세션 — 감사 5차(VA·MO·LA·AR·NM) + 대량 탈색인 대응(이메일 템플릿·온보딩)

**1. 데이터 (전주 대비)**
- **GSC 3개월 클릭 50 → 60, 노출 8,618 → 9,038.** NY 10(8.59위), kill fee 계산기 9(11.58위), CA 8, retainer 8, DE 3, **OH 2**(감사 후 2주 연속 클릭), IN 2, VA 1.
- **Bing 페이지 노출 830 → 881, 클릭 43 유지.** tax guide 198노출로 1위 페이지(클릭 1), `freelance taxes explained simply` 81노출 4.47위.
- **GA4 (10-19~11-15)**: MAU 108 → **126**(2주 연속 증가), google organic 26(세션 38), bing 22, direct 69. **tax guide GA 조회 1 → 9**(10-05 meta 재작성 효과가 GA에서 처음 뚜렷). sell-overdue 2조회. 신규 리퍼럴 twelve.tools·foundrlist·newtool.site(디렉터리 — 우리가 한 작업 아님).
- **Coverage — 대량 탈색인(중요)**: **크롤링됨-미색인 8 → 24**. 신규 16건 = 이메일 템플릿 14개(전부 최종 크롤 06-25~06-29) + `freelance-client-onboarding-checklist`·`how-to-create-a-freelance-portfolio`·`how-to-send-a-freelance-quote`. **6월 크롤 상태(템플릿 1개 + 일반 팁, ~580단어, 타 사이트와 대동소이)로 재평가돼 빠진 것** — 09-22에 보강한 sending-scope-of-work도 6월 크롤본 기준이라 같이 빠짐. 발견됨-미색인 11 → 14(+sell-overdue, project-management-tips·contract-generator는 크롤됨→발견됨으로 이동).
- **제휴 → 구간 A 유지**(MAU 126).

**2. 감사 5차 — VA·MO·LA·AR·NM (전부 정정 또는 핵심 누락)**
- **Virginia**: 오류는 없었으나 **이자 상한 법리 누락** → § 6.2-303 대출 12%, **§ 6.2-308 법인·LLC usury 항변 불가, § 6.2-317 $5,000 이상 사업목적 대출 항변 불가, § 6.2-311 용역 판매자 할부신용 약정이율**(Va. LIS 원문 확인). H2 + FAQ 2(Bing "service company flat or percentage late fee"(1위), "vendor charge interest"). 시효 5년/3년(§ 8.01-246) 추가.
- **Missouri**: **시효 "서면계약 5년(§516.120)" → 틀림. 서면 지급약속은 10년(§ 516.110(1), Hughes Development v. Omega Realty, 951 S.W.2d 615 (Mo. 1997))**, open account·구두 5년. **§ 408.035: 법인·파트너십·LLC·사업목적 신용은 서면으로 어떤 이율·수수료도 가능** H2(Bing "does missouri regulate invoice late fees" 클릭 쿼리 직답). "8개 주와 접경, 최다" → 테네시와 동률. FAQ 2.
- **Louisiana**: **판결이자 2026 "8.50%" → 7.50%**. **시효 "서면계약 10년" → 용역 보수 청구는 art. 3494 3년이 적용되는 경우가 많음**으로 정정. **빠진 핵심 법리: La. R.S. 9:2781 open account — 정확한 서면 독촉 후 30일 미지급 시 변호사비** H2 + suing 위젯 LA note + 허브 카드. 9:3509(사업목적 대출 상한 초과 허용) 단서 추가. "City Court ~$35,000"·no-appeal 조문번호(미확인) 일반화. FAQ 2.
- **Arkansas**: "미주리 한도의 절반" ↔ 실제 동일($5,000) **자기모순 정정**. 판결이자 근거 **Ark. Const. art. 19 §13(Amendment 89로 폐지) → Ark. Code § 16-65-114**. 소액 변호사 금지 조문(§16-17-606, 미확인) 삭제. "서비스 연체료 법정 한도" H2(정액 연체료도 17%에 산입될 수 있음).
- **New Mexico**: "텍사스·오클라호마 6%의 3~9배" → **2.5배**(산수 오류), "애리조나 $3,500 시리즈 최저" → 삭제(KY·RI $2,500). 수수료 수치 삭제. "소상공인 연체료 부과 가능?" H2 + FAQ(Bing 쿼리 2개).
- 위젯: negotiate MO r, daily MO/VA note, suing LA note. 허브 카드 LA·MO.

**3. 탈색인 대응 — Bing 수요·수익 축(결제) 페이지부터 보강 (템플릿 10개 + 온보딩)**
- **sending-contract / deadline-extension-request / sending-nda**: 각 **상황별 변형 5개 + "무엇을 쓸지" 체크리스트 H2 + FAQ 2 + FAQPage 스키마 신설**, title/description 재작성. 변형은 전부 실제 Bing 쿼리에서 뽑음(예: NDA — 데모 후 덱 공유 전, Ariba/Coupa/Jaggaer/Ivalua 공급사 포털 RFP 전, 고객 NDA 검토 중 회신, redline 반송, 서명권자 문의 / 기한연장 — 테스트 이슈, 고객 지연, 계약상 공식 연장, 주말 발송, 부분 납품).
- **quote-email / invoice-email / invoice-follow-up / final-payment-demand / project-proposal-email / late-payment-notice**: 같은 패턴(변형 1~4개 + 체크리스트 + FAQ + 스키마). 결제 축 템플릿끼리 단계별로 상호 링크(리마인더 일정 → late notice → final demand), final demand에 주별 변호사비 statute 버전.
- **declining-project**: 발주자 측 변형("프리랜서/에이전시 제안 거절", Bing 1위 쿼리) + FAQ.
- **freelance-client-onboarding-checklist**(Bing 19노출): 온보딩 질문 6개, **미지급의 실제 원인인 AP 체크리스트(벤더 등록·W-9·PO·인보이스 포털·결제조건)**, 직군별 추가 항목(디자인·개발·글·소셜 — "첫 소셜 고객 체크리스트" 쿼리), FAQ 3 + 스키마.
- **사이트 전체 버그 수정**: 24개 템플릿의 복사 버튼이 `Subject: SUBJECT: ...`로 복사됨(CSS uppercase를 innerText가 반영 → replace 실패). 또 `#templateBox` id 없는 5개 페이지에서 변형 버튼 오류 가능 → 전부 수정(Playwright로 34개 버튼 클릭·클립보드 검증).
- **sitemap**: lastmod 없던 16개 URL에 dateModified 기준 lastmod 추가(크롤 우선순위 신호).

**4. 신규 없음 (의도적)** — Google이 6월 크롤본 기준으로 얇은 페이지를 대량 정리 중. 지금 얇은 신규를 늘리면 같은 운명. **확장 전략은 유지**하되, 순서는 "탈색인 페이지 보강 → 신규" — 남은 6개 주(HI·SD·ND·AK·VT·WY)는 기존 주 페이지 수준(1차 출처 + 유리한 법리 H2)으로만 만들 것.

### 2026-11-23 세션 — 감사 6차(8개 주) + 50개 주 완성 + 허브의 "1.5%는 거의 모든 주에서 안전" 허위 정정

**1. 데이터 (전주 대비)**
- **GSC 3개월 클릭 60 → 65, 노출 9,038 → 8,906(감소 전환).** kill fee 계산기 11(11.79위), CA 10, NY 10, retainer 8, **OH 4**(감사 후 3주 연속 클릭), DE 3, IN 2. **일 노출이 11-12 166 → 11-21 59로 하락 추세.**
- **Bing 페이지 노출 881 → 891, 클릭 43 → 40.** common mistakes 203/30, tax guide 197/1, sending-nda 20노출 1클릭(11-16 보강 후 Bing은 상승).
- **GA4 (10-26~11-22)**: MAU 126 → **207이지만 direct 69 → 144 급증분**(11-20~22 일 신규 45·26·11, Singapore 25)으로 **자연 유입 아님(봇/리퍼러 스팸 추정)**. 판단에서 제외. google organic 28명(세션 42), bing 28(29).
- **Coverage — 탈색인이 재크롤 후에도 계속(중요)**: 크롤링됨-미색인 **24 → 32**. 신규 8건 중 7건이 **11-15~18에 Google이 재크롤한 뒤 색인 제외**: `email-templates/sending-nda`(11-16 보강 → 11-18 크롤 → 제외), `blog/how-to-set-your-freelance-hourly-rate`, `how-to-write-a-freelance-proposal`, `freelance-payment-terms-guide`, `freelance-service-tiers-scope`, **주 페이지 Michigan(10-26 감사)·Arkansas(11-16 감사 → 11-17 크롤 → 제외)**, Illinois(09-24). → **페이지 단위 보강만으로는 단기 회복이 안 됨. 사이트 단위 품질 재평가로 판단.** 색인 유지·클릭 발생 축은 주 페이지(CA·NY·OH·DE·IN·GA·WA·VA·NJ)·kill fee 계산기·retainer — 즉 **"결제/연체 법률 롱테일 + 계산기" 축만 Google이 인정**하고 일반 프리랜서 조언(시급·제안서·포트폴리오·결제조건 일반론)은 버리는 패턴.
- **진단: 주 페이지 상용구 중복은 원인이 아님** — 44개 주 페이지에서 5개 이상 페이지가 공유하는 문장(주 이름 정규화)은 단어 기준 **6%**뿐(가장 흔한 건 "Is there a free X late fee calculator?" FAQ 38개 페이지).
- **제휴 → 구간 A 유지**(자연 유입 기준 MAU ~60).

**2. 감사 6차 — IL·TN·NC·MD·OK·AL·NV·WV (대기열 2차 종료)**
- **Tennessee — 중대 오류**: "서면 정액 이율은 일반적으로 집행 / 1.5%/월 OK" → **틀림. Tenn. Code § 47-14-103(2): 서면계약은 formula rate(평균 prime + 4, 최대 24%) 상한 — 2026-10 TDFI 고시 11.00%** → 18%는 초과. 권장 0.9%/월로 전면 수정(미니계산기·위젯 m 0.9·daily cap 11). **"Anderson·Davidson·Hamilton·Knox 4개 카운티는 $15,000" → 허위(CTAS: 모든 카운티 $25,000)**. § 47-14-119 비소비자 준거법 선택 추가.
- **Illinois**: **법 조문 "820 ILCS 252" → 820 ILCS 193**(위젯은 맞았고 본문만 틀림). 구제수단을 원문(193/30)대로: 미지급 2배+변호사비, 서면계약 거부 $500, 보복 시 계약가액. **Interest Act 815 ILCS 205/4: 서면 9% 상한, 법인·사업 신용 예외** 추가. "공과금 1.5% 상한"·"2%/월도 가능" 삭제. **State Prompt Payment Act(30 ILCS 540): 승인 후 90일 → 월 1%** 추가. 적용범위 단정 문구 완화. FAQ +1.
- **Alabama**: **Ala. Code § 8-8-5 — $2,000 이상 대출·forbearance·신용판매는 어떤 이율도 합의 가능**, 미만은 8% 상한 → 1.5%는 $2,000 이상 인보이스만. 미니계산기 기본액 $2,500. FL 비교 "8%" → 7.87%. FAQ +1.
- **North Carolina**: § 24-1.1 — $25,000 이하 대출 16% 상한(분할상환 전환 시 주의) 추가. 이상한 TN 비교 문장 수정.
- **Maryland**: § 12-103(법인·$15,000 초과 상업대출 상한 없음), § 12-105(late charge는 이자 계산 제외), § 14-1315(소비자 계약 연체료 제한) 추가. "전국 최단 기한" 과장 완화, 수수료 "$11" 삭제(미확인).
- **Oklahoma**: 소액 "30일 내 de novo 항소" → 미확인으로 일반화. UCCC 14A § 3-605·Barnes v. Helfenbein(헌법 10% 배제) 근거 추가. 수수료 수치 삭제.
- **Nevada**: prime+2 "low double digits" → 약 9%. **압류 면제 "82%"는 주급 $770 이하만, 초과는 75%**로 정정. CA 비교 행 정정. 항소 "5 judicial days" 미확인 일반화.
- **West Virginia**: KY 비교 문장(상한 논리) 정정, "lowest in the series" → tied. ($20,000 상향 HB 2761은 확인됨.)
- 이웃 주 표: AR·KY·MS의 TN 행. 위젯 TN/IL/NC/MD/AL r·note. 허브 TN·AL 행·카드.

**3. 신규 — 남은 6개 주로 50개 주 완성 (확장 전략 유지)**
- `hawaii`(10% 기본, 비소비자 무제한/소비자 12%, **HRS § 607-14 계약소송 변호사비 판결액 25% 상한**, 소액 $5,000·항소 불가), `alaska`(10.5% 기본, **$25,000 이하 계약 상한 ≈10%**, 시효 3년, Civil Rule 82 부분 변호사비), `south-dakota`(**서면 이율 무제한 § 54-3-1.1 + 인보이스에만 적은 이율도 18%까지 유효 § 54-3-5 + 무기재 시 Category F 15%**, 소액 $12,000), `north-dakota`(6% 기본, **usury cap 9.393%(2026-11) — 법인·LLC·파트너십·$35,000 초과 면제**, **연체 위약금은 서명 문서 합의 필수**, **피고가 소액을 지방법원으로 이송 후 원고 승소 시 변호사비 의무**, 소액 $15,000), `vermont`(법정이율·판결이자 12%, § 46 법인·사업금융 예외, 소액 $10,000), `wyoming`(7% 기본, 판결 10%, 소액 $6,000·수수료 $10, 서면 10년/구두 8년).
- 각 주 차별화 = 그 주에서만 유효한 수단(HI 25% 변호사비, SD 인보이스 18%, ND 이송 시 변호사비)을 H2로. 일반 "free calculator" FAQ는 신규 페이지에서 제외(중복 축소).
- 8단계 체크리스트 완료: 위젯 5개(전부 50개 확인), 허브 표·카드, blog/index, sitemap, "44 states" → "all 50 states"(9개 파일), 경계·출력 테스트.
- **허브 정정(중요)**: "1.5%/월은 거의 모든 주에서 안전" → **허위**. AR 17%·LA 12%·VT 12%·TN 11%·MN 8%·KY/AK/ND(소액·비사업자) 등 약 12개 주에서 초과, GA·FL·TX는 정확히 18%라고 명시.

**4. 판정 일정** — 11-16 보강분(템플릿 10·온보딩) + 이번 감사 8개 + 신규 6개 주: **12-07~14**에 GSC 커버리지(최종 크롤 날짜와 색인 복귀)로. 신규 주 페이지는 9월 이후 전부 "발견됨-미색인"이라 Google보다 Bing/GA로 먼저 볼 것.

### 2026-12-01 세션 — 첫 재색인 신호 + 탈색인 블로그·템플릿 보강

**1. 데이터 (전주 대비)**
- **GSC 3개월 클릭 65 → 71, 노출 8,906 → 8,750.** 일 노출은 11-21 59 → 11-27 141로 회복. kill fee 계산기 12(566노출, 11.74위 — 노출 최대), NY 11, CA 10, retainer 9, **OH 5**(4주 연속), DE 3, IN·GA 2.
- **첫 재색인 신호(중요)**: `email-templates/sending-nda`가 크롤링됨-미색인 목록에서 **빠졌고 GSC 139노출 7.32위**. 11-16 보강 → 11-18 재크롤 → 재색인. **"보강 + 재크롤 = 색인 복귀"가 처음 확인됨.** `blog/how-to-set-your-freelance-hourly-rate`도 목록에서 빠짐.
- **Coverage**: 크롤링됨-미색인 32 → **33**. 새로 빠진 것: `freelance-work-life-balance`(07-21 크롤), **주 페이지 KY(07-20)·WA(07-16)·MN(07-16)·PA(07-11)** — 전부 **7월 크롤본 기준**이라 10~11월 감사 내용은 아직 Google이 못 봄(sitemap lastmod는 최신). 발견됨-미색인 13 → 15(onboarding-checklist·contract-red-flags가 '크롤됨'에서 '발견됨'으로 이동 — 의미 불명, 관찰만). 신규 6개 주는 아직 어느 목록에도 없음.
- **Bing 페이지 노출 891 → 927, 클릭 40 → 41.** sending-nda 21노출 1클릭.
- **GA4 (11-02~11-29)**: MAU 286이지만 **direct 222(봇 추정, Singapore 33)** 제외 시 google 29(세션 41)·bing 27. Invoice Generator 64조회는 direct 유입 동반 — 판단 제외. **제휴 → 구간 A 유지.**

**2. 탈색인 페이지 보강 (수익 축 우선)**
- `how-to-handle-late-payments-as-a-freelancer` → **"Day-by-Day Plan + State Law Levers"로 재구성**: 독촉 달력 표(−3/0/+7/+14/+30/+45일 → 해당 템플릿 링크), **주법 레버 4종**(배액배상 freelancer law: NY·IL·CA + Minneapolis·Seattle·Columbus / demand letter로 변호사비: TX·LA·MS·OR / 자동 변호사비: ID·HI·AK·ND 이송 / 1.5%가 초과되는 주: AR·LA·VT·TN·MN·KY·AK·ND, 18% 정확히: GA·FL·TX / 인보이스만 기재 이율: OH·ND 불가, SD 18%까지 유효) — 주 시리즈 22개 페이지로 링크. FAQ 4 + 스키마. **flex 레이아웃에서 표가 article-wrap을 568px로 밀어내는 버그 발견 → `.article-wrap{width:100%;min-width:0}` 추가로 해결**(다른 구형 블로그에 표를 넣을 때도 같은 처리 필요).
- `how-to-write-a-freelance-nda`: 고객 NDA에서 반박할 조항 6개 + 대체 문구(숨은 non-compete, 무제한 정의, 영구 기한, IP 양도 끼워넣기, 일방 구제, 포트폴리오 예외), effective date(Bing 쿼리), sending-nda 템플릿 연결. FAQ 4.
- `how-to-send-a-freelance-quote`: fixed vs capped vs estimate(Bing "written fee quote, fixed or capped"), 유효기간·후속 연락 일정, 결제조건은 견적서에도. FAQ 3.
- `how-to-get-freelance-retainer-clients`: 일시중지·변경·해지 조항(Bing "pause campaign without paying full retainer"), 첫 리테이너 고객 찾는 곳(Bing "small web studios first 10 retainer clients"), 기존 FAQ 6개에 스키마 신설(+2).
- `freelance-payment-terms-guide`: **법이 정하는 30일 기본 지급기한**(NY·IL·CA·Seattle·Minneapolis·Columbus), **정부기관 지급 시계**(CO 45일 월1%·WA 30일 월1%·OH 30일 7%·SC 30근무일 15%·IL 90일 월1%). FAQ +2, 스키마 신설.
- `freelance-contract-red-flags`: 돈 새는 결제 조항(pay-when-paid, 만족 시 지급, 연체료 포기, set-off, 준거법). FAQ 3 + 스키마.
- 템플릿 `out-of-office`(Bing 1위 쿼리 2개), `ending-client-relationship`(Bing "offer phone call handover") + `new-client-welcome`(AP·청구정보 수집 버전)·`project-kickoff`(콜 안건·리캡)·`testimonial-request`·`referral-request`·`cold-outreach`: 변형 3~4개씩 + 체크리스트 + FAQ 스키마. **탈색인 목록의 템플릿 전부 보강 완료.**
- Bing 쿼리 직답 FAQ: IN("does indiana have a freelance worker protection act" 5노출), NC("is 8% interest legal in NC"), CO("enforceable late fee clause").

**3. 신규·감사 없음 (의도적)** — 50개 주 완성 직후이고, 첫 재색인 신호가 "보강" 쪽에서 나와 이번 주는 탈색인 페이지 보강에 집중. 초기 작성 주 10개(KS·MS·ID·NE·NH·ME·RI·MT·CT·UT)는 위젯 데이터 점검 결과 상한 논리가 1차 출처 기준으로 일관(MS 0.8·KS/NE/MT 1.25·CT 1.0) — 전체 재감사는 우선순위 낮춤.

### 2026-12-08 세션 — 탈색인 대기열 종료 + 가격 가이드 보강 + rush fee 템플릿 신규

**1. 데이터 (전주 대비)**
- **GSC 3개월 클릭 71 → 68, 노출 8,438 → 8,499.** 최근 주(11-29~12-05) **클릭 0**이지만 주 노출은 768 → 947로 증가(12-03 일 235). kill fee 계산기 12(749노출 11.33위), CA 10(621·8.15위), NY 9, retainer 8, OH 5. **`how-to-price-a-freelance-project` 576노출 10.71위 0클릭**(이번 보강 대상). Google AI식 질문 쿼리가 4~8위로 잡힘: "which invoicing apps support calculating late payment fees?"(19노출 4.4위), "if you receive a monthly retainer… suspend if you provide services outside the retainer"(22노출 5.1위), "how to estimate total project cost including freelancer.com fees?"(28노출 7.5위), "what protections exist for freelancers against non-payment?"(9노출 7.9위), "budgeting tips for freelancers"(41노출 4.4위).
- **Coverage**: 크롤링됨-미색인 33 → 33. **Michigan 빠짐(= 재색인, 11-17 크롤본. 10-26 감사 → 재크롤 → 복귀. sending-nda에 이은 두 번째 복귀 사례)**, **Texas 새로 들어옴(07-22 크롤본 — 10-19 감사 내용은 Google이 아직 못 봄)**. 발견됨-미색인 15 → 18: **신규 주 AK·ND·WY가 '발견됨'으로 처음 잡힘**(HI·SD·VT는 아직 어느 목록에도 없음). **11-16·12-01 보강분은 아직 재크롤 안 됨** — 템플릿 15개 최종 크롤 06-25, 블로그도 전부 보강 이전 날짜. 즉 보강 효과는 아직 판정 불가.
- **Bing 페이지 노출 927 → 953, 클릭 41 → 45.** common mistakes 222/34(1.13위), tax guide 215/2(5.14위), kill-fee-clause 48/1, sending-scope-of-work 41/0(2.2위), hourly-rate 39/0(4.0위), sending-nda 26/1. NY 3 → 8노출.
- **GA4 (11-10~12-07)**: MAU 368이지만 **direct 314(Singapore 83) = 봇 추정 지속**. organic: bing 30명, google 18명(세션 26). **제휴 → 구간 A 유지.**

**2. 보강 — 탈색인 대기열 블로그 4개(대기열 종료)**
- `how-to-write-a-freelance-proposal`: **Terms 섹션 6개 헤딩 + 샘플 문구**(Fee·Payment terms·Revisions·Cancellation·Confidentiality/portfolio·Validity/acceptance — Bing "quotation terms payment terms revisions confidentiality cancellation headings"), 제안서/견적/SOW/계약 비교표, **"서명된 제안서는 계약인가"**(offer·acceptance·definite terms — 단정 회피), 제안서 수정 요청 대응(Bing "responding to client request to revise proposal"). FAQ +3. title 변경.
- `freelance-service-tiers-scope`: **티어별 결제조건**(Basic 100% 선불 / Standard 50-50 / Premium 마일스톤) + 티어별 취소(kill fee) + **중간 업그레이드 = 차액 change order**. FAQ +2. 닫히지 않은 `<p>` 1개 수정.
- `how-to-create-a-freelance-portfolio`: **"고객 작업을 포트폴리오에 써도 되나"** — 17 U.S.C. § 101(work made for hire는 특정 범주 + 양측 서명 서면) / § 204(a)(양도는 서면), NDA 포트폴리오 예외 조항 문구, 익명 케이스스터디. 첫 고객 전 준비 체크리스트(계약·견적·인보이스 연결). FAQ 4 + 스키마 신설. title 변경.
- `freelance-work-life-balance`: **"계약서에 넣는 경계"** — 업무시간/응답시간·rush fee·휴가 통지 조항 문구, 피드백 기한·수정 횟수·리테이너 용량, "돈도 경계"(고정 급여·휴가를 요율에 반영·연체 대응·세금 적립). FAQ 4 + 스키마 신설. title 변경.

**3. 보강 — 노출 큰 색인 페이지**
- `how-to-price-a-freelance-project`(GSC 576노출 10.7위): **하이브리드(고정가+시간제)**(Bing "what does a fixed fee deliverable plus hourly rate mean" 1위), **rush fee 표(+20–25% / +50% / +75–100%, 관행이지 법정 아님)** + 고정가+주말 시간제 계산 예시, **플랫폼 수수료 역산 공식(net ÷ (1−fee))** — Freelancer.com 수수료는 **1차 출처(freelancer.com/feesandcharges, 2026-12 확인)**: 프리랜서 고정가 10% 또는 $5 중 큰 값·시간제 10% / 고객 고정가 3% 또는 $3·시간제 3%. Upwork는 수수료가 자주 바뀌어 수치 미기재(공식만). FAQ 5 + 스키마 신설. title/description 변경. **기존 `<p>` 미닫힘 수정, 두 번째 래퍼 div(inline style)에 width:100%·min-width:0 추가 — 안 하면 모바일 568px로 넘침.**
- `freelance-tax-guide-for-beginners`(Bing 215노출 5.1위): **"Freelance Income Tax Tips for Beginners: 10-Point Checklist"** 섹션(Bing "freelance income tax tips for beginners" 변형 다수). 수치는 기존 검증분만 사용(25–30%, $400, 4개 납부일, safe harbor 100/110%(AGI $150k), $5×300sqft, QBI 20% 영구화). FAQ +1, TOC 추가.
- 템플릿 5개(project-completion·project-update·proposal-follow-up·rate-increase·revision-request-response)에 **FAQPage 스키마 신설**(보이는 FAQ는 있었는데 스키마가 없었음), payment-received 스키마 질문 문자열 불일치 수정.

**4. 신규 — `email-templates/rush-fee.html` (공격적 확장 유지)**
- 근거: GSC "calculating total cost … flat project fees plus hourly rush"(8노출 7.4위), 가격 가이드 보강과 같은 축. **경쟁 확인**: "rush fee how much" 블로그는 포화(freelancermap·millo·solidgigs·memtime·clicktime), **템플릿 전용 페이지는 상위권에 없음**(solidgigs 스크립트 3개가 최대) → 템플릿 포맷으로 회피.
- 메인(두 날짜·두 가격) + 변형 5개(반발 대응 / 마감 직전 변경은 남은 작업에만 rush / 서면 확정 / 상습 rush 고객 → 리테이너·조기 브리프 / rush 거절). 요율 사다리, 체크리스트, 실수, FAQ 6. 전부 `copyTpl(this)`/`copyTemplate()` 구조, 복사 6개 모두 클릭 테스트 통과.
- 연결: templates index 카드(Proposals & Quotes), sitemap, quote-email·deadline-extension-request·가격 가이드·work-life 글에서 링크.

**5. Bing/Google 질문형 쿼리 직답 FAQ (각 주 페이지 기존 감사 내용에서만 도출)**
- GA("계약에 이자 없으면 1.5% 자동인가" → 아니오, § 7-4-16은 상한, 기본 7%), PA("서비스에 연체료 부과 가능?"), AZ("상한 법률·정액 연체료" → § 44-1201 + Dobson Bay 2017), MN("분할상환에 1.5%/월?" → forbearance라 8% 상한), CA("$50 정액 연체료 유효?" → § 1671(b)), NY("24% 합법?" → 법인 민사 usury 항변 불가, 형사 25%), IN("연체 시 이자 청구 가능?" → 8% 기본), retainer("범위 밖 요청 시 리테이너 중단?" → 아니오, change order), FIF 가이드("non-payment 보호 수단", "다른 주도 NY 따라했나").
- **정정**: GA meta description "18% annually … by default" → **허위**(기본은 7%, 18%는 § 7-4-16 상한) 수정. **AR·LA·AL의 계산기 FAQ가 "standard 1.5%"라고 적혀 있었는데 실제 계산기는 1.4%·1%·($2,000+만 1.5%)** → 문구 정정.
- **ND 12월 이율 갱신**: 9.393%(Nov) → **9.500%(Dec 2026, ND DFI 고시)** — ND 페이지 8곳, 허브 표·카드, negotiate 위젯 r, daily 위젯 cap 9.5, SD 비교표. **TN formula rate는 공식 발표 페이지에서 10-14 이후(11.00%) 확인 실패** → 변경 없음.

**6. 판정 일정**
- **12-15~22**: 템플릿 15개·블로그 11개(11-16·12-01·12-08 보강분)의 **최종 크롤 날짜가 바뀌는지**와 색인 복귀 수. 지금까지 복귀 2건(sending-nda, Michigan)은 둘 다 "보강/감사 → 재크롤 → 복귀" 순서였음.
- **12-22~29**: `how-to-price-a-freelance-project` title 변경 후 GSC 순위(10.7위)·CTR, 가격 쿼리 클릭 발생 여부.
- **2027-01-05 전후**: `rush-fee` 4주 판정(Bing 진입 우선).
- 도구 메모: 컨테이너가 교체되면 검증 스크립트가 사라짐 — 이번 세션은 `/home/claude/tools/`(lib.py: rep·add_faqs·set_faq_ld·set_dates·set_title_desc·sitemap_lastmod / val.py: JSON-LD·FAQ 개수·질문 일치·cta 규칙·태그 균형 / pw.py: Playwright 375px 넘침·JS 오류·CTA 색·복사 버튼 클립보드)로 재작성. 저장소에는 넣지 않음(Pages로 공개되므로).

### 2026-12-15 세션 — 탈락 대응 + 템플릿 보강 완결

**1. 데이터 (이번 주는 GSC 실적 zip 없음 — 커버리지·Bing·GA4만)**
- **Coverage**: 색인 생성됨 88 → **84**(12-08), 미색인 56 → 61. 크롤링됨-미색인 **33 → 38**: 새로 빠진 6개 = `freelance-rate-negotiation-guide`(09-14 크롤), `is-a-daily-late-fee-legal`(09-14), `is-it-worth-suing-a-client-unpaid-invoice`(09-14), AZ(09-27), NC(09-28), `email-templates/project-completion`(07-31). **전부 9월 이전 크롤본 기준 평가** — 이 페이지들의 10~12월 수정본은 Google이 아직 못 봄. **복귀 1개: `how-to-send-a-freelance-quote`(12-01 보강) — sending-nda·Michigan에 이은 세 번째**. 나머지 항목은 최종 크롤 날짜 변화 없음(11-16·12-01·12-08 보강분 대부분 미재크롤). 발견됨-미색인 18 그대로(rush-fee는 아직 어느 목록에도 없음).
- **GSC 요약표에 "크롤링됨 - 현재 색인이 생성되지 않음: 유효성 검사 시작됨"** 표시(발견됨은 "통과"). 사용자가 Search Console에서 수정 확인(유효성 검사)을 누른 것으로 보임 → **38개가 재크롤 대기열에 들어감. 보강분이 평가받을 계기.** (색인 요청 금지 원칙은 Claude가 하지 않는다는 뜻 — 사용자 조치는 기록만.)
- 노출(커버리지 차트 기준) 주간: 11-28~12-04 956 → 12-05~12-11 **744**. 색인 감소와 같이 움직임.
- **Bing 페이지 노출 953 → 928, 클릭 45 → 44(보합).** tax guide 215(4.9위로 소폭 상승), common mistakes 210/33, **sending-nda 26 → 44노출·2클릭(성장)** — 새 Bing 쿼리 10여 개가 "서명한 NDA 회신/서명본 요청/서명 후 자료 송부" 의도. rate-negotiation 28 → 18.
- **GA4 (11-17~12-14)**: MAU 398, direct 345(Singapore 105·Paris 15) = 봇 추정 지속. organic bing 29·google 14명, **t.co 리퍼럴 7명 신규**(출처 불명, 판단 보류). "Can You Sell an Overdue Invoice?" 조회 11 → 18(이탈률 1.0, 소스 미확인). **제휴 → 구간 A 유지.**

**2. 판단**
- 새로 빠진 6개 중 4개(AZ·NC·daily·worth-suing)는 **이미 11~12월에 감사·FAQ 보강을 마친 상태**라 추가 수정 없이 재크롤 대기(유효성 검사로 곧 재평가). 손대지 않은 2개(rate-negotiation, project-completion)만 보강.
- 같은 이유로 **아직 단일 버전이던 템플릿 5개도 선제 보강**(9월 이전 크롤본 탈락 패턴이 템플릿으로 번지기 전에).
- **신규 페이지는 이번 주 없음**: Bing 신규 수요(서명 NDA 회신)는 Google에 복귀한 `sending-nda`에 변형으로 흡수하는 게 분할보다 유리(카니발 방지, 복귀 페이지 강화). 30/60/90일 연체 시퀀스는 invoice-follow-up에 이미 있음. 확장 전략은 유지 — 재크롤 결과를 보고 다음 주 확장 대상 재선정.

**3. 보강 내역**
- 템플릿 6개 — 각 4~5개 변형 + 섹션 1개 + FAQ 2개 + title/description 변경, `copyTpl` 추가, FAQPage 재생성:
  - `project-completion`: 수락 기간(간주 수락) / 결제 후 원본 전달 / 무응답 후속 / 인계+지원 기간. 섹션 "Acceptance and Final Payment: What Your Contract Should Say". (Bing "when to send project completion email")
  - `payment-received`: 부분 결제 / 늦게 들어온 결제(연체료 면제 or 별도 청구) / 계약금 입금→착수 / 금액 불일치. 섹션 "Should You Send a Receipt When a Client Pays by Bank Transfer?" (Bing "should you send a receipt…money transfer", "payment finally received")
  - `project-update`: 마일스톤 완료+인보이스 / 일정 지연 / 고객 대기 / 범위 변경 요청. 섹션 "Project Status Update Email Format". (Bing "project status update email format")
  - `proposal-follow-up`: 가치 추가 / 유효기간 / 종료 / 타 업체 선정 후. 섹션 "A Simple Follow-Up Schedule".
  - `rate-increase`: 계약상 연례 인상 / 신규 프로젝트만 / 2주 전 리마인더 / 장기 고객 단계적 / 반발 대응. 섹션 "Put the Next Increase in the Contract Now". (Bing "freelance annual rate increase reminder email" 10위)
  - `revision-request-response`: 포함 횟수 초과 / 모호한 피드백 / 마지막 포함 라운드 / 방향 전환=신규 작업. 섹션 "Revision vs New Request".
- `sending-nda`: 변형 2개 추가("Returning your signed NDA", "Asking for the countersigned copy and sharing materials"). **Google 복귀 페이지라 title은 그대로 유지**(바이트 동일 확인).
- `freelance-rate-negotiation-guide`: "When the Budget Is Fixed, Negotiate the Terms"(할인 대신 요구할 6가지 표 — 계약금·Net 15·마일스톤·연체료/kill fee·수정 횟수·추천), "Replying to a Lowball Offer by Email"(스크립트), "Renegotiating After You've Agreed a Rate or a Range"(Bing "negotiate freelance contract day rate after agreed range"). FAQ +3. title/description 변경.
- **이로써 템플릿 25개 전부 변형 버전 + FAQPage 스키마 보유.** 검증: val.py 전부 OK, 복사 버튼 39개 클릭·클립보드 확인, 375px 넘침 없음.

**4. 판정 일정**
- **12-22**: 유효성 검사 진행 상황 — 38개 중 최종 크롤 날짜가 바뀐 수, 복귀 수. 특히 AZ·NC·daily·worth-suing(감사 완료분)이 재크롤 후 돌아오는지.
- **12-22~29**: 가격 가이드 title 변경 효과(이번 주 GSC 실적 없음 → 다음 실적 파일로 판정).
- **2027-01-05 전후**: rush-fee 4주 판정. 1월 첫 세션: FL(분기)·OH(연간)·ND(1월 고시) 이율 갱신, TN 최신 주간 발표 확인.

### 2026-12-21 세션 — 상업 의도 페이지 보강 (인보이스 소프트웨어·예산)

**1. 데이터**
- **Coverage: 12-15와 완전히 동일** — 크롤링됨-미색인 38, 발견됨-미색인 18, 최종 크롤 날짜 변화 0건. 차트도 12-08~12-18 38에서 평탄. **유효성 검사가 시작됐지만 아직 재크롤이 진행되지 않음.**
- **GSC 3개월 클릭 68 → 68, 노출 8,499 → 9,265.** 주간 클릭 12-06~12 1 → **12-13~19 7**(회복), 노출 767 → 820. kill-fee-calculator 749 → **990노출**(11.2위), sending-nda 151 → 213, Michigan 90 → 176(복귀 후 상승), budget guide 177 → 244(35 → 29위), hourly-rate 249 → 260(19.5 → 17.7위).
- 클릭이 보이는 쿼리: **"late fee software"(20노출 31위, 1클릭)** → invoicing-software 페이지. 같은 페이지로 가는 AI식 질문 쿼리가 3.9~5.2위: "which invoicing software includes late-fee settings and customizable overdue notices?", "…automatically add late fees…", "which invoicing apps support calculating late payment fees?". 신규 "which platforms automatically monitor unpaid invoices"(83위).
- "budgeting tips for freelancers" 51노출 **4.25위 0클릭**, "how to budgeting for freelancers" 14노출. "maryland late fee calculator" 56노출 19.6위, "new york late fee calculator" 35노출 16.2위, "self employed hourly rate calculator" 90노출 19.2위(24 → 19).
- **Bing 노출 928 → 909, 클릭 44 → 45.** sending-nda **44 → 72노출·3클릭**(계속 성장 — 서명 NDA 회신·레드라인 송부 쿼리 다수). tax guide 214/2(4.8위), common mistakes 205/34.
- **GA4 (11-23~12-20)**: MAU 373, direct 321(Singapore 111) 봇 추정. organic bing 27·google 13·duckduckgo 1, t.co 7. "Can You Sell an Overdue Invoice?" 23조회(계속 증가, 소스 미확인).

**2. 판단 (수익화 우선)**
- 구매 의도가 가장 높은 페이지 = `invoicing-software-automatic-late-fees`(소프트웨어 비교 → 향후 제휴의 핵심 착지 페이지). Google이 이 페이지를 "late-fee 설정 + overdue notice" 질문에 4~5위로 쓰고 있는데 **리마인더 기능은 비교표에 없었음** → 보강 1순위.
- `freelance-budget-planning-guide`는 4월 이후 손대지 않은 1,500단어 페이지인데 "budgeting tips" 4위 0클릭 → 제목·스니펫·"팁" 의도 미충족으로 판단, 보강.
- 신규 페이지는 이번 주 없음: 새 수요("late fee software", "auto reminders")는 위 페이지가 직접 받는 쿼리라 분할하면 카니발. 재크롤이 시작되지 않은 상태에서 미색인 페이지를 늘리는 것보다 색인된 상업 페이지 강화가 우선.

**3. 작업**
- `invoicing-software-automatic-late-fees`: **"Automatic Payment Reminders: All Ten Tools Compared" 표 신설 — 10개 도구 전부 공식 도움말로 확인(2026-12)**: FreshBooks(리마인더 3개, 전/후 일수, 고객별), QuickBooks Online(전후 최대 90일, 계정 전체 적용·특정 고객 제외 불가), Xero(기본 꺼짐, "sent" 처리된 인보이스만), Wave(14/7/3일 전·당일·3/7/14일 후, 온라인 결제 또는 Pro 필요, 반복 인보이스 제외), Zoho Invoice 무료(기본 3개, 만기일 또는 예상 지급일 기준), Stripe(일회성 인보이스 미지급 리마인더 설정), PayPal(설정 → Automatic Reminders), Bonsai(전 인보이스 기본 켜짐), HoneyBook(기본 켜짐, 계약 서명·결제된 프로젝트만), Invoice Ninja(최대 3개, 리마인더별 late fee 금액). "둘 다 되는 도구 = FreshBooks·QBO·Invoice Ninja·Bonsai·HoneyBook" 정리, 수동 결제 기록 도구의 오발송 주의, invoice-follow-up 템플릿 연결. FAQ +2. **title을 "Late Fee Software: …"로 변경**(쿼리 "late fee software" 31위 대응), description 변경.
- `freelance-budget-planning-guide`: **"Freelance Budgeting Tips: A 10-Point Checklist"**(세금 가이드·결제조건·연체 대응·예산 플래너 연결), **"Worked Example: A $2,500 Month"**(기존 $8,000 예시와 같은 $4,500 급여 기준: 세금 $700, 부족분 $2,700 비상금에서 인출), FAQ 4 + 스키마 신설, title/description 변경. 두 번째 래퍼 div에 width:100%·min-width:0 추가(데스크톱 폭 672px 일치 확인).

**4. 다음**
- **12-28**: 재크롤 진행 여부(38개 최종 크롤 날짜), invoicing-software 제목 변경 후 "late fee software" 순위, budget guide CTR.
- 애드센스 복원 여부는 사용자 결정 대기(위 수익화 정책 참고). 요청 없으면 손대지 않음.

### 2026-12-28 세션 — 주별 계산기 고도화 + 분할상환 계산기 신규 + 2027년 전환

**1. 데이터**
- **Coverage: 크롤링됨-미색인 37 → 34. AZ·KY·NC 빠짐(= 색인 복귀)**. 셋 다 10~12월에 감사·보강한 페이지로, 복귀 누적 6건(sending-nda, MI, send-quote, AZ, KY, NC). 새로 빠진 페이지 0. 발견됨-미색인 17 → 16(MS 빠짐). 나머지 34개는 최종 크롤 날짜 변화 없음 → 아직 보강 전 버전으로 평가된 상태. (12-21 기록의 "38·18"은 헤더 포함 행수 차이, 실제 URL 수는 37·17.)
- **GSC 3개월 클릭 68 → 62, 노출 9,265 → 9,421.** 주간 12-13~19 7클릭/820 → **12-20~26 2클릭/582**(크리스마스 주간). kill-fee-calculator 1,057노출 11.3위(클릭 9).
- **"{주} late fee calculator" 쿼리가 계속 성장**: IN 73 → 90노출(23.7 → 21.5위), MD 56 → 62(18.3위), GA 52 → 57(21.8위), NY 35(16.2위). 합계 약 244노출 0클릭 → 이번 주 1순위 근거.
- "budgeting tips for freelancers" 55노출 4.5위 0클릭, "late fee software" 31위 변화 없음(12-21 수정본 미재크롤로 추정).
- **Bing 노출 909 → 878, 클릭 45 → 43.** sending-nda 72 → 81(3클릭), kill-fee-clause 2클릭.
- **GA4 (11-30~12-27)**: MAU 405, direct 357(Singapore 170) 봇 추정. organic bing 27·google 10·duckduckgo 1. **제휴 → 구간 A 유지.**

**2. 주별 계산기 고도화 (50개 전부)**
- 공용 파일 2개 신설: **`state-rules.js`**(50개 주 상한·근거, `window.GST_STATES`) + **`late-fee-calc.js`**(계산 로직). 각 주 페이지는 `<div id="miniCalc" data-state="XX">` 정적 HTML만 가짐. 기능: 만기일/기준일 ↔ 연체일수 동기화, 정액 연체료, **주 상한 초과 경고**, 인보이스에 붙일 문장 복사.
- **계산기가 없던 6개 주(CA·CO·MI·NJ·OH·TX)에 신설.** title은 클릭 자산이라 그대로 둠.
- KY 계산기 기본값이 1.5%로 본문 감사 결과(0.6~0.7%)와 어긋나 있어 0.65%로 정정. AL 기본 금액 $2,500(1.5% 허용 구간).
- **이율 갱신 시 `state-rules.js`도 같이 고칠 것**(TN·ND·KY cap). 값은 daily 위젯 데이터에서 생성했고 KY·AK·AL·VA·MS만 별도 규칙(over/under/flat). `pcap`/`pnote`는 분할상환(forbearance)용.

**3. 신규 도구 — `payment-plan-calculator.html`**
- 근거: Bing "in minnesota for four months can i do 1.5% intrest since my client cant pay me so im offereing her a plan". 중복 확인: 분할상환 전용 페이지·템플릿 없었음(MN FAQ, OR 문단뿐).
- 경쟁: Bonsai·PayRequest·ustax.tools·Business in a Box 등 **합의서 양식은 포화**. 확인한 상위 결과에 **주별 이자 상한 점검을 붙인 것은 없음** → 그 점이 차별화. 일정표 + 주 상한 체크 + 합의서 문구 + 이메일 복사. 기본값 이자 0%.
- 연결: nav.js(Payment Plan), sitemap, 허브 카드, 연체 대응 가이드 일정표(+21–30일), 템플릿 3개, CA·MN·OR 페이지.

**4. 2027년 갱신 (1차 출처)**
- **FL 7.81%**(2027-01-01, FL CFO 2026-12-10 메모), **OH 2027년 7%**(Tax Commissioner 2026-10-15), **TN 11.25%**(TDFI 2026-12-22; prime 7.25%). 연준 12-09 인상으로 discount rate 4.25% → KY 상한 8.25%.
- **`freelance-quarterly-tax-deadlines-penalty`를 2027년판으로 전환**: 2027 납부일(4-15·6-15·9-15·2028-01-18) + 2026 마지막 2027-01-15, **IRS 이율 2027 Q1 8%**(Rev. Rul. 2026-25), 계산기에 과세연도 선택·분기별 이율 반영. title/desc 변경.
- 세금 가이드 표 2027년으로 갱신(기존 **"June 16, 2026" 오류** 정정 — 실제 6-15), common-mistakes 날짜·이율 갱신.

**5. 정정**
- **CA usury 근거 오류**: "법인 고객이면 usury 적용 안 됨" → 틀림. Cal. Const. art. XV § 1은 법인 여부와 무관하게 **대출·forbearance**에 적용(비소비자: 10% 또는 SF Fed+5 중 높은 쪽)되고, 일반 용역 인보이스는 credit sale이라 대상이 아님(Ghirardo v. Antonioli, 1994). CA 본문·FAQ, 허브, negotiate 표·위젯, daily 위젯, OR 비교 문단, blog index 정정. 1.5%/월 권장 결론은 동일.
- **템플릿 13개의 `copyTpl`이 여전히 "Subject: SUBJECT: …"를 복사**하던 버그 수정(11월 수정이 메인 버튼에만 적용됐음). 25개 템플릿 전 버튼 재검증.

**6. 다음**
- **2027-01-04**: 34개 재크롤·복귀 수. ND 2027-01 이율(미고시 상태였음; ND 페이지·허브·위젯 2개·SD 비교표·`state-rules.js`), NV prime(2027-01-01 고시), TN 주간 이율.
- **01-05 전후** rush-fee 4주 판정. **01-18~25**: "{주} late fee calculator" 순위·클릭(계산기 고도화 효과), payment-plan-calculator Bing 진입.
- FL 다음 고시는 2027-04-01분(3월).

---

## 다음 세션 시작할 때 체크리스트

1. 사용자가 새 토큰 주면 → clone 또는 `remote set-url` + `git pull origin main`
2. **이 handover.md를 가장 먼저 읽는다.**
3. GSC 데이터 받으면 → 노출 있는데 매칭 페이지 없는 키워드부터 확인 (신규 제작 여부 판단 기준). 신규 검토 시 웹 검색으로 경쟁강도 확인 필수.
4. 매칭 페이지는 있는데 순위가 낮으면 → 보강 (내부링크, FAQ 스키마, 실제 콘텐츠 결함(제목 약속과 본문 불일치 등), 신선도 신호 순으로 점검). GSC 노출량 기준으로 우선순위 정렬.
5. 수정 후 항상: 파싱/스키마/JS/XML 검증 → commit → push → `commits/main`으로 반영 확인 → 사용자에게 URL 직접 링크로 보고
6. **작업 끝나면 이 handover.md를 그날 작업 내용으로 갱신해서 같이 push.** (다음 세션이 새 채팅이라는 전제로 작성할 것 — 이전 대화 맥락 없이도 이해 가능해야 함)
7. **사용자 승인 없이 먼저 진행하지 말 것.** 다만 (2026-07-14 사용자가 명시적으로 지적함) 같은 작업 축에서 이미 방향을 확정했으면 — 예: "차별화/틈새전략으로 최대한 해라"처럼 명시적으로 전권을 준 경우 — 그 이후 유사한 개별 작업(예: 18개 툴 각각에 자동저장 적용)마다 다시 확인받지 말고 계속 진행할 것. 매번 재확인은 사용자를 짜증나게 함. **새로운 종류/방향의 작업으로 넘어갈 때만** 승인을 구하면 됨.

## 현재 열려있는 이슈 (다음에 확인할 것)

- **(2026-12-15 갱신) Google 탈색인**: 크롤링됨-미색인 38(9월 크롤본 6개 신규 탈락, quote 가이드 복귀). **유효성 검사 시작됨** — 12-22에 재크롤 날짜 변화·복귀 수 판정. 템플릿 25개·탈락 블로그 전부 보강 완료 상태라, 다음 주부터는 재크롤 결과를 보며 신규 확장 비중을 다시 높일 것.
- **(2026-12-08 갱신) Google 탈색인**: 크롤링됨-미색인 33(MI 복귀, TX 신규). 복귀 2건(sending-nda·Michigan) 모두 재크롤 후. **12-15~22에 보강분 26개의 최종 크롤 날짜 변화와 복귀 수를 셀 것.** 탈색인 보강 대기열은 12-08로 **종료**(템플릿 17·블로그 11). 다음은 재크롤 대기이므로, 다음 주 작업은 신규 확장·노출 큰 색인 페이지 보강 쪽으로 무게를 둘 것. 일반 조언 블로그가 재크롤 후에도 빠지면 병합·재작성 안을 사용자에게 제안(삭제·noindex는 승인 없이 금지).
- **(2026-12-08) 정기 갱신**: ND usury 2026-12 = 9.500%(다음: 2027-01 고시 확인, 5곳 — ND 페이지·허브 표/카드·negotiate 위젯·daily 위젯 cap·SD 비교표). TN formula rate는 11.00%(10-14 확인) 유지 중 — tn.gov/tdfi 뉴스에서 최신 주간 발표 확인. **FL(2027-01-01 분기)·OH(2027 연간)는 1월 첫 세션에 갱신.**
- **(2026-11-23 → 12-01 갱신) Google 탈색인**: 33건이지만 **sending-nda가 보강 후 재색인됨(첫 사례)**. 12-07~14에 11-16·12-01 보강분의 최종 크롤 날짜 변화와 색인 복귀 수를 셀 것. 일반 조언 블로그가 계속 빠지면 '결제/연체/계약 실무' 축으로 병합·재작성하는 안을 사용자에게 제안(삭제·noindex는 승인 없이 금지).
- **(2026-11-23) 분기/주간 갱신 항목 추가**: TN formula rate(주간, 2026-10 11.00%) — TN 페이지·허브·위젯(m 0.9, daily cap 11)·AR/KY/MS 비교표. ND usury rate(월간, 2026-11 9.393%) — ND 페이지·허브·위젯(m 0.75, cap 9.4). FL(분기)·OH(연간)는 기존 항목.
- **(2026-11-23) GA4 direct 급증(11-20~22) = 봇 추정** — MAU 판단 시 direct 제외하고 organic(google+bing+duckduckgo)만 볼 것.
- **(2026-12-01 갱신) 탈색인 보강 현황**: 완료 — 템플릿 12개(sending-contract·deadline-extension·sending-nda·declining-project·quote-email·invoice-email·invoice-follow-up·final-payment-demand·project-proposal-email·late-payment-notice·out-of-office·ending-client-relationship), 블로그 7개(onboarding-checklist·handle-late-payments·freelance-nda·send-quote·retainer-clients·payment-terms-guide·contract-red-flags). **템플릿 17개 전부 완료**(12-01에 new-client-welcome·project-kickoff·testimonial-request·referral-request·cold-outreach 추가). **남은 대기열**: 블로그 `how-to-create-a-freelance-portfolio`·`freelance-work-life-balance`·`how-to-write-a-freelance-proposal`·`freelance-service-tiers-scope`(수익 축과 멀어 후순위). **보강 패턴은 유효(sending-nda 재색인으로 확인)**: 실제 Bing 쿼리 기반 변형 + 체크리스트 + FAQ 스키마 + title/description, 블로그는 주 시리즈 데이터(주법 레버)를 연결해 차별화.
- **(2026-11-16) 템플릿 복사 버튼은 이제 `copyTpl(btn)`(변형용) + `copyTemplate()`(메인, `templateContent`의 closest로 버튼 탐색)** 구조. 새 템플릿 페이지를 만들 때 `replace('Subject:'...)` 같은 대소문자 의존 코드를 쓰지 말 것(.subject-line span이 CSS uppercase).
- **(2026-11-09) 감사 효과 첫 신호**: Ohio가 11-02 감사 직후 첫 클릭. 11-16~23에 OH·FL·MN·MA·CO·WA의 GSC 순위/클릭 변화를 같이 볼 것(감사가 '품질 신호'로 작동하는지 — 크롤링됨-미색인 8건이 줄어드는지도).
- **(2026-11-02) 판정 대기**: ① `sell-overdue-invoice-collection-agency-factoring`(11-02) → 11-23~30에 Bing/GA 진입 확인 ② FL·OH·MN 감사 정정분 → Ohio(GSC 273노출 8.8위 0클릭)가 클릭을 받기 시작하는지 ③ tax guide Bing 첫 클릭이 지속되는지(지속되면 meta 재작성 방식을 다른 Bing 0클릭 페이지 — `freelance-rate-negotiation-guide` 32노출 4.4위, `sending-scope-of-work` 41노출 2.3위 — 에 적용).
- **(2026-11-02) 분기 갱신 항목 추가**: **Florida 법정이율(§ 55.03)이 분기마다 바뀜** — 현재 7.87%(2026-10-01). 2027-01-01 고시 후 FL 페이지 본문, 허브 표·카드, Alabama 비교표 3곳 갱신. **Ohio 2027년 법정이율**(ORC 5703.47, 매년 10월 고시)도 1월에 OH 페이지·허브·WV 비교표·negotiate 위젯 갱신.
- **(2026-11-02) 사이트 존속 체크포인트 제안(10-13) 사용자 미응답**: 2027-01 기준 Google organic 월 100 / GSC 월 100클릭 / 수익 경로 1개 — 사용자 동의 전까지 전략 변경 없이 진행.
- **(2026-10-12, 최우선) 구형 주 페이지 사실 감사(audit) — 매주 클릭 순으로 4~5개씩.** 7월 이전에 1차 출처 없이 쓴 주 페이지에서 이번 주에만 오류 5종이 나왔다(NJ 가공 법률, NJ 소액 한도, IL triple 잔존, MO 판결이자, VA 조문). 각 페이지에서 **① 프리랜서 보호법 존재 여부 ② 소액소송 한도 ③ 기본이율·상한 ④ 소멸시효 ⑤ 판결이자 ⑥ 조문 번호**를 1차 출처로 대조. **대기열(GSC 클릭 순)**: ~~NY → CA → DE → TX~~(10-19) → ~~GA·MI·WI·IN·AZ·PA~~(10-26) → ~~OH·FL·MN~~(11-02) → ~~MA·CO·WA·SC·IA·KY·OR~~(11-09) → ~~VA·MO·LA·AR·NM~~(11-16) → ~~TN·MD·NV·OK·AL·NC·WV·IL~~(11-23) → **2차 대기열 종료. 남은 미감사: 작성 시 검증한 신규군(KS·MS·ID·NE·NH·ME·RI·MT·CT·UT)을 6항목 재점검 — 특히 TN 사례처럼 '서면 상한' 논리 오류 여부** → 나머지(TN·MO·MD·NV·NM·OK·AL·LA·AR·NC·WV·VA·IL 전체 항목). **완료**: IL·TN·NC·MD·OK·AL·NV·WV(11-23), VA·MO·LA·AR·NM(11-16), MA·CO·WA·SC·IA·KY·OR(11-09, + 이웃 주 비교표 전수), OH·FL·MN(11-02, 6항목 + 도시 조례 + 판례 실재), GA·MI·WI·IN·AZ·PA(10-26), NY·CA·DE·TX(10-19, 6항목 전체), NJ·IL·MO·VA(10-12, 단 IL·MO·VA는 지적된 항목만), KS·MS·ID·NE·NH·ME·RI·MT·CT·UT(작성 시 검증). **10-19 감사에서 오류 외에 '빠진 핵심 법리'(TX §38.001 변호사비, NY CPLR 9%)가 더 큰 가치였다 — 감사 때 '이 주에서 프리랜서에게 가장 유리한 조문이 페이지에 있는가'도 같이 볼 것.** 위젯 데이터(S 객체)도 같은 항목이므로 함께 맞출 것.
- **(2026-10-12) 사실오류 정정 시 변형 표현 전수 grep 규칙**: 숫자는 `$3,000`/`3,000 dollars`/`3000`, 표현은 `triple`/`treble`/`3×`/`three times`까지. 그리고 **문자열 일괄 replace는 count를 assert로 확인** — 허브 표에서 같은 셀 문자열이 IL·NJ 두 행에 있어 IL까지 바뀌는 사고가 있었다.
- **(2026-10-19) 주 시리즈 다음 후보**: Hawaii(1.4M) → South Dakota·North Dakota·Alaska·Vermont·Wyoming(전부 1M 미만). **신규 주 페이지는 Google 미크롤·Bing/GA 월 2명 수준**이므로(10-19 CT·UT 판정), 감사 대기열보다 우선하지 말 것.
- **(2026-10-05, 최우선) 10-13~20 판정**: CT·UT(09-22) 4주 판정, `sending-scope-of-work` 보강(09-22) 판정. **10-26 전후**: KS·MS(09-28) 판정 + B2B 제목 테스트 1차 비교(KS·MS·ID·NE 4개 vs 기존 주 페이지의 vendor/business 쿼리 비율). **11-02 전후**: ID·NE·flat-fee(10-05) 판정 + tax guide meta 재작성 효과(Bing 클릭 발생 여부).
- **(2026-10-05, 10-12 진행)** ~~주 시리즈 다음 후보 NH·ME~~ → 10-12 완료. 8단계 체크리스트(7단계 + 최상급 표현 대조) 유지.
- **(2026-10-05) 정액 연체료 페이지가 받을 후속 쿼리 관찰**: 판례명(Dobson Bay, Garcia) 검색이 이미 Bing에 있음 → 이 페이지가 판례명 쿼리를 받으면 "판례 1건 = 의사결정 질문 1개" 포맷으로 확장할 근거(예: 소멸시효 중단, 부분 지급 수락 시 'paid in full' 수표 문제).
- **(2026-09-28, 최우선) 10-05 판정 묶음**: ① tax guide title 변경(09-14, Bing 6.39위 0클릭) ② kill-fee-clause FAQ 보강(09-14) + kill-fee-calculator GA 급증을 같이 보고 계산기 보강 여부 결정 ③ milestone-long-projects(09-07) Bing/GSC 진입 여부.
- **(2026-09-28) B2B 제목 테스트**: KS·MS만 "for Freelancers & Small Businesses". **10-26 전후**에 두 페이지의 쿼리에 vendor/business/contractor 계열이 기존 주 페이지보다 많은지 비교. 효과 있으면 신규 주부터 계속 적용, 기존 36개 제목은 여전히 건드리지 말 것(클릭 자산).
- **(2026-09-28) 주 시리즈 다음 후보**: Idaho(2.0M) → Nebraska(1.99M) → 그 외. 7단계 체크리스트 + **최상급 표현("highest in the nation") 위젯 데이터 대조**를 8번째 단계로 추가할 것.
- **(2026-09-28) 미검증 잔여**: Mississippi 서면계약 소멸시효 § 15-1-49(3년) 원문, Kansas 소액소송 수수료·연간 건수 제한. (2026-10-05 추가) Nebraska § 25-1801 변호사비 산식.
- **(2026-09-28) 크롤링됨-미색인 4건 중 `how-to-handle-late-payments-as-a-freelancer`**(최종 크롤 07-02)가 Bing에서는 2노출 5위. Google 미색인이 3개월째. 콘텐츠 결함 점검 가치 있음(색인 요청은 금지).

- **(2026-09-22, 최우선) 주 시리즈 확장을 계속할지 CT·UT로 판정할 것.** 09-22 제작이므로 **10-13~10-20 데이터**에서 GSC/Bing 진입과 클릭을 볼 것(3~4주 룰). 진입하면 다음 후보 순서: **Kansas(2.95M) → Mississippi(2.94M) → Idaho(2.0M) → Nebraska(1.99M)**. 추가할 때는 위 "2026-09-22 세션" 5번의 7단계 체크리스트를 그대로 따를 것.
- **(2026-09-22) "비프리랜서 B2B 독자" 신호가 3번째다.** 08-17(vendor·painter·정부계약), 09-22(OEM 공급사·공급망 임원·양계 설비). 주 페이지 제목이 전부 "for Freelancers"인 것과의 미스매치는 여전하다. **CT·UT 판정 시점에 주 페이지 클릭이 계속 늘면, 신규 주 페이지부터 제목을 "for Freelancers & Small Businesses"로 테스트해볼 가치가 있다.** 기존 페이지 제목은 클릭이 나고 있으므로 건드리지 말 것.
- **(2026-09-22) 이메일 템플릿 페이지들의 복사 함수 점검 필요.** `sending-scope-of-work`에서 `copyTemplate()`이 첫 템플릿에 하드코딩된 것을 발견했다. 다른 `email-templates/*.html`도 같은 구조일 것이므로, **템플릿을 추가하는 순간 같은 버그가 생긴다.** 추가 작업 전에 해당 파일의 복사 함수부터 확인할 것.
- **(2026-09-22, 2026-09-28 해소)** ~~Delaware 페이지의 "highest in the nation" 표현이 부정확하다.~~ Delaware $25,000은 **Tennessee와 동률**(우리 위젯 데이터 기준)이고, Utah도 2030년에 $25,000이 된다. 사실오류는 아니지만 "tied for highest"가 정확하다. 다음에 Delaware를 건드리면 고칠 것.

- **(2026-09-14, 최우선) 세금/법령 수치는 그 자리에서 재검증할 것.** 08-24 Illinois triple/double, 09-14 1099-NEC $600→$2,000 — **두 번 연속 보강 작업 중 우연히 사실오류를 발견했다.** 둘 다 우연히 안 걸렸으면 계속 틀린 정보를 내보내고 있었을 것이다. 세금 페이지를 건드릴 때는 임계값·요율·한도·연도를 반드시 1차 확인. ~~아직 검증 안 한 수치: 세금 가이드 2026 숫자들~~ → **2026-10-05 전부 검증 완료**, 대신 SEP/Solo 401(k) '25%' 비율 오류를 발견·정정.
- **(2026-09-14) 판정 대기 중**: `milestone-payment-schedule-long-projects`(09-07 제작) — 09-28~10-05 데이터에서 Bing/GSC 진입 여부 확인. 그리고 이번 보강 3건(tax guide title 변경 / kill fee FAQ / mistakes 정정)은 **10-05 전후**에 판정할 것. 1주 데이터로 판단하지 말 것(09-07에 그래서 틀렸다).
- **(2026-09-14) tax guide title 변경 효과가 이번 주 최대 관전 포인트.** Bing 48노출 7위 0클릭 → title에 "for Beginners, Explained Simply" 반영. 순위가 3위권으로 오르면 클릭이 발생하고, 그러면 **"H1·slug와 title 불일치"를 다른 페이지에서도 점검할 가치가 생긴다.** 전 페이지 title vs H1 대조 스캔을 돌려볼 것.
- **(2026-09-14) Google이 Bing을 추월했다**(GA organic 12 vs 9). 5주 연속 Bing 우위가 깨졌다. 주 시리즈가 GSC 클릭의 60%를 만들고 있으므로, **잔여 16개 주 확장 재검토**는 이제 더 근거가 생겼다. 다음 세션에서 우선순위를 다시 볼 것.
- **(2026-09-14) 미커버 Bing 쿼리**: `missouri late payment calculator`(4노출 **8.5위** — 주 시리즈 중 최약, 3주 연속 8.5위 고정), `web design scope exclusions domain hosting copywriting seo photography`(2위), `client asks how many hours fixed fee project how to respond`(3위), `event production freelancer payment terms net 30 av industry`(3위).

- **(2026-09-07, 최우선) 전략 판정은 최소 3~4주 관측 후에 할 것.** 지난주 1주 데이터로 "보강>신규"라 결론냈다가 이번 주에 뒤집혔다. 신규 페이지는 제작 후 **3~4주**에 Bing/GSC에 나타난다(08-17 제작분이 09-07 진입). **신규 페이지의 성패는 4주 시점에 판정한다.** 사전 규칙을 정하는 습관은 유지하되 관측 기간을 길게 잡을 것.
- **(2026-09-07) 보강은 효과가 불확실하다.** 08-31 보강 3건이 모두 순위 악화(hourly-rate 2.4→2.83, florida 3.0→3.4, kill fee 5.57→5.78). 노출은 늘었으므로 순위 하락이 노출 증가에 따른 자연 희석일 수 있다. **다음 주에 이 3건이 회복되는지 볼 것** — 회복되면 보강도 3~4주 지연이 있다는 뜻이고, 계속 악화하면 보강 자체를 재고할 것.
- **(2026-09-07) 미커버 Bing 쿼리**: `web design scope exclusions domain hosting copywriting seo photography`(2위) — 범위 제외 항목 목록. `client asks how many hours fixed fee project how to respond`(3위) — 고정가에서 시간 질문 대응. `missouri late payment calculator`(8.5위, 4노출) — Missouri 주 페이지가 **8.5위로 주 시리즈 중 최약**, 확인 필요. `south carolina late fees invoices business contract interest rate statute`(6위).
- **(2026-09-07) Google organic이 3 → 7로 늘었다.** 아직 작지만 처음으로 방향이 바뀌었다. 주 시리즈가 Google 클릭의 65%를 계속 만들고 있으므로, 잔여 16개 주 확장 재검토 건은 여전히 열려 있다.

- **(2026-08-31 2차, 최우선) 주간 우선순위는 "신규 생성"이 아니라 "기존 보강"이다.** 3주 연속 신규 페이지가 Bing 리포트에 0개이고, 보강은 1주 만에 순위가 움직였다(kill fee 6.0→5.57 + 신규 쿼리 유입). **다음 세션 첫 작업: 이번 보강 3건(hourly-rate / 시급블로그 / Florida)이 해당 Bing 쿼리에서 순위를 올렸는지 확인.** 올랐으면 보강 우선을 굳히고, 안 올랐으면 "Bing은 페이지 단위 관성이 강해서 무엇을 해도 느리다"는 가설로 넘어갈 것.
- **(2026-08-31 2차) Google 클릭의 65%(17개 중 11개)가 34개 주 시리즈에서 나온다.** 그런데 08-03 이후 주 시리즈는 "우선순위 낮음"으로 방치 중이다. **잔여 16개 주 확장을 재검토할 가치가 생겼다** — 다만 신규 생성이 Bing에서 안 먹힌다는 위 관찰과 충돌하므로, Google 전용 자산으로 보고 판단할 것.
- **(2026-08-31 2차) MAU가 77 → 69로 처음 감소했다.** Bing 노출·클릭은 늘었는데 GA MAU는 줄었다. 한 주 변동일 수 있으나 2주 연속 감소하면 direct 40→37 하락분과 함께 원인을 봐야 한다.
- **(2026-08-31 2차) 미커버 Bing 쿼리 잔여**: 마일스톤 분할 3개(`if i have a project that starts at 9/8 for 149k split across 17 weeks what is the monthly breakdwon` 3위 포함) → milestone-calculator가 받는 중이나 **기간 분할 계산식** 콘텐츠 없음. Michigan 2개(`handwritten contracts` 각도).

- **(2026-08-31, 최우선) 신규 페이지가 Bing에서 기존 페이지를 대체하지 못하고 있다.** 08-17 신규 3개가 2주 지나도 Bing 페이지 리포트에 없고, 근거 쿼리는 전부 기존 페이지에 계속 매핑돼 있다. **다음 데이터에서도 같으면 전략을 "신규 생성"에서 "기존 페이지 보강"으로 무게 이동할 것.** 판단 기준: 신규 3개 중 하나라도 Bing 페이지 리포트에 등장하면 기존 전략 유지, 0개면 보강 우선.
- **(2026-08-31) Bing:Google 클릭비가 9:0.** GSC는 10위 이내 쿼리가 0개로 오히려 악화됐다. Google 순위 개선을 목표로 한 작업은 하지 말 것.
- **(2026-08-31) `chatgpt.com / ai-assistant` 유입이 처음 관측됨(1명).** AI 어시스턴트가 별도 소스로 잡히기 시작했다. 다음 데이터에서 이 숫자가 늘면 AI 인용을 겨냥한 포맷(자연어 질문 H2 + 숫자·조문 직접 명기)의 가치가 커진다.
- **(2026-08-31) 아직 미커버인 Bing 쿼리**: `yes, please include automated formulas for payment milestones`(2위, 4노출)와 `shop fabricated skid package payment milestone percentage`(4.33위) → milestone-calculator가 받고 있으나 **마일스톤 자동 계산식/산업용 분할** 각도는 콘텐츠가 없음. Florida 연체료 2개 쿼리(2위)도 기존 주 페이지가 받는 중.

- **(2026-08-24) 기각한 키워드 후보 — 다시 파지 말 것**: 국제 결제/환전(Wise·Remitly·Payoneer 장악), 1099-NEC $2,000 임계값(CPA·세무SW 포화), 판결 집행 절차(Nolo·LegalZoom·LegalClarity·LegalAtoms가 주별까지 커버). 셋 다 검색량은 크지만 우리가 이길 각이 없다.
- **(2026-08-24) 외부 발굴이 GSC보다 나은 소스임이 확인됨.** 이번 신규 페이지의 각도는 GSC/Bing이 아니라 **Blind·HN 실사용자 게시물의 문장 하나**에서 나왔다("이겨도 법원이 돈을 받아주지 않는다"). 경쟁사가 절차만 다루고 의사결정을 안 다룬다는 공백도 그 발화 덕에 보였다. **다음에도 커뮤니티 원문에서 "막힌 지점"을 먼저 찾고, 경쟁 콘텐츠가 그 지점에 답하는지 확인하는 순서로 갈 것.**
- **(2026-08-24) 다음 데이터에서 확인할 것**: ① 08-17 신규 3개(daily-late-fee / discovery-call / retainer)가 Bing 해당 쿼리를 흡수했는지 — "Bing 쿼리 표면 확장" 전략의 첫 검증 ② 신규 소송 판단 페이지가 절차형 쿼리로 잡히는지 의사결정형("is it worth suing", "worth taking to small claims") 쿼리로 잡히는지. 후자면 "의사결정 산수" 포맷을 다른 주제로 복제할 근거가 된다.

- **(2026-08-17, 최우선 전제) 두 엔진의 병목이 정반대다.** Google = 순위 문제(노출 78.9%가 70위 밖, 콘텐츠로 단기 개선 불가), Bing = 쿼리 노출량 문제(이미 1~9위, 쿼리만 존재하면 즉시 트래픽). **따라서 신규 콘텐츠의 목표는 "Google 순위를 올린다"가 아니라 "Bing에서 검색될 쿼리 표면을 늘린다"로 잡을 것.** Bing 쿼리는 전부 긴 대화체(AI 경유)이므로 자연어 질문 H2 + 숫자·조문 직접 명기 포맷을 유지.
- **(2026-08-17) 우리 독자는 프리랜서가 아닐 수 있다.** Bing `ohio vendor... painter charging 10% late fee per day`(4위), `late fee % for colorado government contracts`(2위), Google `ohio business late payment interest law commercial invoices`(10.58위, 유일한 비브랜드 10위권). **양 엔진 독립 신호.** 그런데 주 페이지 제목은 전부 "for Freelancers". 이번엔 신규 페이지로 그 오디언스를 받았고, 기존 제목은 건드리지 않았다(클릭 나오는 유일한 자산이라 리스크가 큼). **다음 데이터에서 신규 페이지가 vendor/business 쿼리를 실제로 흡수하면, 그때 기존 제목 변경을 검토할 근거가 생긴다.**
- **(2026-08-17 완료)** Bing 상위권 미커버 쿼리 2개 모두 페이지 제작 완료 → `client-discovery-call-questions.html`(2.5위 쿼리), `retainer-client-not-paying.html`(5위 쿼리). **다음 데이터에서 이 두 페이지가 해당 Bing 쿼리를 실제로 흡수하는지가 "Bing 쿼리 표면 확장" 전략의 첫 검증 지점.**
- **(2026-08-17) 관찰 포인트**: `is-a-daily-late-fee-legal.html`이 Bing에서 며칠 만에 잡히는지 vs Google에서 몇 주 걸리는지. 두 엔진 색인 속도 차이를 처음으로 정량 비교할 수 있는 기회. 08-11 신규 2개(negotiate/quarterly-tax)도 아직 GA 각 1조회뿐이라 다음 데이터가 첫 실질 판단 시점.

- **(2026-08-11 2차, 최우선 전제) 판단은 GA4로, GSC는 구글 한정 보조지표로만.** Bing/DuckDuckGo는 AI가 검색결과에 관여하는 별개 채널이며 GA4에서 Bing이 Google의 5배(25 vs 5). 이건 사용자가 자명한 전제로 못박은 사항이므로 다시 설명하거나 되묻지 말 것.
- **(2026-08-11 3차) 제휴 판단은 에이전트가 GA4 수치로 직접 내린다. 사용자에게 떠넘기지 말 것.** 아래 "제휴 판단 규칙"을 매 세션 기계적으로 실행하고, 구간과 결론을 보고에 한 줄로 적을 것. "신청하세요"도 "사용자가 판단하세요"도 둘 다 금지 — 둘 다 판단을 안 한 것임.
- **(2026-08-11 2차) 매주 같은 클러스터 반복 금지.** 연체료 주 시리즈 / 계약서 축은 당분간 확장하지 말고, GA4에서 실제 유입이 확인되는 축으로 신규 클러스터를 만들 것. 이번에 Taxes 클러스터를 신설했으므로, 다음은 그 성과를 보고 판단하거나 또 다른 축을 찾을 것.
- **(2026-08-11 2차) 신규 tax 페이지 관찰 포인트**: `freelance-quarterly-tax-deadlines-penalty.html`은 GSC보다 **GA4에서 Bing 유입이 붙는지**를 먼저 볼 것. 붙으면 "Bing/AI에서 먹히는 포맷(자연어 질문 H2 + 숫자·조문 직접 명기)"이 재현 가능하다는 뜻이므로 그 포맷으로 클러스터를 넓힐 것. Q3 마감(9/15) 직후인 9월 하순~10월 데이터가 가장 유의미함.
- **(2026-08-11 2차) 7% 요율은 분기마다 바뀜.** Q4 2026 요율이 발표되면 `freelance-quarterly-tax-deadlines-penalty.html` 본문·FAQ·위젯 `RATE` 상수(현재 0.07)를 함께 갱신할 것. 세 곳 모두 고쳐야 함.

- **(2026-08-11 추가, 다음 세션 최우선 — 판단 기준 자체의 문제)** **GSC만 보고 페이지 가치를 판단하는 습관을 버릴 것.** GA4에서 Bing organic 25명 vs Google organic 5명(5배)이고, `blog/common-freelance-tax-mistakes.html`은 **GSC 노출이 3개월간 0인데 GA에서는 2위 트래픽 페이지(25조회/25사용자)**다. 즉 지금까지 "GSC 노출 없음 = 죽은 페이지"로 취급해온 판단이 최소 한 페이지에서 명백히 틀렸음. **사용자에게 Bing Webmaster Tools 데이터를 요청할 것**(08-03에도 같은 요청을 기록했으나 아직 미수령 — 다음 세션에 반드시 다시 요청). Bing은 ChatGPT 검색 백엔드이기도 하므로 AI 검색 유입이 이미 발생 중일 가능성이 높음.
- **(2026-08-11 추가)** **GSC 노출 3개월간 0인 blog 9개**: `common-freelance-tax-mistakes`, `freelance-contract-red-flags`, `freelance-invoice-vs-receipt`, `freelance-work-life-balance`, `how-to-create-a-freelance-portfolio`, `how-to-get-freelance-retainer-clients`, `how-to-set-your-freelance-hourly-rate`, `how-to-write-a-freelance-proposal`, `late-fee-laws-freelancers-kentucky`. **이 목록을 근거로 기계적 보강에 들어가지 말 것** — 바로 위 항목대로 최소 1개(common-freelance-tax-mistakes)는 Bing에서 잘 돌아가고 있음이 확인됨. Bing 데이터를 받은 뒤에 "양쪽 다 0인 페이지"만 골라서 판단할 것. `freelance-contract-red-flags`는 이번 세션에 내부링크를 넣어뒀으니 다음 데이터에서 노출이 잡히는지 관찰.
- **(2026-08-11 추가)** 이번 신규 페이지 `how-to-negotiate-a-freelance-contract.html`이 **어떤 쿼리로 잡히는지가 다음 확장 방향을 가름**: "negotiate freelance contract" 계열이면 일반 계약 조언 축, "arbitration clause / governing law / small claims" 계열이면 **조항 단위 롱테일**로 클러스터를 더 팔 수 있다는 신호(후자가 훨씬 유리 — 경쟁이 거의 없음). `invoicing-software-automatic-late-fees.html`(08-11 기준 4노출 25.25위)의 쿼리 종류도 함께 확인.
- **(2026-08-11 확정)** 발견됨-미색인 2건(`blog/how-to-write-a-freelance-proposal.html`, `email-templates/quote-email.html`)은 **최종 크롤링이 1970-01-01, 즉 한 번도 크롤링된 적이 없음.** 07-14에 이미 robots/sitemap/canonical/콘텐츠 결함을 전부 점검·수정했는데도 그대로임 → **콘텐츠 문제가 아니라 크롤 예산/도메인 신뢰도 문제로 결론. 이 2개는 더 손대지 말 것.**

- **(2026-07-24 추가, 다음 최우선 확인 대상)** 이번 세션에 신규 작성한 2개 페이지(`freelance-isnt-free-act-states-guide.html`, `freelance-kill-fee-clause.html`)는 late-fee 시리즈와 다른 새로운 키워드 축이라 GSC에 어떤 쿼리로 잡히는지 지금까지의 late-fee 패턴과 다를 수 있음 — 다음 GSC 데이터에서 "freelance isn't free act", "kill fee clause" 계열 쿼리 노출 여부부터 확인. 기존 New York/California 페이지 팩트 수정(NY주 전체 확대, CA SB988 추가)이 순위나 클릭에 영향을 주는지도 함께 관찰. 보류한 3개 클러스터(직업별 인보이스 템플릿/주별 소득세 계산기/플랫폼 수수료 계산기)는 롱테일로 좁혀서 재검토할 가치가 있다고 판단했으니, 사용자가 이어가길 원하면 그 방향으로 키워드를 다시 좁혀서 설계할 것.
- **(2026-07-20 추가, 다음 최우선 확인 대상)** 이번 세션에 신규 작성한 5개 주(Kentucky/South Carolina/Alabama/Louisiana/Oklahoma)는 아직 GSC에 전혀 노출되지 않음 — 다음 세션에서 색인 여부부터 확인. 07-16 위젯 8개 주(NY/OH/CA/NJ 등)는 07-18 대비 클릭/순위에 유의미한 변화 없음(2~4일 간격은 여전히 판단하기엔 이름) — 계속 관찰. 07-18 신규 5개 주(TN/MO/MD/OR/NV)도 이번 세션까지 노출 0으로 아직 색인 전 단계로 추정.
- **(2026-07-20 추가, 중요한 착시 정정 — 다음 세션에서 같은 실수 반복하지 말 것)** 페이지 단위 GSC 데이터만 보면 Illinois(평균 5.73위)/Texas(7.3위)/Colorado(10.04위)/Georgia(12.86위) 등이 "순위는 좋은데 클릭 0"으로 보여서 제목/메타(CTR) 문제로 오판하기 쉬움. 그러나 **쿼리 단위로 재확인하면 전혀 다름** — 실제 헤드키워드 "[주] late fee calculator"의 순위는 Illinois 71.12위, Pennsylvania 75.52위, Georgia 73.59위, Wisconsin 74위, Washington("washington state late fee") 36.7위로 전부 페이지 5~7 밖. 페이지 단위 평균 순위가 좋아 보이는 건 노출량이 거의 없는 롱테일 변형 쿼리들이 섞여 평균을 끌어올린 착시이고, 실질적으로는 **여전히 순위(경쟁) 문제이지 CTR 문제가 아님** — 제목/메타를 손봐도 소용없는 위치. **다음에 "고순위·저클릭" 페이지를 볼 때는 반드시 페이지 단위 평균 순위가 아니라 실제 타겟 헤드키워드의 쿼리 단위 순위를 확인한 뒤에 CTR 재작성 여부를 판단할 것.**
- **(2026-07-18 추가, 다음 최우선 확인 대상)** 07-16에 위젯을 추가한 8개 주(NY/FL/IL/PA/GA/IN/WI/WA) 중 NY/OH/CA/NJ 4개 페이지에서 이번 세션 GSC 데이터에 처음으로 실제 클릭이 잡혔음(각 1~2클릭). 다음 GSC 데이터에서 이 클릭이 늘어나는지, 그리고 "[주] late fee calculator" 개별 쿼리 순위(07-18 기준 여전히 60~90위대)가 좁혀지는지 최우선 확인. 이번 세션에 신규 작성한 5개 주(TN/MO/MD/OR/NV)와 인접주 비교 FAQ를 추가한 19개 기존 페이지도 다음 GSC 데이터에서 순위/클릭 변화가 있는지 함께 확인할 것 — 특히 "인접 주 비교" FAQ가 AI 검색(예: ChatGPT/Perplexity 답변에 인용되는지)에서 효과가 있는지는 GSC만으로는 안 보이므로, 사용자가 별도로 체감하는 바가 있으면 다음 세션에 공유받을 것.

- 애드센스 3차 재심사 결과 대기 중. **(2026-07-14 추가)** 결과가 나오면 승인/반려 여부와 무관하게 그 피드백을 콘텐츠 원칙에 최우선 반영할 것 — 위 "콘텐츠 품질 경각심" 섹션 참고.
- 미색인 페이지 존재 (GSC coverage: "발견됨-미색인" 3건 + "크롤링됨-미색인" 1건 — 2026-07-10/12/14 데이터 동일하게 확인됨, 3주째 그대로라 단순 크롤링 지연이 아닐 가능성도 있음). 기존 후보 3개(`blog/how-to-write-a-freelance-proposal.html`, `blog/how-to-write-a-scope-of-work-for-freelance-projects.html`, `email-templates/quote-email.html`) **2026-07-14에 직접 점검 완료**: robots noindex 없음, sitemap 포함됨, canonical 누락은 사이트 전체 공통이라 이 페이지들만의 특이사항 아님. 대신 콘텐츠 결함 2건 발견해 수정(quote-email.html FAQPage 스키마 누락, freelance-proposal.html FAQ 자체 없음+2개월간 dateModified 갱신 이력 없음+내부링크 보강). scope-of-work 블로그는 특이 결함 없음(canonical 있음, 내부링크 5건 정상) — **아직 미색인이면 순수 크롤링 시간/신규 도메인 문제일 가능성이 높다는 뜻.** 색인 요청은 여전히 금지, 다음 GSC 데이터에서 이 3개가 여전히 미색인인지만 재확인.
- GSC coverage "중복 페이지 2건"은 `index.html` vs `/?ref=producthunt`로 확인 완료, 무해함, 추가 조치 불필요. "리디렉션이 포함된 페이지 3건"은 아직 원인 미확인 — 다음 세션에 어떤 URL인지 GSC에서 직접 확인 필요.
- **(2026-07-16 추가, 다음 최우선 확인 대상)** 이번 세션에 미니 계산기 위젯 + title/meta 갱신한 8개 주 페이지(New York/Florida/Illinois/Pennsylvania/Georgia/Indiana/Wisconsin/Washington)의 "[주] late fee calculator" 쿼리별 순위 변화를 다음 GSC 데이터에서 최우선 확인할 것. 페이지 종합 순위(5~10위대)는 이미 나쁘지 않았으니, **쿼리 단독 순위(예: NY는 87.93위였음)가 좁혀지는지가 이 작업의 성공 여부를 가르는 핵심 지표.** 클릭 수도 함께 확인(현재 이 8개 페이지 전부 클릭 0에 가까움).
- **다음 GSC 데이터 받으면 최우선으로 확인할 것 (보강 효과 검증)**: 07-10/07-12에 보강한 19개 페이지(`late-payment-fee.html` 포함 — 목록은 아래 참고) + 이번 07-14에 보강한 `blog/freelance-tax-guide-for-beginners.html`, `blog/freelance-rate-negotiation-guide.html` 2개까지 순위 변화 확인.
  - 07-10/07-12 보강 19개: `how-to-write-a-freelance-contract.html`, `hourly-rate.html`, `payment-received.html`, `quote.html`, `project-profit.html`, `budget-planner.html`, `blog/how-to-write-a-freelance-invoice.html`, `tax-estimator.html`, `time-tracker.html`, `invoice-tracker.html`, `receipt.html`, `client-proposal.html`, `milestone-calculator.html`, `savings-calculator.html`, `nda-generator.html`, `client-intake-form.html`, `expense-report.html`, `scope-of-work.html`, `contract-generator.html`, `late-payment-fee.html`.
- **"화면 FAQ / FAQPage 스키마 누락" 문제, 2026-07-12엔 "18개 툴 전체 해소"라고 기록했으나 부정확했음** — 2026-07-14에 `index.html`(Invoice Generator, 18개 중 하나)에서 정확히 같은 결함(화면 FAQ 있는데 스키마 없음)을 추가로 발견해 수정함. 07-12 전수조사 때 index.html이 "Invoice Generator = index.html"이라는 걸 놓쳐서 누락된 것으로 추정. **이제는 진짜로 18개 툴 전체 해소.** blog/email-templates 쪽은 지금까지 `payment-received.html`, `freelance-rate-negotiation-guide.html`, `how-to-write-a-freelance-proposal.html`(전부 FAQ 신규 작성), `quote-email.html`(스키마만 추가) 4건 처리. 나머지 blog(38개)/email-templates(22개)는 전수조사 안 함 — 다음에 여유 있을 때 스캔 가치 있음. **다만 07-14에 강조된 콘텐츠 품질 원칙에 따라, 스캔 결과 스키마가 없는 페이지를 발견해도 기계적으로 FAQ를 끼워 넣지 말고 그 페이지 자체가 노출/클릭 관점에서 보강할 가치가 있는지부터 먼저 판단할 것.**
- **(2026-07-14 신규 관찰, 조치 보류)** late fee 주(州)별 블로그 중 Illinois(순위 5.73), Texas(순위 7), New Jersey(순위 7.68), Colorado(순위 8.95), Michigan(순위 10.48), Georgia(순위 11), Washington(순위 16.55), Pennsylvania(순위 18.2)가 이미 1~2페이지권인데 클릭 0. 개별 노출량이 9~51회로 적어 이번엔 결함이라 단정하지 않았음. **다음 데이터에서 노출이 누적됐는데도(특히 Illinois/Texas처럼 순위 5~7위) 여전히 클릭 0이면 제목/메타 설명 재작성(CTR 개선) 검토할 것.** 이건 07-12까지 써온 "스키마/FAQ 보강" 패턴과는 다른 종류의 문제(콘텐츠 깊이가 아니라 클릭 유도력)라는 점 기억할 것.
- **(2026-07-14 신규, GA4 트래픽 분석)** 지난 4주(6/16~7/13) 활성 사용자 64명, 재방문자 2명뿐. 유입 1위는 (direct)/(none) 47세션, 2위는 indiehackers.com 리퍼럴 15세션인데 신규 사용자는 1명뿐(한 명이 반복 방문). google/organic은 12세션, bing 4세션 — GSC 노출 수백~수천 건 대비 실제 검색 유입이 여전히 매우 작다는 걸 GA4로도 재확인. 도시 데이터는 국제적으로 흩어져 있고(파키스탄/나이지리아/베트남 등) 미국 도시가 거의 안 보임 — 타겟(미국 프리랜서)과 실제 유입원이 어긋나 있다는 신호.
- **(2026-07-14, 백링크 관련 사용자 판단)** 사용자가 Semrush로 백링크 현황 직접 확인(백링크 92개, 추천 도메인 27개, Authority Score 2) 후 **"백링크는 할 수 있는 만큼 충분히 했다"고 명확히 결론 내림.** Claude가 처음엔 디렉토리 위주 저품질 링크라는 점을 짚었으나, 사용자가 이미 인지하고 있고 이 이상 디렉토리를 늘리는 건 의미 없다고 판단한 것 — **앞으로 세션에서 백링크 관련 제안이나 재검토를 먼저 꺼내지 말 것.** 사용자가 먼저 얘기 꺼내지 않는 한 이 주제는 종결된 것으로 취급.
- **(2026-07-14, 우선순위 재확인)** 사용자가 "지금은 콘텐츠가 가장 중요하다"고 명확히 함. 오늘 시작한 "툴 기능 차별화"는 콘텐츠 작업을 대체하는 게 아니라 병행하는 것이며, **콘텐츠(GSC 기반 보강/신규 판단)가 우선순위 1번이라는 원칙은 변하지 않았음.** 다음 세션에서 GSC 데이터가 새로 오면 콘텐츠 작업부터 먼저 처리하고, 여유가 있을 때 툴 차별화를 이어갈 것.
- 이후엔 다시 GSC 노출·순위 기준으로 다음 보강 대기열 산정 (신규 데이터 기다리는 중).
- **(2026-07-14, 툴 차별화 1단계 완료)** 18개 툴 전체에 브라우저 자동저장 기능 적용 완료 (상세는 위 "작업 이력 > 2026-07-14 세션" 11번 항목 참고). **다음 툴 차별화 후보로 고려할 만한 것**: (1) 아직 안 건드린 다른 종류의 기능 격차 — 예를 들어 PDF 커스터마이징(색상/로고 위치), CSV 내보내기, 이메일로 바로 전송 같은 기능은 이번엔 조사 안 함. (2) 이번엔 "저장 기능"이라는 한 가지 축만 팠는데, 다른 축(예: 다국어/다통화 지원 강화, 모바일 UX)도 경쟁사 리서치 없이 아직 안 봄. 다만 콘텐츠 작업이 항상 우선순위 1번이라는 원칙 유지.

