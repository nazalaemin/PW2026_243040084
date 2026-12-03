const dataAwal = [
  { id: 1, judul: "Interstellar", genre: "Sci-Fi", tahun: 2014, rating: 8.7, status: "Ditonton" },
  { id: 2, judul: "Inception", genre: "Action", tahun: 2010, rating: 8.8, status: "Belum Ditonton" },
  { id: 3, judul: "The Batman", genre: "Action", tahun: 2022, rating: 7.8, status: "Sedang Ditonton" }
];

if (!globalThis.filmStore) {
  globalThis.filmStore = [...dataAwal];
}

export function getSemuaFilm() {
  return globalThis.filmStore;
}

export function setSemuaFilm(dataBaru) {
  globalThis.filmStore = dataBaru;
}