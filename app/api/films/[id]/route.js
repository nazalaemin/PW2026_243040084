import { NextResponse } from "next/server";
import { getSemuaFilm, setSemuaFilm } from "@/lib/filmStore";

export async function GET(request, { params }) {
  const { id } = await params;
  const film = getSemuaFilm().find((item) => item.id === Number(id));

  if (!film) {
    return NextResponse.json({ pesan: `Film dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }
  return NextResponse.json({ data: film }, { status: 200 });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const film = getSemuaFilm().find((item) => item.id === Number(id));

  if (!film) {
    return NextResponse.json({ pesan: `Film dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }

  try {
    const body = await request.json();
    const fieldDiizinkan = ["judul", "genre", "tahun", "rating", "status"];
    const fieldDikirim = Object.keys(body);

    if (
      !body || typeof body !== "object" || Array.isArray(body) ||
      fieldDikirim.length === 0 ||
      fieldDikirim.some((field) => !fieldDiizinkan.includes(field))
    ) {
      return NextResponse.json({ pesan: "Data perubahan kosong atau field tidak valid." }, { status: 400 });
    }

    const perubahan = {};

    if (body.judul !== undefined) {
      if (typeof body.judul !== "string" || !body.judul.trim()) {
        return NextResponse.json({ pesan: "Judul tidak boleh kosong." }, { status: 400 });
      }
      perubahan.judul = body.judul.trim();
    }

    if (body.genre !== undefined) {
      if (typeof body.genre !== "string" || !body.genre.trim()) {
        return NextResponse.json({ pesan: "Genre tidak boleh kosong." }, { status: 400 });
      }
      perubahan.genre = body.genre.trim();
    }

    if (body.tahun !== undefined) {
      const tahun = Number(body.tahun);
      if (!Number.isInteger(tahun) || tahun < 1888 || tahun > new Date().getFullYear()) {
        return NextResponse.json({ pesan: "Tahun film tidak valid." }, { status: 400 });
      }
      perubahan.tahun = tahun;
    }

    if (body.rating !== undefined) {
      const rating = Number(body.rating);
      if (!Number.isFinite(rating) || rating < 0 || rating > 10) {
        return NextResponse.json({ pesan: "Rating harus antara 0 sampai 10." }, { status: 400 });
      }
      perubahan.rating = rating;
    }

    if (body.status !== undefined) {
      const statusValid = ["Ditonton", "Belum Ditonton", "Sedang Ditonton"];
      if (!statusValid.includes(body.status)) {
        return NextResponse.json({ pesan: "Status film tidak valid." }, { status: 400 });
      }
      perubahan.status = body.status;
    }

    Object.assign(film, perubahan);
    return NextResponse.json({ pesan: "Data film berhasil diperbarui.", data: film }, { status: 200 });
  } catch {
    return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const daftarFilm = getSemuaFilm();
  const film = daftarFilm.find((item) => item.id === Number(id));

  if (!film) {
    return NextResponse.json({ pesan: `Film dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }

  setSemuaFilm(daftarFilm.filter((item) => item.id !== Number(id)));
  return NextResponse.json({ pesan: "Film berhasil dihapus." }, { status: 200 });
}