"use client";

export default function Error({ error, reset }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FFF9F5] px-4 text-[#514B55] sm:px-6">
      <div className="max-w-md rounded-2xl border border-[#F1D8E1] bg-white p-8 text-center shadow-md">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F8DFE7] text-3xl font-semibold text-[#875C6B]">!</div>
        <h2 className="mt-5 text-2xl font-bold text-[#514B55]">Gagal Memuat Halaman</h2>
        <p className="mt-3 text-sm text-[#817985]">
          {error.message || "Terjadi kesalahan saat mengambil data."}
        </p>
        <button onClick={() => reset()} className="mt-6 rounded-lg bg-[#E9DDF8] px-6 py-3 font-semibold text-[#514B55] shadow-sm hover:-translate-y-0.5 hover:bg-[#ddcef1]">
          Coba Lagi
        </button>
      </div>
    </main>
  );
}