import { getBukuById } from "../api/bukuService"

export async function tampilkanDetailBuku(id: string) {
  const buku = await getBukuById(id)

  const container = document.getElementById("app")!

  container.innerHTML = `
    <h2>${buku.judul}</h2>
    <p>${buku.deskripsi}</p>
    <p>Tahun: ${buku.tahun}</p>
    <p>Kategori: ${buku.kategori}</p>
    <p>Status: ${buku.status}</p>
  `
}