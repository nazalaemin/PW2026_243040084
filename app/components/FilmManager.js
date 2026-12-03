"use client";

import { useEffect, useState } from "react";

const STATUS = ["Belum Ditonton", "Sedang Ditonton", "Ditonton"];

export default function FilmManager() {
  const [films, setFilms] = useState([]);
  const [judul, setJudul] = useState("");
  const [genre, setGenre] = useState("");
  const [tahun, setTahun] = useState("");
  const [rating, setRating] = useState("");
  const [cari, setCari] = useState("");
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);

  async function ambilFilm() {
    const response = await fetch("/api/films");
    const result = await response.json();
    if (!response.ok) throw new Error(result.pesan);
    return result.data;
  }

  async function muatFilm() {
    try {
      setFilms(await ambilFilm());
    } catch (error) {
      setPesan(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    ambilFilm()
      .then((data) => {
        if (active) setFilms(data);
      })
      .catch((error) => {
        if (active) setPesan(error.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  function kosongkanForm() {
    setJudul("");
    setGenre("");
    setTahun("");
    setRating("");
    setEditId(null);
  }

  async function simpanFilm(e) {
    e.preventDefault();
    setPesan("");
    const data = { judul, genre, tahun: Number(tahun), rating: Number(rating) };

    try {
      const response = await fetch(editId ? `/api/films/${editId}` : "/api/films", {
        method: editId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.pesan);
      setPesan(result.pesan);
      kosongkanForm();
      setLoading(true);
      await muatFilm();
    } catch (error) {
      setPesan(error.message);
    }
  }

  function editFilm(film) {
    setEditId(film.id);
    setJudul(film.judul);
    setGenre(film.genre);
    setTahun(String(film.tahun));
    setRating(String(film.rating));
    setPesan("");
  }

  async function ubahStatus(film) {
    const index = STATUS.indexOf(film.status);
    const statusBaru = STATUS[(index + 1) % STATUS.length];
    try {
      const response = await fetch(`/api/films/${film.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: statusBaru })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.pesan);
      setPesan(result.pesan);
      setLoading(true);
      await muatFilm();
    } catch (error) {
      setPesan(error.message);
    }
  }

  async function hapusFilm(id) {
    if (!window.confirm("Apakah kamu yakin ingin menghapus film ini?")) return;
    try {
      const response = await fetch(`/api/films/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.pesan);
      setPesan(result.pesan);
      setLoading(true);
      await muatFilm();
    } catch (error) {
      setPesan(error.message);
    }
  }

  const filmFilter = films.filter((film) =>
    film.judul.toLowerCase().includes(cari.toLowerCase())
  );
  const jumlahDitonton = films.filter((film) => film.status === "Ditonton").length;
  const jumlahBelum = films.filter((film) => film.status === "Belum Ditonton").length;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#EEE5EB] bg-white p-6 shadow-sm">
          <p className="text-sm text-[#817985]">Total Koleksi</p>
          <h3 className="mt-2 text-3xl font-bold">{films.length}</h3>
        </div>
        <div className="rounded-2xl border border-[#DDEDE2] bg-[#F8FCF9] p-6 shadow-sm">
          <p className="text-sm text-[#817985]">Sudah Ditonton</p>
          <h3 className="mt-2 text-3xl font-bold text-[#668C70]">{jumlahDitonton}</h3>
        </div>
        <div className="rounded-2xl border border-[#E9DDF8] bg-[#FCFAFF] p-6 shadow-sm">
          <p className="text-sm text-[#817985]">Belum Ditonton</p>
          <h3 className="mt-2 text-3xl font-bold text-[#80659F]">{jumlahBelum}</h3>
        </div>
      </div>

      {pesan && (
        <div className="rounded-xl border border-[#DFECF8] bg-[#F3F8FD] p-4 text-sm text-[#514B55] shadow-sm">
          {pesan}
          <button onClick={() => setPesan("")} aria-label="Tutup notifikasi" className="float-right rounded-md px-2 font-bold text-[#716976] hover:bg-[#DFECF8]">X</button>
        </div>
      )}

      <div>
        <h3 className="mb-3 text-xl font-bold">Daftar Koleksi Film</h3>
        <input
          type="text"
          placeholder="Cari judul film..."
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          className="w-full rounded-xl border border-[#EEE5EB] bg-white px-5 py-4 text-[#514B55] shadow-sm outline-none placeholder:text-[#A69DA8] focus:border-[#C9B2E8] focus:ring-2 focus:ring-[#E9DDF8]"
        />
      </div>

      {loading ? (
        <p className="animate-pulse rounded-xl border border-[#EEE5EB] bg-white p-6 text-[#817985] shadow-sm">Memuat data film...</p>
      ) : filmFilter.length === 0 ? (
        <p className="rounded-xl border border-[#EEE5EB] bg-white p-6 text-center text-[#817985] shadow-sm">Film tidak ditemukan.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filmFilter.map((film) => (
            <article key={film.id} className="rounded-2xl border border-[#EEE5EB] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-bold">{film.judul}</h4>
                  <p className="mt-1 text-sm text-[#817985]">{film.genre} · {film.tahun}</p>
                  <p className="mt-2 text-sm font-semibold text-[#9272B8]">★ {film.rating}/10</p>
                </div>
                <span className="rounded-full bg-[#E9DDF8] px-3 py-2 text-xs font-semibold text-[#66517E]">#{film.id}</span>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button onClick={() => ubahStatus(film)} className="rounded-lg bg-[#DDEDE2] px-3 py-2 text-xs font-semibold text-[#4F7559] hover:bg-[#cce3d3]">
                  {film.status}
                </button>
                <button onClick={() => editFilm(film)} className="rounded-lg bg-[#DFECF8] px-4 py-2 text-xs font-semibold text-[#536D87] hover:bg-[#cfe1f2]">
                  Edit
                </button>
                <button onClick={() => hapusFilm(film.id)} className="rounded-lg bg-[#F8DFE7] px-4 py-2 text-xs font-semibold text-[#875C6B] hover:bg-[#f1cbd8]">
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="rounded-2xl border border-[#EEE5EB] bg-white p-6 shadow-sm md:p-8">
        <h3 className="text-xl font-bold">{editId ? "Edit Data Film" : "Tambah Film Baru"}</h3>
        <p className="mt-2 text-sm text-[#817985]">Lengkapi informasi film yang ingin dimasukkan.</p>
        <form onSubmit={simpanFilm} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#716976]">Judul Film</label>
            <input type="text" required value={judul} onChange={(e) => setJudul(e.target.value)} placeholder="Contoh: Avatar" className="w-full rounded-lg border border-[#EEE5EB] bg-[#FFFCFA] px-4 py-3 text-[#514B55] outline-none placeholder:text-[#A69DA8] focus:border-[#C9B2E8] focus:ring-2 focus:ring-[#E9DDF8]" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#716976]">Genre</label>
              <input type="text" required value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="Action" className="w-full rounded-lg border border-[#EEE5EB] bg-[#FFFCFA] px-4 py-3 text-[#514B55] outline-none placeholder:text-[#A69DA8] focus:border-[#C9B2E8] focus:ring-2 focus:ring-[#E9DDF8]" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[#716976]">Tahun</label>
              <input type="number" required min="1888" max={new Date().getFullYear()} value={tahun} onChange={(e) => setTahun(e.target.value)} placeholder="2024" className="w-full rounded-lg border border-[#EEE5EB] bg-[#FFFCFA] px-4 py-3 text-[#514B55] outline-none placeholder:text-[#A69DA8] focus:border-[#C9B2E8] focus:ring-2 focus:ring-[#E9DDF8]" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[#716976]">Rating (0-10)</label>
              <input type="number" required min="0" max="10" step="0.1" value={rating} onChange={(e) => setRating(e.target.value)} placeholder="8.5" className="w-full rounded-lg border border-[#EEE5EB] bg-[#FFFCFA] px-4 py-3 text-[#514B55] outline-none placeholder:text-[#A69DA8] focus:border-[#C9B2E8] focus:ring-2 focus:ring-[#E9DDF8]" />
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" className="rounded-xl bg-[#E9DDF8] px-6 py-3 font-bold text-[#514B55] shadow-sm hover:-translate-y-0.5 hover:bg-[#ddcef1]">
              {editId ? "Simpan Perubahan" : "Tambah Film"}
            </button>
            {editId && (
              <button type="button" onClick={kosongkanForm} className="rounded-xl border border-[#EEE5EB] bg-white px-6 py-3 font-bold text-[#716976] hover:bg-[#F8DFE7]">
                Batal Edit
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}