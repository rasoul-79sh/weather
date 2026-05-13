"use client";

import { useState } from "react";
import { Share2, Check, Twitter, MessageCircle } from "lucide-react";

type Props = {
  city: string;
  temp: number;
  unit: string;
  condition: string;
};

export function SocialShare({ city, temp, unit, condition }: Props) {
  const [copied, setCopied] = useState(false);

  const text = `آب و هوای ${city}: ${temp} ${unit} - ${condition}`;
  const encoded = encodeURIComponent(text);

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encoded}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}&text=${encoded}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="rounded-2xl bg-white/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 p-4 backdrop-blur-sm shadow-lg dark:shadow-none">
      <div className="flex items-center gap-2 text-slate-800 dark:text-white/90 font-medium mb-3">
        <Share2 className="w-5 h-5" />
        اشتراک‌گذاری
      </div>
      <div className="flex flex-wrap gap-2">
        <a
          href={twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1da1f2]/20 hover:bg-[#1da1f2]/30 text-slate-800 dark:text-white transition-colors"
        >
          <Twitter className="w-4 h-4" />
          توییتر
        </a>
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0088cc]/20 hover:bg-[#0088cc]/30 text-slate-800 dark:text-white transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          تلگرام
        </a>
        <button
          type="button"
          onClick={copyToClipboard}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-200/80 dark:bg-white/10 hover:bg-slate-300/80 dark:hover:bg-white/20 text-slate-800 dark:text-white transition-colors"
        >
          {copied ? <Check className="w-4 h-4 text-green-600 dark:text-green-400" /> : <Share2 className="w-4 h-4" />}
          {copied ? "کپی شد" : "کپی متن"}
        </button>
      </div>
    </div>
  );
}
