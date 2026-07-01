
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
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
    }).bindTools([captureLeadTool]);

    const messages = [
      new SystemMessage("You are an assistant."),
      new HumanMessage("hello"),
      new AIMessage(""), // EMPTY AI MESSAGE
      new HumanMessage("sports goods")
    ];

    console.log("Calling groq...");
    const stream = await model.stream(messages);
    for await (const chunk of stream) {
      console.log("chunk:", chunk);
    }
  } catch(e) {
    console.error("ERROR:", e.message);
    if(e.response && e.response.data) console.error("Response:", e.response.data);
  }
}

test();

