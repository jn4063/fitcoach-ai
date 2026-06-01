const OpenAI = require("openai");
const fs = require("fs");
const path = require("path");

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * 사용자 프로필을 받아 맞춤형 운동 루틴 텍스트를 반환한다.
 *
 * @param {Object} profile
 * @param {number} profile.height         - 키 (cm)
 * @param {number} profile.weight         - 체중 (kg)
 * @param {number} profile.age            - 나이
 * @param {"남성"|"여성"} profile.gender  - 성별
 * @param {string} profile.goal           - 운동 목표 (예: "근비대", "체중 감량")
 * @param {"초보"|"중급"|"고급"} profile.experience - 운동 경력
 * @param {string[]} profile.equipment    - 보유 장비 목록 (예: ["바벨", "덤벨"])
 * @param {string[]} profile.targetMuscles - 목표 부위 (예: ["가슴", "삼두"])
 * @param {number} profile.days           - 주간 운동 일수
 * @returns {Promise<string>}             - 생성된 운동 루틴 텍스트
 */
async function generateRoutine(profile) {
  const templatePath = path.join(
    __dirname,
    "../assets/prompt_templates.md"
  );
  const templateRaw = fs.readFileSync(templatePath, "utf-8");

  const templateMatch = templateRaw.match(
    /## 템플릿 1: 운동 루틴 생성[\s\S]*?```([\s\S]*?)```/
  );
  if (!templateMatch) {
    throw new Error("운동 루틴 템플릿을 찾을 수 없습니다.");
  }

  const prompt = templateMatch[1]
    .replace("{{height}}", profile.height)
    .replace("{{weight}}", profile.weight)
    .replace("{{age}}", profile.age)
    .replace("{{gender}}", profile.gender)
    .replace("{{goal}}", profile.goal)
    .replace("{{experience}}", profile.experience)
    .replace("{{equipment}}", profile.equipment.join(", "))
    .replace("{{target_muscles}}", profile.targetMuscles.join(", "))
    .replace("{{days}}", profile.days);

  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
    max_tokens: 1500,
  });

  return response.choices[0].message.content.trim();
}

module.exports = { generateRoutine };

// 직접 실행 시 예시 프로필로 테스트
if (require.main === module) {
  const exampleProfile = {
    height: 175,
    weight: 75,
    age: 28,
    gender: "남성",
    goal: "근비대",
    experience: "중급",
    equipment: ["바벨", "덤벨", "케이블"],
    targetMuscles: ["가슴", "삼두"],
    days: 4,
  };

  generateRoutine(exampleProfile)
    .then((routine) => {
      console.log("=== 생성된 운동 루틴 ===\n");
      console.log(routine);
    })
    .catch((err) => {
      console.error("루틴 생성 실패:", err.message);
      process.exit(1);
    });
}
