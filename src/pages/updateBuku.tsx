import { updateBuku } from "../api/bukuService"

export function formUpdateBuku(id: string) {
  const container = document.getElementById("app")!

  container.innerHTML = `
    <h2>Update Buku</h2>

    <input id="judul" placeholder="Judul"/>
    <input id="tahun" placeholder="Tahun"/>
    <input id="kategori" placeholder="Kategori"/>
    <textarea id="deskripsi" placeholder="Deskripsi"></textarea>

    <button id="updateBtn">Update</button>
  `

  document.getElementById("updateBtn")!.onclick = async () => {
    const judul = (document.getElementById("judul") as HTMLInputElement).value
    const tahun = (document.getElementById("tahun") as HTMLInputElement).value
    const kategori = (document.getElementById("kategori") as HTMLInputElement).value
    const deskripsi = (document.getElementById("deskripsi") as HTMLInputElement).value

    await updateBuku(id, {
      judul,
      tahun,
      kategori,
      deskripsi
    })

    alert("Buku berhasil diupdate")
  }
}