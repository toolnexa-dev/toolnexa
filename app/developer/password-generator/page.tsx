"use client";

import { useMemo, useState } from "react";

export default function PasswordGeneratorPage() {
  const [length, setLength] = useState(16);

  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);

  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let chars = "";

    if (uppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) chars += "0123456789";
    if (symbols) chars += "!@#$%^&*()_+-={}[]<>?/";

    if (!chars) {
      alert("Select at least one option.");
      return;
    }

    let result = "";

    for (let i = 0; i < length; i++) {
      const random = Math.floor(Math.random() * chars.length);
      result += chars[random];
    }

    setPassword(result);
  };

  const copyPassword = async () => {
    if (!password) {
      alert("Generate a password first.");
      return;
    }

    await navigator.clipboard.writeText(password);

    alert("Password Copied.");
  };

  const strength = useMemo(() => {
    let score = 0;

    if (length >= 12) score++;
    if (uppercase) score++;
    if (lowercase) score++;
    if (numbers) score++;
    if (symbols) score++;

    if (score <= 2)
      return {
        text: "Weak",
        color: "text-red-400",
      };

    if (score <= 4)
      return {
        text: "Medium",
        color: "text-yellow-400",
      };

    return {
      text: "Strong",
      color: "text-green-400",
    };
  }, [length, uppercase, lowercase, numbers, symbols]);

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          Password{" "}
          <span className="text-cyan-400">
            Generator
          </span>
        </h1>

        <p className="mt-4 text-gray-400">
          Generate secure passwords instantly.
        </p>

        <div className="mt-10 rounded-2xl border border-cyan-500 bg-slate-900 p-8">

          <label className="font-semibold">
            Password Length
          </label>

          <input
            type="range"
            min={4}
            max={64}
            value={length}
            onChange={(e) =>
              setLength(Number(e.target.value))
            }
            className="mt-3 w-full"
          />

          <p className="mt-2 text-cyan-400">
            {length} Characters
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={uppercase}
                onChange={(e) =>
                  setUppercase(e.target.checked)
                }
              />
              Uppercase Letters
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={lowercase}
                onChange={(e) =>
                  setLowercase(e.target.checked)
                }
              />
              Lowercase Letters
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={numbers}
                onChange={(e) =>
                  setNumbers(e.target.checked)
                }
              />
              Numbers
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={symbols}
                onChange={(e) =>
                  setSymbols(e.target.checked)
                }
              />
              Symbols
            </label>

          </div>

          <button
            onClick={generatePassword}
            className="mt-8 w-full rounded-xl bg-cyan-500 py-3 font-bold text-black hover:bg-cyan-600"
          >
            Generate Password
          </button>

          {password && (
            <div className="mt-8 rounded-xl bg-gray-800 p-6">

              <h2 className="text-lg font-bold">
                Generated Password
              </h2>

              <p className="mt-4 break-all rounded-lg bg-black p-4 font-mono text-cyan-400">
                {password}
              </p>

              <p
                className={`mt-4 font-bold ${strength.color}`}
              >
                Strength : {strength.text}
              </p>

              <button
                onClick={copyPassword}
                className="mt-6 rounded-xl bg-green-500 px-6 py-3 font-bold hover:bg-green-600"
              >
                Copy Password
              </button>

            </div>
          )}

        </div>

      </div>
    </main>
  );
}