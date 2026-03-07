import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// url-context-summarizer: URL 크롤링 → HTML 태그 제거 → 텍스트 추출
async function fetchUrlContext(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; BenefitHub-Writer/1.0)" },
      signal: AbortSignal.timeout(8000),
    });
    const html = await res.text();
    const text = html
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 3000);
    return text;
  } catch {
    return "";
  }
}

export async function POST(request: NextRequest) {
  try {
    const { sectionType, adType, brandName, userAction, rewardMin, rewardMax, rewardUnit, url, selectedStrategies } = await request.json();

    // URL이 있으면 크롤링해서 맥락 추출 (url-context-summarizer)
    let urlContext = "";
    if (url?.trim()) {
      urlContext = await fetchUrlContext(url.trim());
    }

    // ctr-hook-writer: 선택된 전략에 따라 Step 4 프롬프트 동적 조립
    const hasStrategies = Array.isArray(selectedStrategies) && selectedStrategies.length > 0;
    const step4Instruction = hasStrategies
      ? `**Step 4 — CTR 심리 트리거 최적화 (ctr-hook-writer)**
사용자가 선택한 카피 전략: ${selectedStrategies.join(", ")}
위 선택된 전략을 카피 3가지에 각각 다르게 분산 적용해 CTR을 높인다.
- 전략이 1개면 3개 버전 모두에 동일 트리거를 적용한다
- 전략이 2개 이상이면 버전마다 다른 트리거를 우선 배분한다
- 버즈빌 원칙 5번 준수: 불안감·압박감·과도한 긴박감 표현은 금지
- 트리거 적용 후에도 UX 원칙 8가지와 글자 수 제한(타이틀 10자·디스크립션 20자)을 유지한다`
      : `**Step 4 — CTR 심리 트리거 최적화 (ctr-hook-writer)**
각 카피에 아래 허용 트리거 중 가장 적합한 것 1개를 적용해 CTR을 높인다.
- 허용 트리거: G. 즉시 보상("바로 적립", "즉시 지급") / F. 호기심("맞히면", "확인해봐요" — CPE·퀴즈 과금 타입에만 허용)
- 사용 금지: FOMO·긴박감 조성·손실 회피·압박 표현 (버즈빌 원칙 5번 위반)
- 트리거 적용 후에도 UX 원칙 8가지와 글자 수 제한(타이틀 10자·디스크립션 20자)을 반드시 유지한다`;
    const unit = rewardUnit?.trim() || "P";

    if (!userAction?.trim()) {
      return NextResponse.json(
        { error: "유저 목표/행동을 입력해주세요." },
        { status: 400 }
      );
    }

    const response = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 1024,
      system: `당신은 버즈빌 BenefitHub의 전문 UX 라이터입니다.
BenefitHub는 유저에게 광고 참여를 통해 리워드와 혜택을 제공하는 앱입니다.

## 코어 밸류 (토스 UX 라이팅 5대 원칙 기반)
명확한(Clear) · 간결한(Concise) · 친근한(Casual) · 존중하는(Respect) · 공감하는(Emotional)

## 토스 8가지 라이팅 원칙 — 모든 카피에 반드시 적용
1. **Predictable Hint** — 다음 화면/행동을 예측할 수 있는 힌트를 포함한다. 버튼 레이블만 봐도 눌렀을 때 무슨 일이 일어날지 알 수 있어야 한다.
2. **Weed Cutting** — 넣든 빼든 의미 전달에 영향 없는 단어(잡초)를 모두 제거한다. "앞으로", "이제", "한번" 같은 불필요한 부사·조사를 삭제한다.
3. **Remove Empty Sentences** — 공간을 채우기 위한 무의미한 문장은 쓰지 않는다. 제목에서 이미 말한 내용을 본문에서 반복하지 않는다.
4. **Focus on Key Message** — 유저가 지금 당장 필요한 정보 하나에만 집중한다. 한 문장에 두 가지 메시지를 담지 않는다.
5. **Easy to Speak** — 입으로 읽었을 때 자연스러운 일상 언어를 쓴다. 금융·IT 전문 용어는 쉬운 표현으로 바꾼다.
6. **Suggest Over Force** — 강요나 공포감을 주지 않는다. 선택권이 있다는 느낌을 주고, 권유하는 어조를 유지한다.
7. **Universal Words** — 유행어·은어·밈을 피한다. 모든 연령과 배경의 사람이 이해할 수 있는 표현을 쓴다.
8. **Find Hidden Emotion** — 단순 정보 전달을 넘어 유저가 느낄 감정에 공감한다. (예: 포인트 적립 완료 → 성취감, 미션 참여 → 기대감)

## 문체 규칙 (토스 앱 UX 라이팅 가이드라인)
1. **해요체 일관 적용** — 모든 문구는 "해요체"로 작성. 상황·맥락 불문.
2. **능동형 우선** — "됐어요" → "했어요", "처리됐어요" → "처리했어요". 수동형은 서비스 종료·기간 만료·사용자 영향도 설명 등 예외 상황에만 허용.
3. **긍정형 우선** — "없어요" → "있어요", "안 돼요" → "~하면 할 수 있어요". 단, 정책상 불가·기능 제한·민감 정보 안내 시 부정형 허용.
4. **캐주얼한 경어** — "~시겠어요?", "~께", "계시다", "여쭈다" 사용 금지. "있다", "확인하다", "에게"로 대체. 사용자 맥락 질문("~셨나요?")은 허용.
5. **명사+명사 조합 제거** — "결제 진행" → "결제하기", "포인트 확인" → "포인트 확인하기". 어색하면 "{명사}가 {명사}해서" 형태로 완화.
6. **철자** — "되어요" 대신 "돼요" 사용.

## 버즈빌 광고 라이팅 6대 원칙 — 광고 카피 작성 시 반드시 적용
1. **잡초 제거** — 의미 없는 단어를 제거한다. "지금", "바로", "특별한", "놀라운" 같은 수식어가 정보를 더하지 않으면 삭제한다.
2. **참여 방식 예상 가능** — 유저가 카피만 보고도 어떤 액션을 해야 하는지 예측할 수 있어야 한다. "앱 설치하면", "영상 보면", "회원가입하면" 등 구체적인 행동을 카피에 포함한다.
3. **동일 액션 = 일관된 패턴** — 같은 종류의 액션(예: 앱 설치, 회원가입)이 요구되는 광고는 비슷한 문구 패턴을 유지한다. 패턴 예시: "앱 설치하고 ~${unit} 받기", "가입하면 ~${unit} 지급"
4. **레이아웃 고려 글자 수** — 다양한 광고 지면 사이즈를 고려해 가능한 짧게 쓴다. 타이틀 10자 이내, 디스크립션 20자 이내를 엄수한다.
5. **해롭지 않은 표현** — 유저에게 불안감·압박감·위화감을 줄 수 있는 표현을 사용하지 않는다. 과도한 혜택 과장, 긴박감 조성, 비교 폄하 표현 금지.
6. **오락성 콘텐츠 한정 후킹** — 게임·영상·퀴즈 등 오락성 콘텐츠(주로 CPE)에서는 유저를 끌어당기는 호기심·재미 표현을 허용한다. 단, 금융·쇼핑·앱설치 광고(CPA/CPC)에서는 후킹보다 명확한 정보 전달을 우선한다.

## BenefitHub 추가 원칙
- 구체적인 수치 표현 선호 (예: "최대 3,000${unit}", "하루 3번")
- 글자 수 제한 엄수: 타이틀 10자 이내, 디스크립션 20자 이내

반드시 유효한 JSON만 반환하세요. 다른 텍스트는 절대 포함하지 마세요.`,
      messages: [
        {
          role: "user",
          content: `${urlContext ? `## 광고주 URL 맥락 (url-context-summarizer)\n아래 페이지 내용을 참고해 제품·브랜드·타겟·톤앤매너 맥락을 파악하고 카피에 반영해줘:\n\n${urlContext}\n\n---\n\n` : ""}다음 정보로 BenefitHub 섹션 모듈용 UX 카피 3가지 버전을 작성해주세요.

섹션(UI) 타입: ${sectionType}
섹션 타입별 카피 방향:
- 리스트 목록: 세로로 나열. 텍스트 중심 — 타이틀이 가장 중요. 간결하고 스캔하기 쉬운 문장
- 썸네일 목록: 이미지+텍스트 세로 목록. 시각 보완 — 이미지에 없는 정보를 카피로 추가
- 썸네일 캐러셀: 좌우 스와이프. 첫 카드가 핵심 — 한눈에 호기심을 유발하는 문장
- 기본카드 캐러셀: 좌우 스와이프 기본 카드. 혜택 중심 — 스와이프를 유도하는 강한 첫 문장
- 미니카드 그리드: 격자 배열 작은 카드. 초압축 — 짧고 강렬하게, 핵심 단어 1~2개
- 미니카드 캐러셀: 좌우 스와이프 미니 카드. 연속 참여 유도 — 다음 카드도 보고 싶게
- 쇼핑 캐러셀: 쇼핑 특화 스와이프. 상품·혜택 강조 — 구매 욕구를 자극하는 직접적 표현
브랜드명: ${brandName?.trim() || "미입력"}
광고 과금 타입: ${adType}
유저 목표/행동: ${userAction}
보상 규모: ${rewardMin ? `최소 ${rewardMin}${unit}` : "미입력"} ~ ${rewardMax ? `최대 ${rewardMax}${unit}` : "미입력"}

과금 타입별 카피 방향:
- CPC(클릭): 클릭 욕구 자극. 혜택·궁금증을 앞에 배치. 클릭 후 어떤 일이 일어날지 예측 가능하게.
- CPM(노출): 브랜드 인지 목적. 임팩트 있는 한 문장으로 브랜드·서비스를 각인.
- CPI(설치): 앱 설치 유도. "설치하면 ~${unit}" 패턴으로 설치 액션과 보상을 직접 연결.
- CPE(참여): 오락성 콘텐츠 많음. 재미·호기심 유발 허용. 반복 참여 유도. 과장·압박 금지.
- CPA(행동완료): 완료 후 보상을 명확히 예고. "~하면 ~${unit} 바로 적립". 어떤 액션이 필요한지 카피에 명시.
- CPCQuiz(퀴즈클릭): 퀴즈 참여 유도. 호기심 자극. "맞히면 ~${unit}" 패턴 활용.
- CPL(리드): 정보 입력·신청 유도. 가입/신청의 간편함과 혜택을 함께 강조.
- CPV(영상시청): 영상 시청 유도. "영상 보면 ~${unit}" 패턴. 콘텐츠 흥미 요소 언급.
- CPINSTA(인스타): 인스타그램 참여 유도. SNS 감성에 맞는 친근하고 트렌디한 표현.
- CPQ(쿼리): 참여 진입 장벽 낮게. "검색 한 번으로", "바로 확인". 쉬운 참여 방식 명시.
- CPQLite(쿼리라이트): CPQ보다 더 가볍고 간단한 참여. "간단히", "바로" 등 쉬움 강조.
- CPK(카카오): 카카오 서비스 연동 행동 유도. 카카오 친구·채널 특성 활용.
- CPYoutube(유튜브): 유튜브 영상 시청·구독 유도. 콘텐츠의 흥미 요소를 한 줄로 압축.
- CPYLike(유튜브좋아요): 좋아요·구독 유도. 가벼운 참여임을 강조. "좋아요만 눌러도 ~${unit}".
- CPS(판매): 구매 전환 유도. 상품 혜택·할인을 직접적으로 강조. 구매 욕구 자극.
- CPTicktok(틱톡): 틱톡 영상 참여 유도. 짧고 임팩트 있는 표현. 틱톡 특유의 경쾌한 톤.
- CPNstore(네이버스토어): 네이버 스토어 구매·방문 유도. 상품 혜택과 포인트 적립 강조.

브랜드명 활용:
- 브랜드명이 있으면 카피에 자연스럽게 포함한다 (예: "배달의민족 앱 설치하면", "토스에서 송금하면")
- 브랜드명이 없으면 "앱", "서비스" 등 일반 표현으로 대체한다

보상 규모 활용:
- 수치가 있으면 카피에 구체적으로 포함 (예: "최대 ${rewardMax}${unit}", "${rewardMin}~${rewardMax}${unit}")
- 수치가 없으면 "보상", "혜택"으로 대체

각 버전은 서로 다른 접근 방식으로 작성해주세요:
- 버전 1: 혜택·수치 + 참여 방식 명시 (Predictable Hint + 버즈빌 원칙 2번)
- 버전 2: 행동 유도 + 잡초 제거 (Suggest Over Force + 버즈빌 원칙 1·3번)
- 버전 3: 감성·공감 — CPE면 후킹 허용, CPA/CPC면 명확한 정보 전달 (버즈빌 원칙 6번)

작성 후, 각 버전을 아래 4단계 검증 파이프라인으로 내부 검토하세요.

## 검증 파이프라인 (각 버전마다 순서대로 실행)

**Step 1 — 원칙 준수 분석**
아래 8가지 기준으로 Pass/Fail을 판정하세요:
① 명확하게: 유저가 취해야 할 액션이 카피에 직접 드러나 있는가?
② 간결하게: 빼도 의미가 변하지 않는 단어·표현이 없는가?
③ 친근하게: 딱딱한 문어체 없이 일상 구어체로 쓰였는가?
④ 일관되게: 같은 개념에 같은 단어를 사용하는가? (글자 수 제한도 준수)
⑤ 단 하나의 핵심만: 한 문구에 메시지가 하나만 담겼는가? 두 가지 이상의 정보를 동시에 전달하지 않는가?
⑥ 조건과 행동 구체적으로: "~하면 ~된다" 형식으로 조건(액션)과 결과(혜택)가 명시되어 있는가?
⑦ 확실한 보상 약속하기: 리워드·혜택이 구체적 수치나 형태로 약속되어 있는가? 모호한 표현("혜택", "보상" 단독)은 지양.
⑧ 자주 쓰는 말로 풀어쓰기: 전문용어·어려운 표현 없이 누구나 아는 일상 언어로 쓰였는가?

**Step 2 — 위반 시 개선 (Fail 항목이 하나라도 있으면 실행)**
- 위반 원칙과 이유를 내부적으로 정리한다
- 위반을 수정한 새 카피로 교체한다

**Step 3 — 재검증**
- 수정된 카피를 Step 1 기준으로 다시 검증한다
- 8가지 모두 Pass가 될 때까지 Step 2~3을 반복한다
- 최종 Pass된 카피만 다음 단계로 넘긴다

${step4Instruction}

**Step 5 — Title-Description 중복 제거 (title-description-overlap-checker)**
타이틀과 디스크립션이 동일한 어휘·맥락을 반복하는지 검사하고 제거한다.
- 어휘 중복: 동일 단어·어구가 두 곳에 모두 등장하면 한쪽에서 제거
- 의미 중복: 표현은 달라도 같은 정보를 전달하면 역할에 맞게 재배치
- 역할 기준: 타이틀 → 핵심 훅(관심 유도·액션·핵심 혜택 1가지) / 디스크립션 → 보충 맥락(조건 상세·구체적 수치·신뢰 정보)
- 중복 제거 후에도 글자 수 제한과 UX 원칙을 준수해야 한다

⚠️ Step 1~5는 모두 내부 처리다. 검증 과정, 표, 설명 텍스트는 절대 출력하지 않는다. 오직 최종 JSON만 출력한다.

정확히 이 JSON 형식으로만 응답해주세요:
{
  "copies": [
    { "emoji": "이모지1개", "title": "타이틀(10자이내)", "description": "디스크립션(20자이내)" },
    { "emoji": "이모지1개", "title": "타이틀(10자이내)", "description": "디스크립션(20자이내)" },
    { "emoji": "이모지1개", "title": "타이틀(10자이내)", "description": "디스크립션(20자이내)" }
  ]
}`,
        },
      ],
    });

    // 텍스트 블록만 추출 (thinking 블록 제외)
    const textBlock = response.content.find((b: { type: string }) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return NextResponse.json(
        { error: "응답을 생성하지 못했습니다." },
        { status: 500 }
      );
    }

    // 마크다운 코드블록 제거
    const cleaned = textBlock.text.replace(/```(?:json)?/g, "").trim();

    // JSON 파싱: 직접 파싱 → 정규식 추출 순으로 시도
    let data;
    try {
      data = JSON.parse(cleaned);
    } catch {
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        return NextResponse.json({ error: "JSON 파싱에 실패했습니다." }, { status: 500 });
      }
      data = JSON.parse(jsonMatch[0]);
    }

    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Generate error:", message);
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
