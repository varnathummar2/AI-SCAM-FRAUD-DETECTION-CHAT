import jsPDF from "jspdf";

const generatePdf = (data) => {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("FraudLens AI Investigation Report", 20, 20);

  doc.setFontSize(12);

  doc.text(
    `Case ID: ${data.caseId || "N/A"}`,
    20,
    40
  );

  doc.text(
    `Risk Score: ${data.score}`,
    20,
    50
  );

  doc.text(
    `Threat Level: ${data.level}`,
    20,
    60
  );

  doc.text(
    `Scam Type: ${data.scamType}`,
    20,
    70
  );

  doc.text("Threats:", 20, 90);

  let y = 100;

  data.threats?.forEach((threat) => {
    doc.text(`• ${threat}`, 25, y);
    y += 10;
  });

  y += 10;

  doc.text("AI Explanation:", 20, y);

  y += 10;

  const lines = doc.splitTextToSize(
    data.explanation || "",
    160
  );

  doc.text(lines, 20, y);

  doc.save(
    `FraudLens_Report_${Date.now()}.pdf`
  );
};

export default generatePdf;