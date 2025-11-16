import React from "react";
import { useParams, Link } from "react-router-dom";
import { ResepMakanan } from "../data/makanan";
import { ResepMinuman } from "../data/minuman";

export default function Detail() {
  const { id } = useParams();

  // Gabungkan data makanan dan minuman
  const allRecipes = {
    ...ResepMakanan.resep,
    ...ResepMinuman.resep,
  };

  const recipe = allRecipes[id];

  if (!recipe) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">Resep tidak ditemukan</h1>
        <Link to="/home" className="text-blue-600 hover:underline mt-4 block">
          ← Kembali ke Home
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{recipe.nama}</h1>
      <p className="mt-4 text-gray-700">{recipe.deskripsi}</p>

      <h2 className="text-xl font-semibold mt-6">Bahan:</h2>
      <ul className="list-disc ml-6 mt-2 space-y-1">
        {recipe.bahan.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mt-6">Cara Membuat:</h2>
      <ol className="list-decimal ml-6 mt-2 space-y-1">
        {recipe.langkah.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ol>

      <Link to="/home" className="text-blue-600 hover:underline mt-6 block">
        ← Kembali ke Home
      </Link>
    </div>
  );
}
