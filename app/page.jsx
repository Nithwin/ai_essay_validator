"use client";
import { GoogleGenAI } from "@google/genai";
import { useState } from "react";

export default function Home() {
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [essay, setEssay] = useState("");
  async function handleFetch() {
    setLoading(true);
    const ai = new GoogleGenAI({
      apiKey: "AIzaSyBgNMh1ZcgoTIsH-xYIOjSHUUYM_wLcAs4", //4
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents:
        `You are an expert English language evaluator.

Evaluate the following essay and return the result in **exactly** this format:
score should btw (0-10)
Score: x 
Feedback: <2-3 lines of constructive feedback about what they need to imporve and what mistake they did>

Do not include any other text, explanation, or ignore line formatting. Keep it plain text.

Essay:

` + essay,
    });
    const text = response.text;
    const lines = text.split("\n").filter((line) => line.trim() !== "");

    let score = "N/A";
    let feedback = "Could not extract feedback.";

    lines.forEach((line) => {
      if (line.toLowerCase().startsWith("score:")) {
        score = line.replace("Score:", "").trim();
      }
      if (line.toLowerCase().startsWith("feedback:")) {
        feedback = line.replace("Feedback:", "").trim();
      }
    });

    setOutput({ score, feedback });
    setLoading(false);
  }

  return (
    <div className="p-5 bg-purple-200 min-h-svh ">
      <p className="text-center text-2xl font-semibold">AI Based Essay Validator</p>
      <div className="flex flex-col lg:flex-row lg:p-5 lg:gap-10">
        <div className="lg:w-1/2">
        <p className="text-xl">
          1.Write an Essay on Topic "Startup vs Working Employee."
        </p>
        <div>
          <textarea
            style={{
              resize: "none",
            }}
            value={essay}
            onChange={(e) => setEssay(e.target.value)}
            placeholder="Write an essay here..."
            className="border-gray-500 border-2 overflow-hidden w-full rounded-xl px-[1rem] py-[0.5rem] outline-none h-[23rem] my-5 bg-white"
            name=""
            id=""
          ></textarea>
        </div>
        <button
          onClick={handleFetch}
          disabled={loading}
          className="bg-blue-600 px-[1rem] py-[0.5rem] rounded-xl text-xl cursor-pointer border-blue-600 hover:bg-white hover:text-blue-600 border-2   text-white font-semibold"
        >
          {loading ? "Loading..." : "Submit"}
        </button>
      </div>
      <div className="p-2 rounded-xl lg:w-1/2 flex justify-center items-center mt-10 lg:mt-0">
        {output && (
          <div className="bg-amber-200 rounded-xl p-[2rem] flex flex-col gap-5">
            <p className="text-5xl text-center">
              Your Score: <span className="text-blue-950">{output.score}</span>
            </p>
            <p className="text-2xl text-center"><span className="font-semibold">Feedback:</span> {output.feedback}</p>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
