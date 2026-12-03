import { NextResponse } from "next/server";
import { getSemuaFilm } from "@/lib/filmStore";

export async function GET() {
  const films = getSemuaFilm();
  return NextResponse.json(
    { pesan: "Data film berhasil diambil.", total: films.length, data: films },
    { status: 200 }
  );
}

export async function POST(request) {
  try {
    const body = await request.json();
    const judul = typeof body.judul === "string" ? body.judul.trim() : "";
    const genre = typeof body.genre === "string" ? body.genre.trim() : "";
    const tahun = Number(body.tahun);
    const rating = Number(body.rating);

    if (
      !judul || !genre ||
      !Number.isInteger(tahun) || tahun < 1888 || tahun > new Date().getFullYear() ||
      !Number.isFinite(rating) || rating < 0 || rating > 10
    ) {
      return NextResponse.json(
        { pesan: "Input tidak valid. Periksa judul, genre, tahun, dan rating." },
        { status: 400 }
      );
    }

    const daftarFilm = getSemuaFilm();
    const idBaru = daftarFilm.length > 0
      ? Math.max(...daftarFilm.map((film) => film.id)) + 1
      : 1;

    const filmBaru = {
      id: idBaru, judul, genre, tahun, rating, status: "Belum Ditonton"
    };
    daftarFilm.push(filmBaru);

    return NextResponse.json(
      { pesan: "Film berhasil ditambahkan.", data: filmBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
  }
}