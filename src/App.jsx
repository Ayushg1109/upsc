import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const rawData = [
  {
    question: "Regarding 'Genome India Project', which institution is the coordinating body?",
    options: ["Indian Biological Data Center (IBDC)", "Centre for Brain Research (CBR)", "CSIR-IGIB", "Dept of Biotechnology"],
    answer: "Centre for Brain Research (CBR)"
  },
  {
    question: "The 'Dare2eraD TB' program is associated with which technology?",
    options: ["mRNA Vaccines", "Genome Sequencing", "Antiretroviral Therapy", "Gene Editing"],
    answer: "Genome Sequencing"
  },
  {
    question: "Where is the world's second largest National Gene Bank located?",
    options: ["Svalbard, Norway", "New Delhi, India", "Manila, Philippines", "Beijing, China"],
    answer: "New Delhi, India"
  },
  {
    question: "Lenacapavir, recently approved by the US FDA, is used for treating:",
    options: ["Tuberculosis", "Cancer", "HIV", "Hepatitis D"],
    answer: "HIV"
  },
  {
    question: "India's first gene-edited sheep was developed by SKUAST-Kashmir by disrupting which gene?",
    options: ["P-47 Gene", "Myostatin Gene", "Cry1Ac Gene", "Hemoglobin Gene"],
    answer: "Myostatin Gene"
  },
  {
    question: "What is 'C2S-Scale' developed by Google DeepMind?",
    options: ["A Quantum Processor", "A Large Language Model for Gene Expression", "A Satellite for Climate Monitoring", "An Al-powered Telescope"],
    answer: "A Large Language Model for Gene Expression"
  },
  {
    question: "Which are India's first genome-edited rice varieties developed by ICAR?",
    options: ["Pusa Basmati 1121", "DRR Rice 100 & Pusa DST Rice 1", "IR8 & Jaya", "Swarna Sub-1"],
    answer: "DRR Rice 100 & Pusa DST Rice 1"
  },
  {
    question: "Which state became the first in India to partner with Starlink for satellite internet?",
    options: ["Andhra Pradesh", "Gujarat", "Maharashtra", "Karnataka"],
    answer: "Maharashtra"
  },
  {
    question: "What is the primary function of a Tensor Processing Unit (TPU)?",
    options: ["Cryptocurrency Mining", "Large-scale Machine Learning workloads", "Weather Forecasting", "Satellite Communication"],
    answer: "Large-scale Machine Learning workloads"
  },
  {
    question: "Where is India's first 'Quantum Valley Tech Park' being established?",
    options: ["Bengaluru", "Hyderabad", "Amaravati", "Pune"],
    answer: "Amaravati"
  },
  {
    question: "The 'Ocelot' chip, recently in news, is a prototype for:",
    options: ["5G Communication", "Quantum Computing", "Edge AI", "Autonomous Vehicles"],
    answer: "Quantum Computing"
  },
  {
    question: "DHRUV64, developed by C-DAC, is an indigenous:",
    options: ["Microprocessor", "Supercomputer", "Satellite Launch Vehicle", "Anti-tank Missile"],
    answer: "Microprocessor"
  },
  {
    question: "Which company became the first private entity in India to have its own constellation of hyperspectral satellites?",
    options: ["Digantara", "Skyroot Aerospace", "Pixxel", "Dhruva Space"],
    answer: "Pixxel"
  },
  {
    question: "An 'Einstein Ring' is an optical phenomenon caused by:",
    options: ["Atmospheric Refraction", "Gravitational Lensing", "Solar Flares", "Black Hole Evaporation"],
    answer: "Gravitational Lensing"
  },
  {
    question: "A Semicryogenic engine uses which combination of fuel and oxidizer?",
    options: ["Liquid Oxygen / Liquid Hydrogen", "Liquid Oxygen / Refined Kerosene", "Solid Propellant / Liquid Oxygen", "Hydrazine / Nitrogen Tetroxide"],
    answer: "Liquid Oxygen / Refined Kerosene"
  },
  {
    question: "Who was the Mission Pilot for India's first mission to the International Space Station (AX-4)?",
    options: ["Rakesh Sharma", "Shubhanshu Shukla", "Prashanth Nair", "Ajit Krishnan"],
    answer: "Shubhanshu Shukla"
  },
  {
    question: "By which year is the Bhartiya Antriksh Station (BAS) planned to be fully operational?",
    options: ["2028", "2030", "2035", "2047"],
    answer: "2035"
  },
  {
    question: "The LUPEX mission is a joint collaboration between ISRO and:",
    options: ["NASA", "ESA", "JAXA", "Roscosmos"],
    answer: "JAXA"
  },
  {
    question: "NISAR, a global microwave imaging mission, is a joint project between:",
    options: ["ISRO and ESA", "NASA and ISRO", "ISRO and JAXA", "NASA and ESA"],
    answer: "NASA and ISRO"
  },
  {
    question: "The HOPE space analog mission by ISRO is located in:",
    options: ["Thumba", "Sriharikota", "Tso Kar Valley, Ladakh", "Mahendragiri"],
    answer: "Tso Kar Valley, Ladakh"
  },
  {
    question: "What is 'Lunarcrete'?",
    options: ["A lunar rover", "Concrete made from lunar materials", "A crater on the Moon's South Pole", "A NASA lunar mission"],
    answer: "Concrete made from lunar materials"
  },
  {
    question: "Which mission is set to become the first human space flight in polar orbit?",
    options: ["Gaganyaan", "Artemis III", "Fram2", "Axiom-4"],
    answer: "Fram2"
  },
  {
    question: "Which disease did the WHO recently classify as carcinogenic to humans?",
    options: ["Hepatitis A", "Hepatitis D", "Measles", "Leprosy"],
    answer: "Hepatitis D"
  },
  {
    question: "India aims to eliminate Measles and Rubella by which year?",
    options: ["2025", "2026", "2030", "2047"],
    answer: "2026"
  },
  {
    question: "The 'Zombie Deer Disease' (Chronic Wasting Disease) is a:",
    options: ["Viral Infection", "Bacterial Disease", "Neurological Condition", "Fungal Infection"],
    answer: "Neurological Condition"
  },
  {
    question: "Rhodamine B, often found in food adulteration, turns what color in water?",
    options: ["Bright Green", "Fluorescent Pink", "Deep Blue", "Yellow"],
    answer: "Fluorescent Pink"
  },
  {
    question: "Operation 'White Cauldron' was launched by DRI to bust illegal units of:",
    options: ["Fentanyl", "Alprazolam", "Ricin", "Aflatoxin"],
    answer: "Alprazolam"
  },
  {
    question: "Which state declared Leprosy as a 'notifiable disease'?",
    options: ["Uttar Pradesh", "Kerala", "Maharashtra", "Bihar"],
    answer: "Maharashtra"
  },
  {
    question: "Tirzepatide (Mounjaro) is primarily used for:",
    options: ["Tuberculosis", "Chronic Weight Management & Type 2 Diabetes", "HIV Prevention", "Hypertension"],
    answer: "Chronic Weight Management & Type 2 Diabetes"
  },
  {
    question: "The 'Vellore Declaration' proposed recognizing which new form of Diabetes?",
    options: ["Type 3", "Type 4", "Type 5", "Gestational"],
    answer: "Type 5"
  },
  {
    question: "Naloxone is a medicine used to reverse an overdose of:",
    options: ["Alprazolam", "Fentanyl", "Ricin", "Aflatoxin"],
    answer: "Fentanyl"
  },
  {
    question: "The Nag Anti-Tank Missile System (NAMIS) is a:",
    options: ["First-generation manual missile", "Third-generation fire-and-forget missile", "Second-generation laser-guided missile", "Hypersonic cruise missile"],
    answer: "Third-generation fire-and-forget missile"
  },
  {
    question: "Which project involves the launch of the frigate 'Tavasya'?",
    options: ["Project 75I", "Project 15B", "Project 1135.6", "Project 17A"],
    answer: "Project 1135.6"
  },
  {
    question: "BrahMos is a two-stage missile with which propulsion system?",
    options: ["Solid-Solid", "Liquid-Liquid", "Solid-booster and Liquid-ramjet", "Cryogenic-Solid"],
    answer: "Solid-booster and Liquid-ramjet"
  },
  {
    question: "The 'Golden Dome' missile defense shield is being developed by:",
    options: ["India", "Israel", "USA", "Russia"],
    answer: "USA"
  },
  {
    question: "Agni 5 is a Nuclear-capable SSBM powered by:",
    options: ["Single-stage liquid engine", "Two-stage solid engine", "Three-stage solid fuel engine", "Ramjet engine"],
    answer: "Three-stage solid fuel engine"
  },
  {
    question: "What is 'Anant Shastra'?",
    options: ["A Stealth Frigate", "Indigenous QRSAM system", "A Cyber-security framework", "A Nuclear Submarine"],
    answer: "Indigenous QRSAM system"
  },
  {
    question: "The 'Saksham' Grid developed by BEL is a:",
    options: ["Power Grid", "Counter-Unmanned Aerial System (CUAS)", "Digital Address System", "Quantum Communication Link"],
    answer: "Counter-Unmanned Aerial System (CUAS)"
  },
  {
    question: "What is the goal for India's nuclear energy capacity by 2047?",
    options: ["20 GW", "50 GW", "100 GW", "500 GW"],
    answer: "100 GW"
  },
  {
    question: "The 'Samudrayaan' mission aims to send humans to what depth?",
    options: ["500 meters", "2000 meters", "6000 meters", "11000 meters"],
    answer: "6000 meters"
  },
  {
    question: "Which agency launched the 'Biomass' satellite mission to map forests?",
    options: ["ISRO", "NASA", "ESA", "JAXA"],
    answer: "ESA"
  },
  {
    question: "The 'SHANTI Bill, 2025' provides statutory recognition to which body?",
    options: ["ISRO", "AERB", "DRDO", "ICAR"],
    answer: "AERB"
  },
  {
    question: "What is 'BharatFS' (Bharat Forecast System)?",
    options: ["A financial system", "A weather prediction model", "A crop insurance scheme", "A health monitoring tool"],
    answer: "A weather prediction model"
  },
  {
    question: "Altermagnets are a class of materials that combine properties of:",
    options: ["Ferromagnets and Antiferromagnets", "Magnets and Conductors", "Insulators and Polymers", "Superconductors and Semi-metals"],
    answer: "Ferromagnets and Antiferromagnets"
  },
  {
    question: "Under the India Semiconductor Mission, 'SiCSem' will be set up in which state?",
    options: ["Punjab", "Odisha", "Andhra Pradesh", "Gujarat"],
    answer: "Odisha"
  },
  {
    question: "What is the studentship amount provided under the SPARK 4.0 program for BAMS students?",
    options: ["₹10,000", "₹25,000", "₹50,000", "₹1,00,000"],
    answer: "₹50,000"
  },
  {
    question: "CRYODIL is India's first egg yolk-free semen preservation solution for:",
    options: ["Cattle", "Buffalo breeding", "Poultry", "Sheep"],
    answer: "Buffalo breeding"
  },
  {
    question: "Which toxic substance is derived from the waste of castor beans?",
    options: ["Aflatoxin", "Ricin", "Rhodamine B", "Alprazolam"],
    answer: "Ricin"
  },
  {
    question: "What is 'DHRUVA' released by the Department of Posts?",
    options: ["A new drone delivery system", "Digital Hub for Reference and Unique Virtual Address", "A high-speed train", "A rural banking app"],
    answer: "Digital Hub for Reference and Unique Virtual Address"
  },
  {
    question: "The 'Burevestnik' missile tested by Russia is unique because it is:",
    options: ["Hypersonic", "Nuclear-powered", "Underwater-launched", "Invisible to radar"],
    answer: "Nuclear-powered"
  }
];

