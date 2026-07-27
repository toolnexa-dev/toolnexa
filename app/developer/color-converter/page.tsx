"use client";

import { useState } from "react";

export default function ColorConverterPage() {
  const [hex, setHex] = useState("#00bcd4");
  const [rgb, setRgb] = useState("0,188,212");

  const hexToRgb = () => {
    try {
      let color = hex.replace("#", "");

      if (color.length !== 6) {
        alert("Invalid HEX Color");
        return;
      }

      const r = parseInt(color.substring(0, 2), 16);
      const g = parseInt(color.substring(2, 4), 16);
      const b = parseInt(color.substring(4, 6), 16);

      setRgb(`${r}, ${g}, ${b}`);
    } catch {
      alert("Invalid HEX Color");
    }
  };

  const rgbToHex = () => {
    try {
      const values = rgb.split(",");

      if (values.length !== 3) {
        alert("Invalid RGB");
        return;
      }

      const r = Number(values[0]);
      const g = Number(values[1]);
      const b = Number(values[2]);

      const hexColor =
        "#" +
        [r, g, b]
          .map((v) => {
            if (v < 0 || v > 255 || isNaN(v)) {
              throw new Error();
            }
            return v.toString(16).padStart(2, "0");
          })
          .join("");

      setHex(hexColor.toUpperCase());
    } catch {
      alert("Invalid RGB");
    }
  };

  const copyHex = async () => {
    await navigator.clipboard.writeText(hex);
    alert("HEX Copied");
  };

  const copyRgb = async () => {
    await navigator.clipboard.writeText(rgb);
    alert("RGB Copied");
  };

  const clearAll = () => {
    setHex("#000000");
    setRgb("0,0,0");
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">

        <h1 className="text-5xl font-bold">
          Color <span className="text-cyan-400">Converter</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Convert HEX and RGB colors instantly.
        </p>

        <div className="mt-10 flex justify-center">

          <div
            className="h-40 w-40 rounded-2xl border-4 border-white"
            style={{ backgroundColor: hex }}
          />

        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>

            <label className="mb-3 block font-bold">
              HEX
            </label>

            <input
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              className="w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
            />

            <div className="mt-4 flex gap-3">

              <button
                onClick={hexToRgb}
                className="rounded-xl bg-cyan-500 px-5 py-3 font-bold text-black"
              >
                HEX → RGB
              </button>

              <button
                onClick={copyHex}
                className="rounded-xl bg-green-500 px-5 py-3 font-bold"
              >
                Copy
              </button>

            </div>

          </div>

          <div>

            <label className="mb-3 block font-bold">
              RGB
            </label>

            <input
              value={rgb}
              onChange={(e) => setRgb(e.target.value)}
              className="w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
            />

            <div className="mt-4 flex gap-3">

              <button
                onClick={rgbToHex}
                className="rounded-xl bg-blue-500 px-5 py-3 font-bold"
              >
                RGB → HEX
              </button>

              <button
                onClick={copyRgb}
                className="rounded-xl bg-green-500 px-5 py-3 font-bold"
              >
                Copy
              </button>

            </div>

          </div>

        </div>

        <button
          onClick={clearAll}
          className="mt-8 rounded-xl bg-red-500 px-6 py-3 font-bold"
        >
          Clear
        </button>

      </div>
    </main>
  );
}