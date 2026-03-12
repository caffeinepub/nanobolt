import { useCallback, useState } from "react";

export interface FlavoredImage {
  prompt: string;
  style: string;
  url: string;
}

interface GenerateImageParams {
  prompt: string;
  style: string;
}

const STYLE_MODIFIERS: Record<string, string> = {
  anime: "anime style, vibrant colors, detailed anime illustration",
  "3D": "3D render, highly detailed, cinematic lighting, 3D CGI",
  soft: "soft pastel colors, gentle lighting, dreamy soft aesthetic",
  Fantasy: "fantasy art, epic fantasy illustration, magical atmosphere",
  Sketch: "pencil sketch, hand drawn illustration, detailed sketch art",
  "Pop art": "pop art style, bold colors, Roy Lichtenstein style",
  Bright: "bright vivid colors, high contrast, vibrant and colorful",
  "oil painting": "oil painting, classical art, brushstrokes, painterly",
  light: "soft natural lighting, luminous, ethereal light aesthetic",
};

async function generateImageWithAI(
  prompt: string,
  style: string,
): Promise<FlavoredImage> {
  const styleModifier = STYLE_MODIFIERS[style] || style;
  const fullPrompt = `${prompt}, ${styleModifier}, high quality, detailed`;
  const seed = Math.floor(Math.random() * 1000000);
  const encodedPrompt = encodeURIComponent(fullPrompt);
  const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=768&height=768&seed=${seed}&nologo=true&enhance=true`;

  return {
    prompt: fullPrompt,
    style,
    url: imageUrl,
  };
}

export function useGenerateImage() {
  const [isPending, setIsPending] = useState(false);
  const [data, setData] = useState<FlavoredImage | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const mutate = useCallback(async ({ prompt, style }: GenerateImageParams) => {
    setIsPending(true);
    setError(null);
    setData(null);
    try {
      const result = await generateImageWithAI(prompt, style);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Unknown error"));
    } finally {
      setIsPending(false);
    }
  }, []);

  return { mutate, isPending, data, error };
}
