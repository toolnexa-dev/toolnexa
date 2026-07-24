"use client";

import { useState } from "react";
import { jsPDF } from "jspdf";

export default function ImageToPDFPage() {
  const [images, setImages] = useState<File[]>([]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const handleConvert = async () => {
    if (images.length === 0) {
      alert("Please select at least one image.");
      return;
    }

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    for (let i = 0; i < images.length; i++) {
      const image = images[i];

      const imageData = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(image);
      });

      if (i > 0) {
        pdf.addPage();
      }

      const img = new Image();

      await new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.src = imageData;
      });

      const pageWidth = 210;
      const pageHeight = 297;

      const ratio = Math.min(
        pageWidth / img.width,
        pageHeight / img.height
      );

      const width = img.width * ratio;
      const height = img.height * ratio;

      const x = (pageWidth - width) / 2;
      const y = (pageHeight - height) / 2;

      const format = image.type === "image/png" ? "PNG" : "JPEG";

      pdf.addImage(imageData, format, x, y, width, height);
    }

    pdf.save("images.pdf");
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold">
          Image <span className="text-cyan-400">to PDF</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Convert JPG and PNG images into a PDF document.
        </p>

        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10 text-center">
          <input
            type="file"
            accept="image/png,image/jpeg"
            multiple
            onChange={handleImageChange}
            className="mb-6 block mx-auto"
          />

          {images.length === 0 ? (
            <p className="text-gray-400">No images selected.</p>
          ) : (
            <ul className="mb-6 space-y-2">
              {images.map((image, index) => (
                <li key={index} className="text-cyan-400">
                  {image.name}
                </li>
              ))}
            </ul>
          )}

          <button
            onClick={handleConvert}
            className="rounded-xl bg-cyan-500 px-8 py-3 font-bold hover:bg-cyan-600 transition"
          >
            Convert to PDF
          </button>
        </div>
      </div>
    </main>
  );
}