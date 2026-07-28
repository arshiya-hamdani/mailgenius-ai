import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function generateEmail(formData) {
  try {
    const prompt = `
You are a professional email writer.

Write a ${formData.tone} ${formData.emailType} email.

Recipient Name: ${formData.recipientName}

Recipient Email: ${formData.recipientEmail}

Subject: ${formData.subject}

Purpose:
${formData.purpose}

Rules:
- The subject is already provided separately.
- DO NOT write "Subject:" anywhere in the email.
- DO NOT include the subject line in the email body.
- Start directly with a professional greeting (e.g., Dear Hiring Manager,).
- Write only the email body.
- End with a professional closing.
- Return plain text only.
`;
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });
    return response.text;
  }
  catch (error) {
    console.error(error);
    return "Error generating email.";
  }
}