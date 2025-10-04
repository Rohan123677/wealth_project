"use client";
import React, { useState } from "react";

export default function RoboAdvisorForm({ onSubmit }) {
  console.log('RoboAdvisorForm rendered with onSubmit:', !!onSubmit);

  const steps = [
    "Demographics",
    "Financial Situation",
    "Risk Appetite",
    "Investments",
    "Debts",
    "Insurance",
    "Financial Literacy",
    "Goals",
  ];

  const [step, setStep] = useState(0);
  const [responses, setResponses] = useState({});

  const handleChange = (key, value) => {
    setResponses({ ...responses, [key]: value });
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("✅ Form submitted:", responses);

    // Call the onSubmit callback with responses
    if (onSubmit) {
      onSubmit(responses);
    } else {
      alert("Form submitted! Check console for JSON data.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">Robo-Advisor Questionnaire</h1>
      <p className="text-center mb-6 text-gray-600">
        Step {step + 1} of {steps.length}: <b>{steps[step]}</b>
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Demographics */}
        {step === 0 && (
          <div className="space-y-4">
            <label className="block">
              Age:
              <input
                type="number"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("age", e.target.value)}
              />
            </label>
            <label className="block">
              Gender:
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("gender", e.target.value)}
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label className="block">
              Education:
              <input
                type="text"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("education", e.target.value)}
              />
            </label>
            <label className="block">
              Employment Status:
              <input
                type="text"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("employment_status", e.target.value)}
              />
            </label>
            <label className="block">
              Household Income:
              <input
                type="number"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("household_income", e.target.value)}
              />
            </label>
          </div>
        )}

        {/* Step 2: Financial Situation */}
        {step === 1 && (
          <div className="space-y-4">
            <label className="block">
              How satisfied are you with your financial condition? (1–10)
              <input
                type="number"
                min="1"
                max="10"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("fin_satisfaction", e.target.value)}
              />
            </label>
            <label className="block">
              Do you spend more, less, or about equal to income?
              <input
                type="text"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("spending_vs_income", e.target.value)}
              />
            </label>
            <label className="block">
              Difficulty covering monthly expenses? (Yes/No)
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("difficulty_expenses", e.target.value)}
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
            <label className="block">
              Emergency fund (3 months)?
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("emergency_fund", e.target.value)}
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
            <label className="block">
              Can raise ₹1.5 lakh in an emergency? (Yes/No)
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("emergency_raise", e.target.value)}
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
          </div>
        )}

        {/* Step 3: Risk Appetite */}
        {step === 2 && (
          <div className="space-y-4">
            <label className="block">
              Willingness to take risks (1–10):
              <input
                type="number"
                min="1"
                max="10"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("risk_willingness", e.target.value)}
              />
            </label>
            <label className="block">
              Confidence in achieving financial goals (1–10):
              <input
                type="number"
                min="1"
                max="10"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("confidence_goals", e.target.value)}
              />
            </label>
          </div>
        )}

        {/* Step 4: Investments */}
        {step === 3 && (
          <div className="space-y-4">
            <label className="block">
              Employer retirement plan (PF/EPF)? (Yes/No)
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("retirement_plan", e.target.value)}
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
            <label className="block">
              Other retirement savings (PPF/NPS)? (Yes/No)
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("other_retirement", e.target.value)}
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
            <label className="block">
              Regular contributions? (Yes/No)
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("regular_contribution", e.target.value)}
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
            <label className="block">
              Other investments (stocks, MFs, bonds)?
              <input
                type="text"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("other_investments", e.target.value)}
              />
            </label>
          </div>
        )}

        {/* Step 5: Debts */}
        {step === 4 && (
          <div className="space-y-4">
            <label className="block">
              Number of credit cards:
              <input
                type="number"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("credit_cards", e.target.value)}
              />
            </label>
            <label className="block">
              Credit card repayment behavior:
              <input
                type="text"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("credit_repayment", e.target.value)}
              />
            </label>
            <label className="block">
              Auto loan? (Yes/No)
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("auto_loan", e.target.value)}
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
            <label className="block">
              Education loan? (Yes/No)
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("edu_loan", e.target.value)}
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
            <label className="block">
              Do you feel you have too much debt? (1–7 scale)
              <input
                type="number"
                min="1"
                max="7"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("debt_burden", e.target.value)}
              />
            </label>
          </div>
        )}

        {/* Step 6: Insurance */}
        {step === 5 && (
          <div className="space-y-4">
            <label className="block">
              Health insurance coverage? (Yes/No)
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("health_insurance", e.target.value)}
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
            <label className="block">
              Life insurance coverage? (Yes/No)
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("life_insurance", e.target.value)}
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
          </div>
        )}

        {/* Step 7: Financial Literacy */}
        {step === 6 && (
          <div className="space-y-4">
            <label className="block">
              How would you rate your financial knowledge? (1–7)
              <input
                type="number"
                min="1"
                max="7"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("fin_knowledge_self", e.target.value)}
              />
            </label>
          </div>
        )}

        {/* Step 8: Goals */}
        {step === 7 && (
          <div className="space-y-4">
            <label className="block">
              Primary financial goal:
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("primary_goal", e.target.value)}
              >
                <option value="">Select</option>
                <option value="retirement">Retirement</option>
                <option value="education">Education</option>
                <option value="home">Home</option>
                <option value="business">Business</option>
                <option value="vacation">Vacation</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label className="block">
              Goal amount (₹):
              <input
                type="number"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("goal_amount", e.target.value)}
              />
            </label>
            <label className="block">
              Years to achieve goal:
              <input
                type="number"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("goal_years", e.target.value)}
              />
            </label>
            <label className="block">
              Investment mode:
              <select
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("investment_mode", e.target.value)}
              >
                <option value="">Select</option>
                <option value="sip">Monthly SIP</option>
                <option value="lump_sum">One-time Lump Sum</option>
              </select>
            </label>
            <label className="block">
              SIP amount (if applicable):
              <input
                type="number"
                className="w-full p-2 border rounded"
                onChange={(e) => handleChange("sip_amount", e.target.value)}
              />
            </label>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          {step > 0 && (
            <button
              type="button"
              onClick={prevStep}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Back
            </button>
          )}
          {step < steps.length - 1 ? (
            <button
              type="button"
              onClick={nextStep}
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white rounded"
            >
              Submit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
