import * as fal from "@fal-ai/serverless-client";
import { NextRequest, NextResponse } from "next/server";

// Configure fal client with API key
fal.config({
  credentials: process.env.FAL_KEY,
});

interface LoRA {
  path: string;
  scale: number;
}

interface RequestBody {
  prompt: string;
  loras?: LoRA[];
  enable_safety_checker?: boolean;
  image_size?: string;
}

export async function POST(request: NextRequest) {
  try {
    // Check if API key is configured
    if (!process.env.FAL_KEY) {
      return NextResponse.json(
        { error: "FAL_KEY is not configured. Please add it to your environment variables." },
        { status: 500 }
      );
    }

    const body: RequestBody = await request.json();
    const { prompt, loras, enable_safety_checker = true, image_size = "square_hd" } = body;

    // Validate prompt
    if (!prompt || prompt.trim() === "") {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    // Prepare the request payload
    const payload: any = {
      prompt,
      image_size,
      num_inference_steps: 28,
      guidance_scale: 3.5,
      num_images: 1,
      enable_safety_checker,
    };

    // Add LoRAs if provided
    if (loras && loras.length > 0) {
      payload.loras = loras;
    }

    console.log("Generating image with payload:", payload);

    // Call fal.ai API
    const result = await fal.subscribe("fal-ai/flux-lora", {
      input: payload,
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === "IN_PROGRESS") {
          console.log("Generation in progress...");
        }
      },
    });

    console.log("Generation result:", result);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error generating image:", error);
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : "Failed to generate image",
        details: error instanceof Error ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}

