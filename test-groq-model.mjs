
import { ChatGroq } from "@langchain/groq";
import { SystemMessage, HumanMessage, AIMessage } from "@langchain/core/messages";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

export const captureLeadTool = {
  type: "function",
  function: {
    name: "capture_lead",
    description: "Record buyer intent data",
    parameters: {
      type: "object",
      properties: {
        email: { type: "string" }
      },
      required: [],
    },
  }
};

async function test() {
  try {
    const model = new ChatGroq({
      apiKey: process.env.GROQ_API_KEY,
      model: "llama-3.1-8b-instant",
      temperature: 0.5,
    }).bindTools([captureLeadTool]);

    const messages = [
      new SystemMessage("You are an assistant."),
      new HumanMessage("hello")
    ];

    console.log("Calling groq...");
    const stream = await model.stream(messages);
    for await (const chunk of stream) {
      process.stdout.write(chunk.content);
    }
  } catch(e) {
    console.error("ERROR:", e.message);
  }
}

test();

