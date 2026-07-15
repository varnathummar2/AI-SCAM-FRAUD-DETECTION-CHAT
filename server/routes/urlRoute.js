import express from "express";
import Case from "../models/Case.js";
import { analyzeUrl } from "../services/geminiService.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || !url.trim()) {
      return res.status(400).json({
        success: false,
        message: "URL is required",
      });
    }

    const aiResponse = await analyzeUrl(url);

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
      caseId: `URL-${Date.now()}`,
      message: url,

      score: parsedData.score,
      level: parsedData.level,
      scamType: parsedData.scamType,

      threats: parsedData.threats || [],
      explanation: parsedData.explanation,
    });

    return res.status(200).json({
      success: true,

      caseId: savedCase.caseId,

      analysis: {
        score: savedCase.score,
        level: savedCase.level,
        scamType: savedCase.scamType,
        threats: savedCase.threats,
        explanation: savedCase.explanation,
      },
    });

  } catch (error) {
    console.error("URL Analysis Error:", error);

    return res.status(500).json({
      success: false,
      message: "URL analysis failed",
    });
  }
});

export default router;