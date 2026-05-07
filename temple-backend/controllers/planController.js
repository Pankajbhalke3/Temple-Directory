const Temple = require("../models/Temple");
const OpenAI = require("openai");

let openai = null;

if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

exports.generatePlan = async (req, res) => {
  try {
    const { templeIds, budget, priority } = req.body;

    const temples = await Temple.find({
      _id: { $in: templeIds }
    });

    if (!temples.length) {
      return res.status(400).json({
        message: "No temples selected"
      });
    }

    const templeNames = temples.map(t => t.name).join(", ");

    // If AI available
    if (openai) {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a professional temple travel planner."
          },
          {
            role: "user",
            content: `
Create a temple visit plan for:
Temples: ${templeNames}
Budget: ₹${budget}
Priority: ${priority}

Provide:
1. Suggested visiting order
2. Estimated time at each temple
3. Travel tips
4. Budget distribution
5. Best time to visit
6. Food suggestions
7. Final summary
            `
          }
        ]
      });

      return res.json({
        plan: completion.choices[0].message.content
      });
    }

    // Fallback (No AI quota)
    const fallbackPlan = `
Temple Visit Plan:

Temples Selected:
${templeNames}

Priority: ${priority}
Budget: ₹${budget}

Suggested Order:
${temples.map((t, i) => `${i + 1}. ${t.name}`).join("\n")}

Tip:
Start early morning for peaceful darshan.
Keep part of budget for prasad and travel.
`;

    res.json({ plan: fallbackPlan });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error generating plan" });
  }
};
