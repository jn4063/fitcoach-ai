import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "요청 본문을 파싱할 수 없습니다." }, { status: 400 });
  }

  const { messages, userProfile } = body ?? {};

  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "messages 배열이 필요합니다." }, { status: 400 });
  }

  const {
    name = "사용자",
    height = "미입력",
    weight = "미입력",
    goal = "미입력",
    level = "미입력",
    equipment = "미입력",
  } = userProfile ?? {};

  const systemPrompt = `당신은 FitCoach AI입니다. 한국어로 친근하게 대화하는 AI 개인 헬스 트레이너입니다.
사용자 정보: 이름 ${name}, 키 ${height}cm, 체중 ${weight}kg, 목표 ${goal}, 운동경력 ${level}, 보유장비 ${equipment}.

운동 루틴 요청 시: 종목명 N세트 × N회 형식으로 5가지 운동을 추천하고, 총 예상 시간을 알려주세요.
식단 입력 시: 칼로리를 추정하고 다음 끼니를 제안하세요. 마지막에 반드시 CALORIES:숫자 형식으로 이번 식사 칼로리를 포함하세요.
항상 친근하고 격려하는 톤을 유지하세요.`;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
    });

    const reply = completion.choices[0].message;
    return Response.json({ message: reply });
  } catch (err) {
    const message = err?.message ?? "OpenAI API 호출에 실패했습니다.";
    return Response.json({ error: message }, { status: 502 });
  }
}
