"use client";

import { useState } from "react";

export default function UUIDGeneratorPage() {
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState(1);

  const generateUUIDs = () => {
    const list: string[] = [];

    for (let i = 0; i < count; i++) {
      list.push(crypto.randomUUID());
    }

    setUuids(list);
  };

  const copySingle = async (uuid: string) => {
    await navigator.clipboard.writeText(uuid);
    alert("UUID Copied");
  };

  const copyAll = async () => {
    if (uuids.length === 0) {
      alert("Generate UUID first.");
      return;
    }

    await navigator.clipboard.writeText(uuids.join("\n"));
    alert("All UUIDs Copied");
  };

  const downloadTXT = () => {
    if (uuids.length === 0) {
      alert("Generate UUID first.");
      return;
    }

    const blob = new Blob([uuids.join("\n")], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "uuids.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setUuids([]);
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">

        <h1 className="text-5xl font-bold">
          UUID <span className="text-cyan-400">Generator</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Generate Version 4 UUIDs instantly.
        </p>

        <div className="mt-10 rounded-2xl border border-cyan-500 bg-slate-900 p-8">

          <label className="font-semibold">
            Number of UUIDs
          </label>

          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => {
              let value = Number(e.target.value);

              if (value < 1) value = 1;
              if (value > 100) value = 100;

              setCount(value);
            }}
            className="mt-3 w-full rounded-lg bg-gray-800 p-3 outline-none"
          />

          <button
            onClick={generateUUIDs}
            className="mt-6 w-full rounded-xl bg-cyan-500 py-3 font-bold text-black hover:bg-cyan-600"
          >
            Generate UUID
          </button>

          {uuids.length > 0 && (

            <>

              <div className="mt-8 flex flex-wrap gap-4">

                <button
                  onClick={copyAll}
                  className="rounded-xl bg-green-500 px-6 py-3 font-bold hover:bg-green-600"
                >
                  Copy All
                </button>

                <button
                  onClick={downloadTXT}
                  className="rounded-xl bg-blue-500 px-6 py-3 font-bold hover:bg-blue-600"
                >
                  Download TXT
                </button>

                <button
                  onClick={clearAll}
                  className="rounded-xl bg-red-500 px-6 py-3 font-bold hover:bg-red-600"
                >
                  Clear
                </button>

              </div>

              <div className="mt-8 space-y-4">

                {uuids.map((uuid, index) => (

                  <div
                    key={index}
                    className="rounded-xl bg-gray-800 p-5"
                  >

                    <p className="break-all font-mono text-cyan-400">
                      {uuid}
                    </p>

                    <button
                      onClick={() => copySingle(uuid)}
                      className="mt-4 rounded-lg bg-cyan-500 px-5 py-2 font-bold text-black"
                    >
                      Copy
                    </button>

                  </div>

                ))}

              </div>

            </>

          )}

        </div>

      </div>
    </main>
  );
}