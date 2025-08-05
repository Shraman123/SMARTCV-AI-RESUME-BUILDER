
import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData, GeneratedResume, GeneratedCoverLetter } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const resumeSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A 2-4 sentence professional summary tailored to the job description.",
    },
    experience: {
      type: Type.ARRAY,
      description: "Work experience, rewritten to highlight achievements and match keywords from the job description. Each responsibility should be rephrased as a concise, impactful bullet point starting with an action verb.",
      items: {
        type: Type.OBJECT,
        properties: {
          role: { type: Type.STRING },
          company: { type: Type.STRING },
          duration: { type: Type.STRING },
          points: {
            type: Type.ARRAY,
            description: "List of 3-5 impactful achievement-oriented bullet points for this role.",
            items: { type: Type.STRING },
          },
        },
        required: ["role", "company", "duration", "points"],
      },
    },
    education: {
      type: Type.ARRAY,
      description: "The user's educational background.",
      items: {
        type: Type.OBJECT,
        properties: {
          institution: { type: Type.STRING },
          degree: { type: Type.STRING },
          duration: { type: Type.STRING },
        },
        required: ["institution", "degree", "duration"],
      },
    },
    skills: {
      type: Type.OBJECT,
      description: "List of technical and soft skills, optimized based on the job description.",
      properties: {
        technical: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        soft: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
      required: ["technical", "soft"],
    },
  },
  required: ["summary", "experience", "education", "skills"],
};

const coverLetterSchema = {
    type: Type.OBJECT,
    properties: {
        letter: {
            type: Type.STRING,
            description: "A full, professional cover letter body text. It should be engaging, tailored to the job description, and highlight the candidate's strengths from their resume data. The letter should have an introduction, a body paragraph connecting skills to the job, and a concluding paragraph with a call to action. Do not include contact information or salutations, just the body of the letter."
        }
    },
    required: ["letter"]
};

const generatePrompt = (data: ResumeData): string => {
  return `
    Based on the following user profile and the target job description, generate a professional resume.

    **User Profile:**
    - Name: ${data.userInfo.name}
    - Contact: ${data.userInfo.email}, ${data.userInfo.phone}
    - LinkedIn: ${data.userInfo.linkedin}
    - Address: ${data.userInfo.address}
    
    **Work Experience:**
    ${data.experience.map(exp => `
      - Role: ${exp.role} at ${exp.company} (${exp.duration})
        Responsibilities: ${exp.responsibilities}
    `).join('')}

    **Education:**
    ${data.education.map(edu => `
      - ${edu.degree} from ${edu.institution} (${edu.duration})
    `).join('')}

    **Skills:**
    - Technical: ${data.skills.technical}
    - Soft: ${data.skills.soft}

    **Target Job Description:**
    ---
    ${data.jobDescription}
    ---

    Instructions:
    1. Write a compelling professional summary that grabs the recruiter's attention.
    2. Rewrite the experience bullet points to be achievement-focused (e.g., "Led a team that increased sales by 20%") and align them with the keywords in the job description.
    3. Select and highlight the most relevant technical and soft skills.
    4. Ensure the entire resume is professional, concise, and tailored for the specified job.
  `;
};

export const generateResume = async (data: ResumeData): Promise<GeneratedResume | null> => {
  try {
    const prompt = generatePrompt(data);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: resumeSchema,
      }
    });
    
    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as GeneratedResume;

  } catch (error) {
    console.error("Error generating resume:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate resume. Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating the resume.");
  }
};

export const generateCoverLetter = async (data: ResumeData): Promise<GeneratedCoverLetter | null> => {
    try {
        const prompt = `
        Based on the provided resume data and job description, write a compelling and professional cover letter. The tone should be enthusiastic and confident.

        **Candidate's Resume Data:**
        - Name: ${data.userInfo.name}
        - Experience: ${data.experience.map(e => `${e.role} at ${e.company}`).join(', ')}
        - Key Skills: ${data.skills.technical}, ${data.skills.soft}

        **Target Job Description:**
        ---
        ${data.jobDescription}
        ---

        Instructions:
        1.  Start with a strong opening that references the specific job title.
        2.  In the body, connect the candidate's key experiences and skills directly to the requirements in the job description. Provide specific examples.
        3.  End with a proactive closing, expressing enthusiasm for the role and suggesting the next steps.
        4.  The output should be only the body of the letter, without contact details, date, or salutation (e.g., "Dear Hiring Manager,").
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: coverLetterSchema,
            }
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as GeneratedCoverLetter;

    } catch (error) {
        console.error("Error generating cover letter:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate cover letter. Gemini API Error: ${error.message}`);
        }
        throw new Error("An unknown error occurred while generating the cover letter.");
    }
};
