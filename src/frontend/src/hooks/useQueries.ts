import { useCallback, useState } from "react";
import type { FlavoredImage } from "../backend";

interface GenerateImageParams {
  prompt: string;
  style: string;
}

// Style modifiers to append to prompt for better results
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

  const seed = Date.now();
  const encodedPrompt = encodeURIComponent(fullPrompt);
  const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=768&height=768&seed=${seed}&nologo=true`;

  // Pre-load image to verify it loads before returning
  await new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve(); // still resolve so we show whatever loaded
    img.src = imageUrl;
    setTimeout(() => resolve(), 30000);
  });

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