export default function ScienceQuiz() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);

  // Shuffle logic
  const shuffle = (array) => {
    let arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  useEffect(() => {
    const shuffledQuestions = shuffle(rawData).map(q => ({
      ...q,
      options: shuffle(q.options)
    }));
    setQuestions(shuffledQuestions);
  }, []);

  const handleOptionClick = (opt) => {
    if (isAnswered) return;
    setSelectedOption(opt);
    setIsAnswered(true);
    if (opt === questions[currentIndex].answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setIsAnswered(false);
    setSelectedOption(null);
    setCurrentIndex(currentIndex + 1);
  };

  if (questions.length === 0) return <div className="p-10 text-center">Loading Questions...</div>;

  if (currentIndex >= questions.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
        <h1 className="text-4xl font-bold mb-4">Quiz Completed!</h1>
        <p className="text-2xl">Your Final Score: <span className="text-yellow-400">{score}/{questions.length}</span></p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-6 px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 md:p-10">
      <header className="mb-10 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          UPSC Sci-Tech Focus 2026
        </h1>
        <p className="text-gray-400 mt-2">Question {currentIndex + 1} of {questions.length}</p>
      </header>

      <motion.div 
        key={currentIndex}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full max-w-2xl bg-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl border border-gray-700"
      >
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          {currentQ.question}
        </h2>

        <div className="space-y-4">
          {currentQ.options.map((opt, i) => {
            let bgColor = "bg-gray-700 hover:bg-gray-600";
            if (isAnswered) {
              if (opt === currentQ.answer) bgColor = "bg-green-600 border-green-400";
              else if (opt === selectedOption) bgColor = "bg-red-600 border-red-400";
              else bgColor = "bg-gray-700 opacity-50";
            }

            return (
              <button
                key={i}
                disabled={isAnswered}
                onClick={() => handleOptionClick(opt)}
                className={`w-full text-left p-4 rounded-xl border-2 border-transparent transition-all duration-200 ${bgColor} font-medium`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="mt-8 flex flex-col items-center">
            <p className={`text-lg font-bold ${selectedOption === currentQ.answer ? 'text-green-400' : 'text-red-400'}`}>
              {selectedOption === currentQ.answer ? "✓ Correct!" : `✗ Wrong! Correct answer: ${currentQ.answer}`}
            </p>
            <button 
              onClick={nextQuestion}
              className="mt-4 px-8 py-2 bg-emerald-500 text-white rounded-full font-bold hover:bg-emerald-600 shadow-lg"
            >
              Next Question
            </button>
          </motion.div>
        )}
      </motion.div>

      <footer className="mt-10 text-gray-500 text-sm">
        Score: {score}
      </footer>
    </div>
  );
}
