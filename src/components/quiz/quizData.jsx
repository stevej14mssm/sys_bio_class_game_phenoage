export const quizQuestions = [
  {
    id: 1,
    question: "What is the main purpose of PhenoAge as described in Levine et al. (2018)?",
    options: [
      "To calculate exact lifespan predictions",
      "To estimate biological age using clinical biomarkers",
      "To replace traditional blood tests",
      "To diagnose specific diseases"
    ],
    correct: 1,
    explanation: "PhenoAge was developed to estimate biological age—how old your body appears to be based on clinical biomarkers—which can differ from your chronological age and better predicts health outcomes."
  },
  {
    id: 2,
    question: "How many clinical biomarkers are used in the PhenoAge calculation?",
    options: [
      "5 biomarkers",
      "7 biomarkers",
      "9 biomarkers",
      "12 biomarkers"
    ],
    correct: 2,
    explanation: "PhenoAge uses 9 clinical biomarkers plus chronological age. These include albumin, creatinine, glucose, C-reactive protein, lymphocyte percent, mean cell volume, red blood cell distribution width, alkaline phosphatase, and white blood cell count."
  },
  {
    id: 3,
    question: "Which dataset was primarily used to develop the PhenoAge model?",
    options: [
      "UK Biobank",
      "Framingham Heart Study",
      "NHANES III",
      "Medicare claims data"
    ],
    correct: 2,
    explanation: "The PhenoAge model was developed using NHANES III (National Health and Nutrition Examination Survey) data, which provided comprehensive clinical measurements and mortality follow-up for a large representative sample of the US population."
  },
  {
    id: 4,
    question: "What does a PhenoAge higher than chronological age suggest?",
    options: [
      "Better than average health",
      "Normal aging process",
      "Accelerated biological aging",
      "Measurement error"
    ],
    correct: 2,
    explanation: "When PhenoAge exceeds chronological age, it indicates accelerated biological aging—meaning your body shows signs of being older than your actual years, which is associated with increased mortality and disease risk."
  },
  {
    id: 5,
    question: "Which of these is NOT one of the 9 PhenoAge biomarkers?",
    options: [
      "Albumin",
      "Cholesterol",
      "C-reactive protein",
      "Glucose"
    ],
    correct: 1,
    explanation: "Cholesterol is not included in the PhenoAge biomarkers. The 9 markers are: albumin, creatinine, glucose, C-reactive protein, lymphocyte %, mean cell volume, red cell distribution width, alkaline phosphatase, and white blood cell count."
  },
  {
    id: 6,
    question: "What does C-reactive protein (CRP) in PhenoAge primarily indicate?",
    options: [
      "Kidney function",
      "Liver health",
      "Systemic inflammation",
      "Blood sugar levels"
    ],
    correct: 2,
    explanation: "C-reactive protein is a marker of systemic inflammation. Elevated CRP levels are associated with various age-related diseases and accelerated aging, making it a key component of biological age estimation."
  },
  {
    id: 7,
    question: "According to the paper, PhenoAge predicts mortality better than which measure?",
    options: [
      "Body mass index (BMI)",
      "Chronological age alone",
      "Blood pressure",
      "Heart rate"
    ],
    correct: 1,
    explanation: "A key finding was that PhenoAge predicted mortality and healthspan better than chronological age alone. This demonstrates that biological aging rate varies between individuals and can be captured through biomarkers."
  },
  {
    id: 8,
    question: "What type of statistical model was used to develop PhenoAge?",
    options: [
      "Linear regression",
      "Gompertz mortality model",
      "Random forest",
      "Neural network"
    ],
    correct: 1,
    explanation: "PhenoAge was derived using a Gompertz mortality model, which describes the exponential increase in mortality risk with age. This approach allowed the researchers to weight each biomarker by its contribution to mortality risk."
  },
  {
    id: 9,
    question: "Red cell distribution width (RDW) in PhenoAge reflects variation in:",
    options: [
      "White blood cell types",
      "Platelet size",
      "Red blood cell size",
      "Hemoglobin levels"
    ],
    correct: 2,
    explanation: "Red cell distribution width measures the variation in red blood cell sizes. Higher RDW indicates greater heterogeneity, which has been linked to inflammation, nutritional deficiencies, and increased mortality risk."
  },
  {
    id: 10,
    question: "What is a key advantage of PhenoAge over other biological age measures?",
    options: [
      "It requires genetic testing",
      "It uses routinely collected clinical data",
      "It measures telomere length",
      "It needs specialized equipment"
    ],
    correct: 1,
    explanation: "A major advantage of PhenoAge is that it uses biomarkers from standard clinical blood tests, making it accessible and practical for widespread use without requiring specialized or expensive testing."
  }
];

export const biomarkers = [
  {
    name: "Albumin",
    abbreviation: "ALB",
    icon: "💧",
    category: "liver",
    description: "A protein made by the liver that reflects nutritional status and liver function. Lower levels are associated with increased mortality risk.",
    unit: "g/dL",
    normalRange: "3.5-5.0"
  },
  {
    name: "Creatinine",
    abbreviation: "CREAT",
    icon: "🫘",
    category: "kidney",
    description: "A waste product from muscle metabolism filtered by kidneys. Higher levels may indicate declining kidney function.",
    unit: "mg/dL",
    normalRange: "0.7-1.3"
  },
  {
    name: "Glucose",
    abbreviation: "GLU",
    icon: "🍬",
    category: "metabolic",
    description: "Blood sugar level that reflects metabolic health. Elevated fasting glucose is associated with accelerated aging.",
    unit: "mg/dL",
    normalRange: "70-100"
  },
  {
    name: "C-Reactive Protein",
    abbreviation: "CRP",
    icon: "🔥",
    category: "immune",
    description: "A marker of systemic inflammation produced by the liver. Elevated levels indicate inflammatory processes linked to aging.",
    unit: "mg/L",
    normalRange: "<3.0"
  },
  {
    name: "Lymphocyte %",
    abbreviation: "LYMPH%",
    icon: "🛡️",
    category: "immune",
    description: "Percentage of white blood cells that are lymphocytes. Reflects immune system status and function.",
    unit: "%",
    normalRange: "20-40"
  },
  {
    name: "Mean Cell Volume",
    abbreviation: "MCV",
    icon: "🔴",
    category: "blood",
    description: "Average size of red blood cells. Abnormal values can indicate nutritional deficiencies or bone marrow issues.",
    unit: "fL",
    normalRange: "80-100"
  },
  {
    name: "Red Cell Distribution Width",
    abbreviation: "RDW",
    icon: "📊",
    category: "blood",
    description: "Variation in red blood cell sizes. Higher variation is associated with inflammation and increased mortality.",
    unit: "%",
    normalRange: "11.5-14.5"
  },
  {
    name: "Alkaline Phosphatase",
    abbreviation: "ALP",
    icon: "🦴",
    category: "liver",
    description: "An enzyme found in liver and bones. Elevated levels may indicate liver disease or bone disorders.",
    unit: "U/L",
    normalRange: "44-147"
  },
  {
    name: "White Blood Cell Count",
    abbreviation: "WBC",
    icon: "⚪",
    category: "immune",
    description: "Total number of white blood cells indicating immune activity. Elevated counts suggest infection or inflammation.",
    unit: "×10³/μL",
    normalRange: "4.5-11.0"
  }
];