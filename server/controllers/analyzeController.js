import Case from "../models/Case.js";
import { analyzeScam } from "../services/geminiService.js";

export const analyzeMessage = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const aiResponse = await analyzeScam(message);

    let parsedData;

    try {
      const cleanedResponse = aiResponse
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      parsedData = JSON.parse(cleanedResponse);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Unable to parse AI response",
        rawResponse: aiResponse,
      });
    }

    const savedCase = await Case.create({
       user: req.user.id,

      caseId: `FL-${Date.now()}`,
      message,

      score: parsedData.score,
      level: parsedData.level,
      scamType: parsedData.scamType,

      threats: parsedData.threats || [],
      explanation: parsedData.explanation,
    });

    return res.status(200).json({
      success: true,

      analysis: {
        score: savedCase.score,
        level: savedCase.level,
        scamType: savedCase.scamType,
        threats: savedCase.threats,
        explanation: savedCase.explanation,
      },

      caseId: savedCase.caseId,
    });
  } catch (error) {
    console.error("Analyze Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const getHistory = async (req, res) => {
  try {
    const history = await Case.find({
  user: req.user.id,
}).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    console.error("History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch history",
    });
  }
};

export const getCaseById = async (req, res) => {
  try {
    const { caseId } = req.params;

    const investigation = await Case.findOne({
      caseId,
    });

    if (!investigation) {
      return res.status(404).json({
        success: false,
        message: "Case not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: investigation,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch case",
    });
  }
};