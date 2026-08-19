import React, { useState } from 'react';
import {
  Image as ImageIcon,
  Sparkles,
  Download,
  Heart,
  Share2,
  Trash2,
  RotateCcw,
  Sliders,
  Maximize2,
  Check,
  Layers,
  Wand2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, Badge, Modal } from '../components/common/UIComponents';
import { GeneratedImage } from '../types';

export const ImageGenerator: React.FC = () => {
  const { images, addImage, toggleFavoriteImage, deleteImage, addToast } = useApp();

  const [prompt, setPrompt] = useState(
    'Minimalist architectural glass pavilion in the Scandinavian mountains, overcast diffused morning light, ultra photorealistic 8k render'
  );
  const [style, setStyle] = useState<GeneratedImage['style']>('Photorealistic');
  const [aspectRatio, setAspectRatio] = useState<GeneratedImage['aspectRatio']>('16:9');
  const [quality, setQuality] = useState<GeneratedImage['quality']>('Ultra');
  const [count, setCount] = useState<number>(1);
  const [isGenerating, setIsGenerating] = useState(false);

  const [selectedImageModal, setSelectedImageModal] = useState<GeneratedImage | null>(null);

  const sampleLibraryImages = [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=900&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=900&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=900&auto=format&fit=crop&q=80',
  ];

  const handleGenerate = () => {
    if (!prompt.trim()) {
      addToast('Empty Prompt', 'Please describe the image you wish to generate', 'warning');
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      const chosenUrl =
        sampleLibraryImages[Math.floor(Math.random() * sampleLibraryImages.length)];
      addImage({
        prompt,
        url: chosenUrl,
        style,
        aspectRatio,
        quality,
        isFavorite: false,
      });
      addToast('Image Generated', 'High-resolution asset rendered successfully', 'success');
    }, 1800);
  };

  const handleDownload = (img: GeneratedImage) => {
    addToast('Downloading Asset', `Downloading ${img.prompt.slice(0, 24)}... (${img.quality})`, 'success');
  };

  const handleShare = (img: GeneratedImage) => {
    navigator.clipboard.writeText(img.url);
    addToast('Link Copied', 'Public CDN asset URL copied to clipboard', 'info');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              AI Image Studio
            </h1>
            <Badge variant="cyan" size="sm">
              Nexora Diffusion v3
            </Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Generate high-resolution brand visuals, 3D renderings, and product mockups.
          </p>
        </div>
      </div>

      {/* Generator Canvas & Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Input Configuration (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5 text-blue-500" />
                Visual Prompt
              </label>
              <button
                type="button"
                onClick={() =>
                  setPrompt(
                    'Futuristic cybernetic drone hovering above bioluminescent forest at night, volumetric fog, octane render 8k'
                  )
                }
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                Surprise me
              </button>
            </div>

            <textarea
              id="image-prompt-input"
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your visual concept in detail (lighting, camera angle, textures)..."
              className="w-full p-3 bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />

            {/* Visual Style Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Aesthetic Style
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  'Photorealistic',
                  '3D',
                  'Editorial',
                  'Minimal',
                  'Illustration',
                  'Cinematic',
                ].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStyle(s as any)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-medium text-center transition-all ${
                      style === s
                        ? 'bg-blue-600 text-white font-semibold shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Aspect Ratio
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: '1:1 Square', value: '1:1' },
                  { label: '16:9 Wide', value: '16:9' },
                  { label: '4:3 Standard', value: '4:3' },
                  { label: '9:16 Portrait', value: '9:16' },
                ].map((ar) => (
                  <button
                    key={ar.value}
                    type="button"
                    onClick={() => setAspectRatio(ar.value as any)}
                    className={`py-2 px-1 rounded-xl text-[11px] font-medium text-center transition-all ${
                      aspectRatio === ar.value
                        ? 'bg-blue-600 text-white font-semibold'
                        : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {ar.value}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality & Batch Count */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Render Quality
                </label>
                <select
                  value={quality}
                  onChange={(e) => setQuality(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl px-2.5 py-2 text-xs text-slate-700 dark:text-slate-300 focus:outline-none"
                >
                  <option value="Standard">Standard (1024px)</option>
                  <option value="HD">HD (2048px)</option>
                  <option value="Ultra">Ultra Studio (4096px)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Outputs
                </label>
                <select
                  value={count}
                  onChange={(e) => setCount(parseInt(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl px-2.5 py-2 text-xs text-slate-700 dark:text-slate-300 focus:outline-none"
                >
                  <option value="1">1 Image (400 tok)</option>
                  <option value="2">2 Variations</option>
                  <option value="4">4 Batch Grid</option>
                </select>
              </div>
            </div>

            {/* Generate Button */}
            <Button
              id="image-generate-btn"
              variant="primary"
              size="lg"
              isLoading={isGenerating}
              leftIcon={<Sparkles className="w-4 h-4" />}
              onClick={handleGenerate}
              className="w-full mt-2"
            >
              Generate Visual Asset
            </Button>
          </div>
        </div>

        {/* Right Gallery Showcase (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
              Workspace Gallery ({images.length} assets)
            </h3>
            <span className="text-xs text-slate-400">High-resolution outputs</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {images.map((img) => (
              <div
                key={img.id}
                className="group relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm"
              >
                <div className="aspect-video w-full overflow-hidden relative">
                  <img
                    src={img.url}
                    alt={img.prompt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />

                  {/* Badges on image */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                      {img.style}
                    </span>
                    <span className="bg-black/60 backdrop-blur-md text-cyan-300 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                      {img.quality}
                    </span>
                  </div>

                  {/* Hover Overlay Controls */}
                  <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-3">
                    <button
                      onClick={() => setSelectedImageModal(img)}
                      className="p-2 rounded-xl bg-white/20 hover:bg-white/40 text-white backdrop-blur-md transition-colors"
                      title="Inspect"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDownload(img)}
                      className="p-2 rounded-xl bg-white/20 hover:bg-white/40 text-white backdrop-blur-md transition-colors"
                      title="Download"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => toggleFavoriteImage(img.id)}
                      className={`p-2 rounded-xl backdrop-blur-md transition-colors ${
                        img.isFavorite
                          ? 'bg-red-500 text-white'
                          : 'bg-white/20 hover:bg-white/40 text-white'
                      }`}
                      title="Favorite"
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                    <button
                      onClick={() => handleShare(img)}
                      className="p-2 rounded-xl bg-white/20 hover:bg-white/40 text-white backdrop-blur-md transition-colors"
                      title="Share"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteImage(img.id)}
                      className="p-2 rounded-xl bg-white/20 hover:bg-red-500 text-white backdrop-blur-md transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-white dark:bg-[#0E1524]">
                  <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-2 font-medium">
                    {img.prompt}
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400">
                    <span>{img.createdAt}</span>
                    <span>Ratio: {img.aspectRatio}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inspect Modal */}
      {selectedImageModal && (
        <Modal
          isOpen={!!selectedImageModal}
          onClose={() => setSelectedImageModal(null)}
          title="Image Asset Inspector"
          maxWidth="2xl"
        >
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden max-h-[420px] bg-slate-950 flex items-center justify-center">
              <img
                src={selectedImageModal.url}
                alt={selectedImageModal.prompt}
                className="max-h-[420px] w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  Prompt Specification
                </span>
                <Badge variant="primary" size="sm">
                  {selectedImageModal.style}
                </Badge>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-mono">
                {selectedImageModal.prompt}
              </p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <Button
                variant="outline"
                size="md"
                onClick={() => handleShare(selectedImageModal)}
                leftIcon={<Share2 className="w-4 h-4" />}
              >
                Copy Link
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={() => handleDownload(selectedImageModal)}
                leftIcon={<Download className="w-4 h-4" />}
              >
                Download Ultra Res
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
