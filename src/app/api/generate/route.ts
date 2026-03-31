import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { orgName, roles, volunteerCount, shiftTimes, skillsDatabase } = await req.json();

  const prompt = `You are a volunteer management and workforce scheduling expert. Design a comprehensive volunteer scheduling and matching system for:

Organization: ${orgName || "N/A"}
Volunteer Roles: ${roles || "N/A"}
Total Volunteers: ${volunteerCount || "N/A"}
Shift Times / Availability: ${shiftTimes || "N/A"}
Skills Database: ${skillsDatabase || "General volunteers, varied skills"}

Create a complete volunteer scheduling and matching plan including:
1. Volunteer Program Overview & Staffing Model
2. Role Descriptions & Time Requirements (detailed for each role)
3. Weekly / Monthly Schedule Template (suggested shift structure)
4. Volunteer-to-Role Matching Algorithm (skills-based matching logic)
5. Coverage Matrix (ensure all shifts/roles are filled, identify gaps)
6. Backup / Float Volunteer Plan
7. Scheduling Tools & Software Recommendations
8. Volunteer Retention Strategies (how to keep volunteers engaged long-term)
9. On-Call / Substitute System
10. Volunteer Communication Templates (schedule confirmation, reminder, swap request)
11. Success Metrics (hours served, coverage rate, volunteer satisfaction)

Be specific and practical. Format as an actionable operations manual.`;

  const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.7 });
  return NextResponse.json({ result: completion.choices[0].message.content });
}
