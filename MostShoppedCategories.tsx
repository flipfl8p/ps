"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function MostShoppedCategories() {
  const router = useRouter();
  const [cats, setCats] = useState<string[]>([]);

  useEffect(() => {
    fetch("https://docs.google.com/spreadsheets/d/e/2PACX-1vSn9v2PxPHa7QZM8oDj3YLFQr3yRcn5msOayIF0xJF13CkJtNZVYV5hCEGNfwlTij0o1ltC6xqB1lL6/pub?output=csv")
      .then((r) => r.text())
      .then((text) => {
        const rows = text.split("\n").slice(1);
        const unique = [...new Set(rows.map((l) => l.split(",")[1]))]; // Category column
        setCats(unique.slice(0, 6)); // top 6 categories
      });
  }, []);

  if (cats.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Most Shopped Categories</h2>
        <a
          href="/categories"
          className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition"
        >
          All Categories →
        </a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {cats.map((cat) => (
          <div
            key={cat}
            onClick={() => router.push(`/category/${cat.toLowerCase().replace(/\s+/g, "-")}`)}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 cursor-pointer text-center"
          >
            <h3 className="font-semibold text-gray-900">{cat}</h3>
            <p className="text-sm text-gray-500 mt-1">Shop {cat} parts →</p>
          </div>
        ))}
      </div>
    </section>
  );
}
