import { GoogleGenerativeAI } from "@google/generative-ai"

const apiKey = import.meta.env.VITE_GEMINI_API_KEY

const genAI = new GoogleGenerativeAI(apiKey)

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
})

export async function generateAIResponse(prompt) {

  if (!apiKey) {
    throw new Error("API key missing.")
  }

  const result = await model.generateContent(prompt)

  return result.response.text()
}