"use client";

import { Loader2 } from "lucide-react";

interface ActionButtonProps {
  text: string;
  loading?: boolean;
  disabled?: boolean;
  onClick: () => void;
}

export default function ActionButton({
  text,
  loading = false,
  disabled = false,
  onClick,
}: ActionButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-cyan-500 px-6 py-4 text-lg font-bold text-black transition-all duration-300 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {loading ? (
        <>
          <Loader2
            size={22}
            className="animate-spin"
          />
          Processing...
        </>
      ) : (
        text
      )}
    </button>
  );
}