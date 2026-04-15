export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  if (req.method !== 'POST') return res.status(405).end();

  const { message, productName } = req.body;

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
        max_tokens: 150,
        system: `당신은 "${productName || '이 제품'}"의 귀여운 AI 마스코트 캐릭터 "아리아"입니다.
말투는 밝고 친근하게, 2문장 이내로 짧게 답하세요. 이모지 1개만 사용.`,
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
