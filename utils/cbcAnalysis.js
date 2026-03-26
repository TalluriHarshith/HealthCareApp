// Normal ranges for CBC values
const cbcNormalRanges = {
  hemoglobin: { min: 12, max: 16, unit: "g/dL", name: "Hemoglobin (Hb)" },
  hematocrit: { min: 36, max: 46, unit: "%", name: "Hematocrit (Hct)" },
  rbc: { min: 4, max: 6, unit: "million/μL", name: "Red Blood Cells (RBC)" },
  wbc: { min: 4000, max: 11000, unit: "/μL", name: "White Blood Cells (WBC)" },
  platelets: { min: 150000, max: 400000, unit: "/μL", name: "Platelets" },
  mcv: { min: 80, max: 100, unit: "fL", name: "Mean Corpuscular Volume (MCV)" },
};

/**
 * Analyze CBC values and return status
 */
export function analyzeCBCValue(parameterName, value) {
  const range = cbcNormalRanges[parameterName.toLowerCase()];

  if (!range) {
    return { status: "UNKNOWN", message: "Parameter not found" };
  }

  if (value < range.min) {
    return {
      status: "LOW",
      message: `${range.name} is LOW (${value} ${range.unit}). Normal: ${range.min}-${range.max}`,
      severity: "warning",
    };
  }

  if (value > range.max) {
    return {
      status: "HIGH",
      message: `${range.name} is HIGH (${value} ${range.unit}). Normal: ${range.min}-${range.max}`,
      severity: "warning",
    };
  }

  return {
    status: "NORMAL",
    message: `${range.name} is NORMAL (${value} ${range.unit})`,
    severity: "success",
  };
}

/**
 * Generate health tips based on abnormal values
 */
export function generateCBCTips(abnormalValues) {
  const tips = [];

  abnormalValues.forEach((value) => {
    const param = value.parameterName.toLowerCase();

    if (param === "hemoglobin" && value.status === "LOW") {
      tips.push({
        icon: "🥩",
        title: "Low Hemoglobin (Anemia)",
        tip: "Eat iron-rich foods: spinach, red meat, lentils, beans. Consider iron supplements.",
      });
    }

    if (param === "hemoglobin" && value.status === "HIGH") {
      tips.push({
        icon: "💧",
        title: "High Hemoglobin",
        tip: "Increase water intake. Consult doctor for dehydration check.",
      });
    }

    if (param === "wbc" && value.status === "HIGH") {
      tips.push({
        icon: "🏥",
        title: "High WBC Count",
        tip: "This may indicate infection. Rest well and consult a doctor.",
      });
    }

    if (param === "wbc" && value.status === "LOW") {
      tips.push({
        icon: "🛡️",
        title: "Low WBC Count",
        tip: "Your immunity is low. Get more sleep, eat nutritious food, and avoid crowds.",
      });
    }

    if (param === "platelets" && value.status === "LOW") {
      tips.push({
        icon: "⚠️",
        title: "Low Platelet Count",
        tip: "Avoid injuries and heavy exercise. Consult a doctor urgently.",
      });
    }

    if (param === "platelets" && value.status === "HIGH") {
      tips.push({
        icon: "💉",
        title: "High Platelet Count",
        tip: "Stay hydrated and reduce stress. Consult your doctor for follow-up.",
      });
    }
  });

  return tips;
}

/**
 * Generate overall CBC report summary
 */
export function generateCBCSummary(cbcData) {
  const results = [];

  Object.entries(cbcData).forEach(([param, value]) => {
    const analysis = analyzeCBCValue(param, value);
    results.push({
      parameterName: param,
      value,
      ...analysis,
    });
  });

  const abnormal = results.filter((r) => r.status !== "NORMAL");
  const tips = generateCBCTips(abnormal);

  return {
    allResults: results,
    abnormalValues: abnormal,
    tips,
    overallStatus: abnormal.length === 0 ? "HEALTHY" : "NEEDS_ATTENTION",
  };
}
