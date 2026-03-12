import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertCircle, Zap } from "lucide-react";
import { useState } from "react";
import { useGenerateImage } from "./hooks/useQueries";

const STYLES = [
  "anime",
  "3D",
  "soft",
  "Fantasy",
  "Sketch",
  "Pop art",
  "Bright",
  "oil painting",
  "light",
] as const;

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState<string>("anime");
  const [imgError, setImgError] = useState(false);
  const {
    mutate: generateImage,
    isPending,
    data: generatedImage,
  } = useGenerateImage();

  const handleGenerate = () => {
    if (prompt.trim()) {
      setImgError(false);
      generateImage({ prompt: prompt.trim(), style: selectedStyle });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && prompt.trim()) {
      handleGenerate();
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <header className="w-full py-6 px-8 flex items-center gap-3">
        <Zap className="w-10 h-10 text-blue-400 lightning-glow-blue" />
        <h1 className="text-3xl font-bold">
          NanoBolt
          <Zap className="inline w-7 h-7 ml-1 text-blue-400" /> - Designed by
          Suravi Singh
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        {/* Input Section */}
        <div className="mb-8">
          <Input
            data-ocid="prompt.input"
            type="text"
            placeholder="What image do you want to create today?"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full text-lg py-6 px-6 bg-zinc-900 border-2 border-zinc-700 text-white placeholder:text-zinc-500 rainbow-glow-input transition-all duration-300"
          />
        </div>

        {/* Style Selection */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {STYLES.map((style) => (
              <Button
                key={style}
                onClick={() => setSelectedStyle(style)}
                variant={selectedStyle === style ? "default" : "outline"}
                className={`
                  px-6 py-2 rounded-full transition-all duration-300
                  ${
                    selectedStyle === style
                      ? "bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/50"
                      : "bg-zinc-900 text-zinc-300 border-zinc-700 hover:bg-zinc-800 hover:border-zinc-600"
                  }
                `}
              >
                {style}
              </Button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <div className="mb-8 flex justify-center">
          <Button
            data-ocid="generate.primary_button"
            onClick={handleGenerate}
            disabled={!prompt.trim() || isPending}
            className="px-8 py-6 text-lg bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-800 disabled:text-zinc-600 rounded-lg shadow-lg shadow-blue-500/30 transition-all duration-300"
          >
            {isPending ? "Generating..." : "Generate Image"}
          </Button>
        </div>

        {/* Image Preview Box */}
        <div
          className={`
            w-full aspect-square max-w-2xl mx-auto rounded-2xl border-2 border-zinc-700 
            bg-zinc-900 flex items-center justify-center overflow-hidden
            ${isPending ? "rainbow-glow-box" : ""}
          `}
        >
          {isPending ? (
            <div
              data-ocid="generate.loading_state"
              className="flex flex-col items-center gap-4"
            >
              <Zap
                className="w-24 h-24 text-blue-400 animate-pulse"
                style={{ filter: "drop-shadow(0 0 16px #60a5fa)" }}
              />
              <p className="text-zinc-400 text-lg">
                Creating your masterpiece... (10-20 seconds)
              </p>
            </div>
          ) : generatedImage && !imgError ? (
            <img
              src={generatedImage.url}
              alt={generatedImage.prompt}
              className="w-full h-full object-contain"
              onError={() => setImgError(true)}
              crossOrigin="anonymous"
            />
          ) : imgError ? (
            <div
              data-ocid="generate.error_state"
              className="flex flex-col items-center gap-4 text-center px-8"
            >
              <AlertCircle className="w-16 h-16 text-red-400" />
              <p className="text-zinc-300 text-lg">Could not load image</p>
              <p className="text-zinc-500 text-sm">
                Pollinations.ai may be temporarily busy. Try again!
              </p>
              <Button
                onClick={handleGenerate}
                className="mt-2 bg-blue-600 hover:bg-blue-700"
              >
                Retry
              </Button>
            </div>
          ) : (
            <div className="text-center text-zinc-500 px-8">
              <Zap className="w-24 h-24 mx-auto mb-4 text-zinc-700" />
              <p className="text-xl">Your generated image will appear here</p>
              <p className="text-sm mt-2">
                Enter a prompt and select a style to get started
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 text-center text-zinc-500 text-sm border-t border-zinc-900">
        <p>
          © {new Date().getFullYear()} Built with{" "}
          <span className="text-red-500">♥</span> using{" "}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined"
                ? window.location.hostname
                : "nanobolt-app",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
