"use client";

import { useState } from "react";

export default function Home() {
  
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EGP");

  const [result, setResult] = useState<number | null>(null);
  const [rate, setRate] = useState<number | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleConvert() {
    if (!amount) {
      setError("Please enter an amount");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/convert", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          amount: Number(amount),
          from,
          to,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setResult(data.result);
      setRate(data.rate);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );

      setResult(null);
      setRate(null);
    } finally {
      setLoading(false);
    }
  }

  function handleSwap() {
    setFrom(to);
    setTo(from);

    setResult(null);
    setRate(null);
  }

  return (
    <main className="min-h-screen bg-[#f5f7fb] px-4 py-6 text-slate-900 transition-colors dark:bg-[#080b12] dark:text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl shadow-lg shadow-blue-600/20">
                💱
              </div>

              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                CurrencyFlow
              </span>
            </div>

            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
              Currency Converter
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Convert currencies quickly and easily.
            </p>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-lg shadow-sm transition hover:scale-105 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
          >
            🌙
          </button>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">

          {/* Converter */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 sm:p-8">

            {/* Amount */}
            <div>
              <label className="mb-3 block text-sm font-semibold">
                Amount
              </label>

              <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800">
                <span className="text-xl text-slate-400">
                  $
                </span>

                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-transparent px-3 py-4 text-2xl font-bold outline-none placeholder:text-slate-300 dark:placeholder:text-slate-600"
                />
              </div>
            </div>

            {/* Currency Selection */}
            <div className="relative mt-6 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-end">

              {/* From */}
              <div>
                <label className="mb-3 block text-sm font-semibold">
                  From
                </label>

                <select
                  value={from}
                  onChange={(e) => {
                    setFrom(e.target.value);
                    setResult(null);
                    setRate(null);
                  }}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 font-bold outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="USD">🇺🇸 USD — US Dollar</option>
                  <option value="EGP">🇪🇬 EGP — Egyptian Pound</option>
                  <option value="EUR">🇪🇺 EUR — Euro</option>
                  <option value="GBP">🇬🇧 GBP — British Pound</option>
                  <option value="SAR">🇸🇦 SAR — Saudi Riyal</option>
                  <option value="AED">🇦🇪 AED — UAE Dirham</option>
                </select>
              </div>

              {/* Swap */}
              <button
                type="button"
                onClick={handleSwap}
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-xl shadow-md transition hover:scale-110 hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900"
                aria-label="Swap currencies"
              >
                ⇄
              </button>

              {/* To */}
              <div>
                <label className="mb-3 block text-sm font-semibold">
                  To
                </label>

                <select
                  value={to}
                  onChange={(e) => {
                    setTo(e.target.value);
                    setResult(null);
                    setRate(null);
                  }}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 font-bold outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="EGP">🇪🇬 EGP — Egyptian Pound</option>
                  <option value="USD">🇺🇸 USD — US Dollar</option>
                  <option value="EUR">🇪🇺 EUR — Euro</option>
                  <option value="GBP">🇬🇧 GBP — British Pound</option>
                  <option value="SAR">🇸🇦 SAR — Saudi Riyal</option>
                  <option value="AED">🇦🇪 AED — UAE Dirham</option>
                </select>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-400">
                ⚠️ {error}
              </div>
            )}

            {/* Convert */}
            <button
              type="button"
              onClick={handleConvert}
              disabled={loading}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Converting...
                </>
              ) : (
                <>
                  <span>Convert</span>
                  <span>→</span>
                </>
              )}
            </button>

            {/* Result */}
            {result !== null && (
              <div className="mt-6 rounded-3xl border border-blue-100 bg-blue-50 p-6 dark:border-blue-900/40 dark:bg-blue-950/20">

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Converted amount
                  </span>

                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-slate-900 dark:text-blue-400">
                    Live rate
                  </span>
                </div>

                <div className="mt-4">
                  <span className="text-4xl font-black tracking-tight sm:text-5xl">
                    {Number(result).toLocaleString()}
                  </span>

                  <span className="ml-2 text-lg font-bold text-blue-600 dark:text-blue-400">
                    {to}
                  </span>
                </div>

                {rate !== null && (
                  <div className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                    1 {from} ≈{" "}
                    <span className="font-bold text-slate-700 dark:text-slate-200">
                      {rate} {to}
                    </span>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Sidebar */}
          <aside className="space-y-6">

            {/* Exchange Rate */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900">

              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="font-bold">
                    Exchange Rate
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Latest conversion
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/40">
                  📈
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">

                <div className="flex items-center justify-between">
                  <span className="font-semibold">
                    {from}
                  </span>

                  <span className="text-slate-400">
                    →
                  </span>

                  <span className="font-semibold">
                    {to}
                  </span>
                </div>

                <p className="mt-3 text-2xl font-black">
                  {rate !== null ? rate : "--"}
                </p>
              </div>
            </div>

            {/* Popular */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900">

              <h2 className="font-bold">
                Popular currencies
              </h2>

              <div className="mt-5 space-y-3">
                <CurrencyRow
                  flag="🇺🇸"
                  code="USD"
                  name="US Dollar"
                />

                <CurrencyRow
                  flag="🇪🇺"
                  code="EUR"
                  name="Euro"
                />

                <CurrencyRow
                  flag="🇬🇧"
                  code="GBP"
                  name="British Pound"
                />

                <CurrencyRow
                  flag="🇸🇦"
                  code="SAR"
                  name="Saudi Riyal"
                />

                <CurrencyRow
                  flag="🇦🇪"
                  code="AED"
                  name="UAE Dirham"
                />
              </div>
            </div>
          </aside>
        </div>

        <footer className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 py-6 text-xs text-slate-400 dark:border-slate-800 sm:flex-row">
          <p>
            CurrencyFlow © 2026
          </p>

          <p>
            Exchange rates powered by your backend
          </p>
        </footer>

      </div>
    </main>
  );
}

function CurrencyRow({
  flag,
  code,
  name,
}: {
  flag: string;
  code: string;
  name: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl p-2 transition hover:bg-slate-50 dark:hover:bg-slate-800">

      <div className="flex items-center gap-3">
        <span className="text-xl">
          {flag}
        </span>

        <div>
          <p className="text-sm font-bold">
            {code}
          </p>

          <p className="text-xs text-slate-500">
            {name}
          </p>
        </div>
      </div>

      <span className="text-xs text-slate-400">
        →
      </span>
    </div>
  );
}