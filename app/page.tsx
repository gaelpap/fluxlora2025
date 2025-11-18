'use client';

import { useState } from 'react';
import Image from 'next/image';

interface LoRA {
  path: string;
  scale: number;
}

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [loras, setLoras] = useState<LoRA[]>([{ path: '', scale: 1 }]);
  const [safetyChecker, setSafetyChecker] = useState(true);
  const [imageSize, setImageSize] = useState<'square' | 'square_hd' | 'portrait_4_3' | 'portrait_16_9' | 'landscape_4_3' | 'landscape_16_9'>('square_hd');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const imageSizes = [
    { value: 'square', label: 'Square (1024x1024)' },
    { value: 'square_hd', label: 'Square HD (2048x2048)' },
    { value: 'portrait_4_3', label: 'Portrait 4:3' },
    { value: 'portrait_16_9', label: 'Portrait 16:9' },
    { value: 'landscape_4_3', label: 'Landscape 4:3' },
    { value: 'landscape_16_9', label: 'Landscape 16:9' },
  ];

  const addLora = () => {
    if (loras.length < 2) {
      setLoras([...loras, { path: '', scale: 1 }]);
    }
  };

  const removeLora = (index: number) => {
    setLoras(loras.filter((_, i) => i !== index));
  };

  const updateLora = (index: number, field: 'path' | 'scale', value: string | number) => {
    const newLoras = [...loras];
    if (field === 'path') {
      newLoras[index].path = value as string;
    } else {
      newLoras[index].scale = value as number;
    }
    setLoras(newLoras);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      // Filter out empty LoRAs
      const validLoras = loras.filter(lora => lora.path.trim() !== '');

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          loras: validLoras.length > 0 ? validLoras : undefined,
          enable_safety_checker: safetyChecker,
          image_size: imageSize,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate image');
      }

      if (data.images && data.images.length > 0) {
        setGeneratedImage(data.images[0].url);
      } else {
        throw new Error('No image generated');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Flux LoRA Generator</h1>
          <p className="text-gray-300">Generate stunning images with AI-powered LoRA models</p>
        </div>

        <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
          {/* Prompt Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prompt *
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-gray-900"
              rows={4}
              placeholder="Describe the image you want to generate..."
            />
          </div>

          {/* LoRAs */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                LoRA Models (Optional)
              </label>
              {loras.length < 2 && (
                <button
                  onClick={addLora}
                  className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                >
                  + Add LoRA
                </button>
              )}
            </div>
            {loras.map((lora, index) => (
              <div key={index} className="mb-4 p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-medium text-gray-700">LoRA {index + 1}</span>
                  {loras.length > 1 && (
                    <button
                      onClick={() => removeLora(index)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={lora.path}
                  onChange={(e) => updateLora(index, 'path', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-2 text-gray-900"
                  placeholder="e.g., fal-ai/flux-lora or huggingface.co/..."
                />
                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    Scale: {lora.scale}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={lora.scale}
                    onChange={(e) => updateLora(index, 'scale', parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Image Size */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image Size
            </label>
            <select
              value={imageSize}
              onChange={(e) => setImageSize(e.target.value as any)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900"
            >
              {imageSizes.map((size) => (
                <option key={size.value} value={size.value}>
                  {size.label}
                </option>
              ))}
            </select>
          </div>

          {/* Safety Checker */}
          <div className="mb-6">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={safetyChecker}
                onChange={(e) => setSafetyChecker(e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <span className="ml-2 text-sm text-gray-700">Enable Safety Checker</span>
            </label>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className={`w-full py-4 px-6 rounded-lg font-medium text-white transition-all ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-700 transform hover:scale-[1.02]'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </span>
            ) : (
              'Generate Image'
            )}
          </button>
        </div>

        {/* Generated Image */}
        {generatedImage && (
          <div className="bg-white rounded-xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Generated Image</h2>
            <div className="relative w-full aspect-square rounded-lg overflow-hidden">
              <Image
                src={generatedImage}
                alt="Generated image"
                fill
                className="object-contain"
              />
            </div>
            <a
              href={generatedImage}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block w-full text-center py-3 px-6 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
            >
              Download Image
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
