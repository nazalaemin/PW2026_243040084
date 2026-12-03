import Link from "next/link";
import FilmManager from "./components/FilmManager";

export default async function Home() {
  const response = await fetch("https://api.tvmaze.com/shows?page=1", {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Gagal mengambil data dari API TVMaze.");
  }

  const data = await response.json();
  const daftarFilm = data.slice(0, 8);

  return (
    <main className="min-h-screen bg-[#FFF9F5] text-[#514B55]">
      <nav className="border-b border-[#EEE5EB] bg-white/90 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6">
          <Link href="/" className="text-2xl font-black tracking-wider text-[#9272B8]">
            CINE<span className="text-[#514B55]">LIST.</span>
          </Link>
          <div className="flex gap-3 text-xs font-semibold text-[#716976] sm:gap-6 sm:text-sm">
            <a href="#discover" className="rounded-full px-3 py-2 hover:bg-[#E9DDF8] hover:text-[#514B55]">Discover</a>
            <a href="#koleksi" className="rounded-full px-3 py-2 hover:bg-[#F8DFE7] hover:text-[#514B55]">Koleksi Saya</a>
          </div>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-16">
        <div className="rounded-3xl border border-[#EEE5EB] bg-gradient-to-br from-[#F8DFE7] via-[#FFF9F5] to-[#E9DDF8] p-7 shadow-sm sm:p-10 md:p-16">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#80659F] sm:text-sm sm:tracking-[4px]">
            Movie Discovery Platform
          </p>
          <h1 className="max-w-2xl text-4xl font-black leading-tight text-[#514B55] md:text-6xl">
            Temukan Film Favoritmu di <span className="text-[#9272B8]">CineList.</span>
          </h1>
          <p className="mt-5 max-w-xl leading-7 text-[#716976]">
            Jelajahi berbagai film dan serial menarik. Simpan koleksi film favoritmu
            dan atur daftar tontonan dalam satu tempat.
          </p>
          <a href="#discover" className="mt-8 inline-block rounded-xl bg-[#E9DDF8] px-7 py-3 font-bold text-[#514B55] shadow-sm hover:-translate-y-0.5 hover:bg-[#ddcef1]">
            Jelajahi Film
          </a>
        </div>
      </section>

      <section id="discover" className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 md:pb-16">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#9272B8]">Public API - TVMaze</p>
          <h2 className="mt-2 text-3xl font-bold text-[#514B55]">Discover Movies & Shows</h2>
          <p className="mt-2 text-sm text-[#817985]">
            Data diambil langsung dari API publik menggunakan Server Component Next.js.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {daftarFilm.map((film) => (
            <article key={film.id} className="overflow-hidden rounded-2xl border border-[#EEE5EB] bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="aspect-[2/3] bg-[#DFECF8]">
                {film.image?.medium ? (
                  <img src={film.image.medium} alt={film.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-[#817985]">No Image</div>
                )}
              </div>
              <div className="p-4">
                <h3 className="line-clamp-1 font-bold">{film.name}</h3>
                <p className="mt-2 text-xs text-[#817985]">{film.genres?.join(", ") || "Genre tidak tersedia"}</p>
                <p className="mt-3 text-sm font-semibold text-[#9272B8]">★ {film.rating?.average ?? "Belum ada rating"}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="koleksi" className="border-t border-[#EEE5EB] bg-[#FDF7FB] px-4 py-14 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-widest text-[#9272B8]">My Collection</p>
          <h2 className="mt-2 text-3xl font-bold text-[#514B55]">Manajemen Koleksi Film</h2>
          <p className="mt-3 text-[#817985]">
            Tambahkan, ubah, cari, dan hapus film melalui REST API yang dibuat sendiri.
          </p>
          <div className="mt-8"><FilmManager /></div>
        </div>
      </section>

    </main>
  );
}