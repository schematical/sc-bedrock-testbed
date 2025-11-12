// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

/**
 * @typedef {Object} Content
 * @property {string} text
 *
 * @typedef {Object} Usage
 * @property {number} input_tokens
 * @property {number} output_tokens
 *
 * @typedef {Object} ResponseBody
 * @property {Content[]} content
 * @property {Usage} usage
 */

import toolConfig from "./tool_config.json" with { type: "json" };
import { fileURLToPath } from "node:url";
import {
    BedrockRuntimeClient, ConverseCommand,
} from "@aws-sdk/client-bedrock-runtime";

const AWS_REGION = "us-east-1";


const PROMPT = " Red High heel Pumps between $250 and $450 Size 12";
const systemPrompt = [
    {
        text: "You are a helpful assistant"
    }
];
const modelId = "amazon.nova-micro-v1:0";
const inputCost = 0.000035 / 1000;
const outputCost = 0.00014 / 1000;
const hello = async () => {

    // Create a new Bedrock Runtime client instance.
    const client = new BedrockRuntimeClient({ region: AWS_REGION });

    const apiResponse = await client.send(
        new ConverseCommand({
            modelId,
            messages: [{ role: "user", content: [{ type: "text", text: PROMPT }] }],
            system: systemPrompt,
            toolConfig: toolConfig,
        }),
    );

    console.log("apiResponse:", JSON.stringify(apiResponse, null, 3));


    const responses = apiResponse.output;

    if (responses.length === 1) {
        console.log(`Response: ${responses[0].text}`);
    } else {
        console.log(`${modelId} returned multiple responses:`);
        console.log(JSON.stringify(responses, null, 3));
    }

    console.log(`\nNumber of input tokens:   ${apiResponse.usage.inputTokens} - $${apiResponse.usage.inputTokens * inputCost}`);
    console.log(`Number of output tokens: ${apiResponse.usage.outputTokens}  - $${apiResponse.usage.outputTokens * outputCost}`);
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    await hello();
}