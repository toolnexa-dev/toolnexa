"use client";

import { UploadCloud } from "lucide-react";

interface UploadBoxProps {
  accept?: string;
  multiple?: boolean;
  onFilesSelected: (files: FileList) => void;
}

export default function UploadBox({
  accept = "*",
  multiple = false,
  onFilesSelected,
}: UploadBoxProps) {
  return (
    <label className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-cyan-500/30 bg-slate-900 px-6 py-16 transition-all duration-300 hover:border-cyan-400 hover:bg-slate-800">

      <UploadCloud
        size={64}
        className="text-cyan-400"
      />

      <h2 className="mt-6 text-2xl font-bold text-white">
        Drag & Drop Files
      </h2>

      <p className="mt-3 text-center text-gray-400">
        or click here to browse from your device
      </p>

      <input
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          if (e.target.files) {
            onFilesSelected(e.target.files);
          }
        }}
      />

    </label>
  );
}