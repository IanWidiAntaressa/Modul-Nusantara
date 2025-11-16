// src/pages/HomePage.jsx
import { useState } from 'react';
import { ResepMakanan } from '../data/makanan';
import { ResepMinuman } from '../data/minuman';
import HeroSection from '../components/home/HeroSection';
import FeaturedMakananSection from '../components/home/FeaturedMakananSection';
import FeaturedMinumanSection from '../components/home/FeaturedMinumanSection';

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const makananList = Object.values(ResepMakanan.resep);
  const minumanList = Object.values(ResepMinuman.resep);

  // gabungkan semua resep untuk pencarian
  const allRecipes = [
    ...makananList.map((item) => ({ ...item, category: "Makanan" })),
    ...minumanList.map((item) => ({ ...item, category: "Minuman" })),
  ];

  const filteredRecipes = allRecipes.filter((item) =>
    item.nama.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredRecipes.length / itemsPerPage);
  const paginatedData = filteredRecipes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const featuredMakanan = makananList.slice(0, 3);
  const featuredMinuman = minumanList.slice(0, 2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <HeroSection />

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto px-4 md:px-8 mt-8">
        <input
          type="text"
          placeholder="Cari resep..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full border rounded p-2"
        />
      </div>

      {/* Hasil Pencarian */}
      {search && (
        <div className="max-w-4xl mx-auto px-4 md:px-8 mt-6">
          <h2 className="text-lg font-semibold mb-3">Hasil Pencarian:</h2>
          <ul className="space-y-2">
            {paginatedData.map((item, index) => (
              <li key={index} className="p-3 bg-white rounded shadow">
                {item.nama} <span className="text-gray-500">({item.category})</span>
              </li>
            ))}
          </ul>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex gap-2 mt-4">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              >
                Prev
              </button>
              <span className="px-3 py-1">
                {currentPage} / {totalPages}
              </span>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 space-y-12 md:space-y-16">
        <FeaturedMakananSection featuredMakanan={featuredMakanan} />
        <FeaturedMinumanSection featuredMinuman={featuredMinuman} />
      </main>
    </div>
  );
}
