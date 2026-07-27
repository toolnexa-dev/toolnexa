"use client";

import { useState } from "react";

export default function TimestampConverterPage() {
  const [timestamp, setTimestamp] = useState("");
  const [date, setDate] = useState("");

  const timestampToDate = () => {
    if (!timestamp) {
      alert("Enter Unix Timestamp.");
      return;
    }

    const ts = Number(timestamp);

    if (isNaN(ts)) {
      alert("Invalid Timestamp");
      return;
    }

    const d = new Date(ts * 1000);

    setDate(d.toLocaleString());
  };

  const dateToTimestamp = () => {
    if (!date) {
      alert("Select Date.");
      return;
    }

    const ts = Math.floor(new Date(date).getTime() / 1000);

    if (isNaN(ts)) {
      alert("Invalid Date");
      return;
    }

    setTimestamp(ts.toString());
  };

  const currentTimestamp = () => {
    setTimestamp(Math.floor(Date.now() / 1000).toString());
  };

  const copyTimestamp = async () => {
    if (!timestamp) return;
    await navigator.clipboard.writeText(timestamp);
    alert("Timestamp Copied");
  };

  const copyDate = async () => {
    if (!date) return;
    await navigator.clipboard.writeText(date);
    alert("Date Copied");
  };

  const clearAll = () => {
    setTimestamp("");
    setDate("");
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">

        <h1 className="text-5xl font-bold">
          Timestamp <span className="text-cyan-400">Converter</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Convert Unix Timestamp and Date instantly.
        </p>

        <div className="mt-10 space-y-8">

          <div>

            <label className="mb-2 block font-bold">
              Unix Timestamp
            </label>

            <input
              value={timestamp}
              onChange={(e) => setTimestamp(e.target.value)}
              className="w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
              placeholder="1712345678"
            />

            <div className="mt-4 flex flex-wrap gap-3">

              <button
                onClick={timestampToDate}
                className="rounded-xl bg-cyan-500 px-5 py-3 font-bold text-black"
              >
                Timestamp → Date
              </button>

              <button
                onClick={currentTimestamp}
                className="rounded-xl bg-blue-500 px-5 py-3 font-bold"
              >
                Current Timestamp
              </button>

              <button
                onClick={copyTimestamp}
                className="rounded-xl bg-green-500 px-5 py-3 font-bold"
              >
                Copy
              </button>

            </div>

          </div>

          <div>

            <label className="mb-2 block font-bold">
              Date & Time
            </label>

            <input
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
            />

            <div className="mt-4 flex flex-wrap gap-3">

              <button
                onClick={dateToTimestamp}
                className="rounded-xl bg-purple-500 px-5 py-3 font-bold"
              >
                Date → Timestamp
              </button>

              <button
                onClick={copyDate}
                className="rounded-xl bg-green-500 px-5 py-3 font-bold"
              >
                Copy
              </button>

            </div>

          </div>

          <button
            onClick={clearAll}
            className="rounded-xl bg-red-500 px-6 py-3 font-bold"
          >
            Clear
          </button>

        </div>

      </div>
    </main>
  );
}