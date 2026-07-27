"use client";

import { Download } from "lucide-react";

interface DownloadButtonProps {
  text?: string;
  disabled?: boolean;
  onClick: () => void;
}

export default function DownloadButton({
  text = "Download File",
  disabled = false,
  onClick,
}: DownloadButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-emerald-500 px-6 py-4 text-lg font-bold text-white transition-all duration-300 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <Download size={22} />

      {text}
    </button>
  );
}