import React from "react";

export default function Profile() {
  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Profil Pengguna</h1>
      <div className="bg-white rounded shadow p-4 space-y-2">
        <p><span className="font-semibold">Nama:</span> Fadli Shidqi</p>
        <p><span className="font-semibold">Email:</span> fadli@example.com</p>
        <p><span className="font-semibold">Kelas:</span> Shift 07</p>
      </div>
    </div>
  );
}
