"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PopularCards({ filter = "" }: { filter?: string }) {
  const router = useRouter();
  const [cards, setCards] = useState<any[]>([]);
  const [visible, setVisible] = useState(12); // first 12

  useEffect(() => {
    fetch("https://docs.google.com/spreadsheets/d/e/2PACX-1vSn9v2PxPHa7QZM8oDj3YLFQr3yRcn5msOayIF0xJF13CkJtNZVYV5hCEGNfwlTij0o1ltC6xqB1lL6/pub?output=csv")
      .then((r) => r.text())
      .then((text) => {
        const rows = text.split("\n").slice(1);
        const data = rows.map((l) => l.split(","));
        setCards(data);
      });
  }, []);

  const combined = (filter || "").toLowerCase();
  const filtered = cards.filter((r) =>
    `${r[0]} ${r[1]} ${r[2]}`.toLowerCase().includes(combined)
  );

  const showMore = () => setVisible((v) => Math.min(v + 12, filtered.length));

  if (filtered.length === 0) return <p className="text-center py-10">No parts found</p>;

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Popular Repairs</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.slice(0, visible).map((r, idx) => {
          const [device, category, partType, partNumber, price] = r;
          return (
            <div key={idx} className="bg-white rounded-2xl shadow hover:shadow-xl transition p-5 border border-gray-100">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg text-gray-900">{device} <span className="text-gray-500">{partType}</span></h3>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">Part #{partNumber}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-4">${price}</p>
              <button
                onClick={() => router.push(`/product/${partNumber}`)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-lg transition"
              >
                Get part + quotes
              </button>
            </div>
          );
        })}
      </div>

      {visible < filtered.length && (
        <div className="text-center mt-8">
          <button
            onClick={showMore}
            className="px-6 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition"
          >
            Load more ({filtered.length - visible} left)
          </button>
        </div>
      )}
    </section>
  );
}
