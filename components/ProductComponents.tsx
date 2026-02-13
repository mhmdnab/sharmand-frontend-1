import React, { useState } from "react";
import {
  X,
  CheckCircle,
  MessageCircle,
  Sparkles,
  RefreshCcw,
  Send,
} from "lucide-react";
import { Product } from "../types";
import { GoogleGenAI } from "@google/genai";

// Format currency helper
const formatUSD = (value: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
};

// Utility to convert image URL or blob to base64
const toBase64 = (file: File | Blob): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(",")[1]);
    reader.onerror = (error) => reject(error);
  });

const fetchImageAsBase64 = async (url: string): Promise<string> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return toBase64(blob);
};

// --- Gemini AI Visualizer Component ---
interface AIImageEditorProps {
  originalImage: string;
  onClose: () => void;
  dict: any;
}

const GeminiImageEditor: React.FC<AIImageEditorProps> = ({
  originalImage,
  dict,
}) => {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError(null);

    try {
      // Initialize inside the function to ensure process.env is available at call time
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
      const base64Data = await fetchImageAsBase64(originalImage);

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-image",
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: "image/jpeg" } },
            { text: prompt },
          ],
        },
      });

      // Find image part in candidates
      const imagePart = response.candidates?.[0]?.content?.parts.find(
        (p) => p.inlineData,
      );
      if (imagePart?.inlineData) {
        setEditedImage(`data:image/png;base64,${imagePart.inlineData.data}`);
      } else {
        setError(dict.common.aiError);
      }
    } catch (err) {
      console.error("Gemini Error:", err);
      setError(dict.common.aiError);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in">
      <div className="flex-1 relative bg-stone-100 dark:bg-black/40 rounded-sm overflow-hidden border border-gray-100 dark:border-navy-800">
        <img
          src={editedImage || originalImage}
          alt="Product Preview"
          className={`w-full h-full object-cover transition-opacity duration-700 ${isGenerating ? "opacity-40" : "opacity-100"}`}
        />

        {isGenerating && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-navy-950/20 backdrop-blur-[2px]">
            <div className="relative">
              <RefreshCcw className="h-12 w-12 text-gold-500 animate-spin" />
              <Sparkles className="absolute -top-2 -right-2 h-6 w-6 text-gold-400 animate-pulse" />
            </div>
            <p className="mt-4 text-navy-950 dark:text-white font-bold uppercase tracking-widest text-xs">
              {dict.common.aiGenerating}
            </p>
          </div>
        )}

        {error && (
          <div className="absolute bottom-4 left-4 right-4 bg-red-500 text-white p-3 text-xs rounded-sm shadow-lg text-center font-bold">
            {error}
          </div>
        )}
      </div>

      <div className="mt-6 space-y-4">
        <div className="relative group">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={dict.common.aiPromptPlaceholder}
            disabled={isGenerating}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            className="w-full pl-4 pr-12 py-3.5 bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 rounded-sm text-sm focus:ring-2 focus:ring-gold-500/50 outline-none transition-all dark:text-white placeholder-gray-400"
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="absolute right-2 top-2 p-2 bg-navy-950 dark:bg-gold-500 text-white dark:text-navy-950 rounded-sm hover:bg-gold-600 disabled:opacity-40 transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

        <div className="flex gap-3">
          {editedImage && (
            <button
              onClick={() => {
                setEditedImage(null);
                setPrompt("");
              }}
              className="flex-1 py-3 text-[10px] font-bold uppercase tracking-widest text-stone-500 hover:text-navy-950 dark:hover:text-white border border-gray-200 dark:border-navy-800 rounded-sm transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCcw className="h-3 w-3" />
              {dict.common.aiReset}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Product Card ---
interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  dict: any;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetails,
  dict,
}) => {
  const handleWhatsAppNegotiate = (e: React.MouseEvent) => {
    e.stopPropagation();
    const priceInfo = product.price
      ? `${formatUSD(product.price)}`
      : "اتصل للاستفسار عن السعر";
    const msg = `مرحباً، أريد أن أستفسر عن هذا المنتج:%0A%0Aاسم المنتج: ${product.name}%0Aالسعر: ${priceInfo}%0Aصورة المنتج: ${product.image}`;
    window.open(`https://wa.me/9613311820?text=${msg}`, "_blank");
  };

  return (
    <div className="group bg-white dark:bg-navy-900 rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full animate-fade-up border border-gray-100 dark:border-navy-800">
      <div
        className="relative aspect-[4/5] overflow-hidden bg-gray-50 dark:bg-navy-800 cursor-pointer"
        onClick={() => onViewDetails(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>

        {/* Quick Actions - Floating on hover */}
        <div className="absolute bottom-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={handleWhatsAppNegotiate}
            className="bg-white text-[#25D366] p-3 rounded-full hover:bg-[#25D366] hover:text-white shadow-lg transition-colors"
            title={dict.common.negotiate}
          >
            <MessageCircle className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="p-3 sm:p-6 flex-grow flex flex-col text-center">
        <h3
          className="text-sm sm:text-lg font-serif font-medium text-navy-950 dark:text-white mb-1 sm:mb-2 cursor-pointer hover:text-gold-600 transition-colors line-clamp-2"
          onClick={() => onViewDetails(product)}
        >
          {product.name}
        </h3>
        <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mb-2 sm:mb-4 line-clamp-2 font-light hidden sm:block">
          {product.description}
        </p>

        <div className="mt-auto pt-2 sm:pt-4 border-t border-gray-100 dark:border-navy-800 flex flex-col items-center gap-1.5 sm:gap-3">
          <span className="text-base sm:text-xl font-serif font-normal text-navy-950 dark:text-gold-200">
            {product.price ? formatUSD(product.price) : "---"}
          </span>
          <button
            onClick={handleWhatsAppNegotiate}
            className="text-[8px] sm:text-[10px] text-[#25D366] font-bold uppercase tracking-widest hover:underline flex items-center gap-1 sm:gap-1.5"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {dict.common.negotiate}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Product Modal ---
interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  dict: any;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  dict,
}) => {
  const [isAiMode, setIsAiMode] = useState(false);

  if (!product) return null;

  const handleWhatsAppNegotiate = () => {
    const priceInfo = product.price
      ? `${formatUSD(product.price)}`
      : "اتصل للاستفسار عن السعر";
    const msg = `مرحباً، أريد أن أستفسر عن هذا المنتج:%0A%0Aاسم المنتج: ${product.name}%0Aالسعر: ${priceInfo}%0Aصورة المنتج: ${product.image}`;
    window.open(`https://wa.me/9613311820?text=${msg}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto px-3 py-4 sm:px-4 sm:py-6 flex items-start sm:items-center justify-center">
      <div
        className="fixed inset-0 bg-navy-950/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      <div className="relative bg-white dark:bg-navy-900 rounded-sm shadow-2xl max-w-5xl w-full mx-auto overflow-hidden animate-fade-in my-auto max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-6 sm:right-6 z-10 p-1.5 sm:p-2 bg-white/50 dark:bg-black/50 backdrop-blur rounded-full hover:bg-white dark:hover:bg-navy-800 text-navy-950 dark:text-white transition-colors"
        >
          <X className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="h-[40vh] sm:h-[50vh] md:h-full bg-gray-100 dark:bg-black/20 relative group">
            {isAiMode ? (
              <div className="p-8 h-full flex flex-col">
                <GeminiImageEditor
                  originalImage={product.image}
                  onClose={() => setIsAiMode(false)}
                  dict={dict}
                />
              </div>
            ) : (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            )}

            {/* AI Trigger Button */}
            <button
              onClick={() => setIsAiMode(!isAiMode)}
              className={`absolute bottom-3 right-3 sm:bottom-6 sm:right-6 px-3 py-1.5 sm:px-4 sm:py-2 backdrop-blur-md rounded-sm font-bold uppercase tracking-widest text-[9px] sm:text-[10px] transition-all flex items-center gap-1.5 sm:gap-2 border ${isAiMode ? "bg-gold-500 text-navy-950 border-gold-400" : "bg-white/80 dark:bg-navy-950/80 text-navy-950 dark:text-gold-500 border-gray-200 dark:border-navy-700 hover:bg-gold-500 hover:text-white"}`}
            >
              <Sparkles
                className={`h-3 w-3 ${isAiMode ? "animate-pulse" : ""}`}
              />
              {isAiMode ? dict.catalog.categories.all : dict.common.aiEdit}
            </button>
          </div>

          <div className="p-5 sm:p-8 md:p-16 flex flex-col h-full bg-white dark:bg-navy-900">
            <div className="mb-4 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium text-navy-950 dark:text-white mb-2 sm:mb-3 leading-tight">
                {product.name}
              </h2>
              <p className="text-xl sm:text-2xl font-light text-stone-600 dark:text-stone-300">
                {product.price ? formatUSD(product.price) : "---"}
              </p>
            </div>

            <div className="space-y-8 flex-1">
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed font-light">
                {product.description}
              </p>

              <div className="py-4 sm:py-8 border-y border-gray-100 dark:border-navy-800">
                <div>
                  <span className="block text-[10px] text-stone-400 uppercase tracking-widest mb-1">
                    {dict.common.certificate}
                  </span>
                  <span className="text-sm font-medium text-navy-950 dark:text-white flex items-center gap-1">
                    <CheckCircle className="h-3 w-3 text-gold-500" />{" "}
                    {dict.common.included}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-10">
              <button
                onClick={handleWhatsAppNegotiate}
                className="w-full py-3 sm:py-4 border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white font-bold uppercase tracking-[0.1em] sm:tracking-[0.15em] text-xs sm:text-sm transition-colors rounded-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                {dict.common.negotiate}
              </button>
              <button
                onClick={onClose}
                className="w-full mt-3 sm:mt-4 py-3 sm:py-4 border border-gray-300 dark:border-navy-700 text-navy-950 dark:text-white hover:bg-gray-100 dark:hover:bg-navy-800 font-bold uppercase tracking-[0.1em] sm:tracking-[0.15em] text-xs sm:text-sm transition-colors rounded-sm flex items-center justify-center gap-2"
              >
                <X className="h-4 w-4 sm:h-5 sm:w-5" />
                {dict.common.backToCatalog}
              </button>
              <div className="mt-6 text-center">
                <span className="text-[10px] text-stone-400 tracking-widest uppercase">
                  {dict.common.authenticity}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
