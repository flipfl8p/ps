"use client";

import { useRouter } from "next/navigation";

export default function CategoryPageClient({ 
  categoryName, 
  deviceName, 
  filtered 
}: { 
  categoryName: string;
  deviceName: string;
  filtered: string[][];
}) {
  const router = useRouter();

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4">
        <a href="/" className="hover:underline">Home</a> → <span>{categoryName} Parts</span>
      </nav>
      <h1 className="text-3xl font-bold mb-2">{categoryName} Repair Parts</h1>
      <p className="text-gray-600 mb-8">OEM-quality parts for {deviceName} and more – in stock, fast shipping.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((row, idx) => {
          const [device, , partType, sku, price, amazonUrl] = row;
          return (
            <button
              key={idx}
              onClick={() => router.push(`/product/${sku}`)}
              className="w-full text-left bg-white rounded-2xl shadow hover:shadow-xl transition p-5 border border-gray-100 cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg text-gray-900">{device} <span className="text-gray-500">{partType}</span></h3>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">Part #{sku}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-4">${price}</p>
              <p className="text-sm text-gray-500">Click to buy →</p>
            </button>
          );
        })}
      </div>
    </main>
  );
}
