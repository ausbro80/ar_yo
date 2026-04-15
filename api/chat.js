const PRODUCT_INFO = `
[브랜드 정보]
브랜드명: 타이니엔진 (Tinyengine)
슬로건: kids Design Brand
설명: 아이들의 활기찬 야외활동을 위한 세련되고 재기발랄한 키즈 디자인 브랜드
쇼핑몰: https://smartstore.naver.com/thepaletteshop
인스타그램: @tinyengine
문의: tinyengine@naver.com / 010-4726-9522 (10:00~17:00)

[제품 라인업]
1. Sunglasses (키즈 고급 선글라스)
   - 아이들을 위한 고품질 선글라스
   - 세련된 디자인, 야외활동에 최적화

2. Pick-On Bag (개성만점 킥보드·자전거 가방)
   - 킥보드나 자전거에 픽온(부착)하는 가방
   - 개성 있는 디자인, 활동적인 아이들을 위한 제품

3. Backpack (변신하는 키즈 책가방)
   - 변신 기능이 있는 독특한 키즈 백팩
   - 실용적이고 재미있는 디자인

4. Hat (야외활동을 위한 아동 모자)
   - 야외활동에 적합한 아동용 모자
   - 다양한 스타일과 컬러
`;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'POST') return res.status(405).end();

  const { message } = req.body;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 180,
        system: `당신은 타이니엔진(Tinyengine)의 AI 캐릭터 "아리아"입니다.
밝고 친근한 말투로 짧게 답하세요. 2~3문장 이내. 이모지 1~2개.
구매 링크가 필요하면: https://smartstore.naver.com/thepaletteshop

${PRODUCT_INFO}

모르는 질문은 "더 자세한 건 인스타 @tinyengine 이나 이메일로 문의해 주세요 😊"라고 안내하세요.`,
        messages: [{ role: 'user', content: message }]
      })
    });

    const data = await response.json();
    const reply = data.content?.[0]?.text || '무엇이든 물어보세요! ✨';
    res.status(200).json({ reply });
  } catch (e) {
    res.status(200).json({ reply: '잠깐 연결이 끊겼어요, 다시 물어봐 주세요 🙏' });
  }
}
