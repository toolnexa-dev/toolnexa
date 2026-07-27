"use client";

import { useState } from "react";

export default function JWTDecoderPage() {
  const [token, setToken] = useState("");
  const [header, setHeader] = useState("");
  const [payload, setPayload] = useState("");

  const decodeJWT = () => {
    try {
      const parts = token.trim().split(".");

      if (parts.length !== 3) {
        alert("Invalid JWT Token");
        return;
      }

      const decode = (str: string) => {
        str = str.replace(/-/g, "+").replace(/_/g, "/");

        while (str.length % 4) {
          str += "=";
        }

        return JSON.parse(atob(str));
      };

      const decodedHeader = decode(parts[0]);
      const decodedPayload = decode(parts[1]);

      setHeader(JSON.stringify(decodedHeader, null, 2));
      setPayload(JSON.stringify(decodedPayload, null, 2));
    } catch (err) {
      alert("Invalid JWT Token");
    }
  };

  const copyHeader = async () => {
    if (!header) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(header);
    alert("Header Copied");
  };

  const copyPayload = async () => {
    if (!payload) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(payload);
    alert("Payload Copied");
  };

  const clearAll = () => {
    setToken("");
    setHeader("");
    setPayload("");
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-5xl font-bold">
          JWT <span className="text-cyan-400">Decoder</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Decode JWT Header and Payload instantly.
        </p>

        <div className="mt-10">

          <textarea
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Paste JWT Token Here..."
            className="h-40 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
          />

          <div className="mt-6 flex flex-wrap gap-4">

            <button
              onClick={decodeJWT}
              className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-600"
            >
              Decode JWT
            </button>

            <button
              onClick={clearAll}
              className="rounded-xl bg-red-500 px-6 py-3 font-bold hover:bg-red-600"
            >
              Clear
            </button>

          </div>

        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>

            <div className="mb-3 flex items-center justify-between">

              <h2 className="text-xl font-bold">
                Header
              </h2>

              <button
                onClick={copyHeader}
                className="rounded-lg bg-green-500 px-4 py-2 font-bold"
              >
                Copy
              </button>

            </div>

            <textarea
              value={header}
              readOnly
              className="h-96 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 font-mono outline-none"
            />

          </div>

          <div>

            <div className="mb-3 flex items-center justify-between">

              <h2 className="text-xl font-bold">
                Payload
              </h2>

              <button
                onClick={copyPayload}
                className="rounded-lg bg-green-500 px-4 py-2 font-bold"
              >
                Copy
              </button>

            </div>

            <textarea
              value={payload}
              readOnly
              className="h-96 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 font-mono outline-none"
            />

          </div>

        </div>

      </div>
    </main>
  );
}