"use client";

import { FileText, Trash2 } from "lucide-react";

interface FilePreviewProps {
  files: File[];
  onRemove: (index: number) => void;
}

export default function FilePreview({
  files,
  onRemove,
}: FilePreviewProps) {
  if (files.length === 0) return null;

  return (
    <div className="mt-8 rounded-3xl border border-cyan-500/20 bg-slate-900 p-6">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Uploaded Files
      </h2>

      <div className="space-y-4">

        {files.map((file, index) => (

          <div
            key={index}
            className="flex items-center justify-between rounded-2xl border border-slate-700 bg-slate-800 p-4 transition hover:border-cyan-500/40"
          >

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-red-500/20 p-3">
                <FileText
                  size={28}
                  className="text-red-400"
                />
              </div>

              <div>

                <h3 className="font-semibold text-white">
                  {file.name}
                </h3>

                <p className="text-sm text-gray-400">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>

              </div>

            </div>

            <button
              onClick={() => onRemove(index)}
              className="rounded-xl bg-red-500 p-3 transition hover:bg-red-600"
            >
              <Trash2
                size={18}
                className="text-white"
              />
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}