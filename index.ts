import {generateText} from "ai";
//import the google module from the ai-sdk package
import {google} from "@ai-sdk/google";

// Specify the model ussed for generating text and prompt
const { text } = await generateText({
    model: google("models/gemini-1.5-flash"),
    prompt: "What is an AI agent?",
});

console.log(text);