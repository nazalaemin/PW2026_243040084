# CineList – Next.js 16

Project tugas terstruktur: katalog acara/film dan manajemen koleksi.

## Menjalankan project
1. Pastikan Node.js versi 20.9 atau lebih baru sudah terpasang.
2. Buka folder `CineList` di VS Code.
3. Buka Terminal > New Terminal.
4. Jalankan:
   ```bash
   npm install
   npm run dev
   ```
5. Buka http://localhost:3000

## Endpoint API
- GET `/api/films`
- POST `/api/films`
- GET `/api/films/:id`
- PATCH `/api/films/:id`
- DELETE `/api/films/:id`

Data CRUD disimpan sementara di memori server, bukan database permanen. Restart server akan mengembalikan data awal.

## API publik
Halaman utama mengambil data dari TVMaze: https://api.tvmaze.com/shows?page=1

## Catatan
Untuk pengujian Postman, biarkan server `npm run dev` tetap berjalan.
