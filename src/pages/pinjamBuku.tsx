import { pinjamBuku } from "../api/bukuService"

export function formPinjamBuku(id: string) {
  const container = document.getElementById("app")!

  container.innerHTML = `
    <h2>Pinjam Buku</h2>

    <input id="nama" placeholder="Nama Peminjam"/>
    <button id="pinjamBtn">Pinjam</button>
  `

  document.getElementById("pinjamBtn")!.onclick = async () => {
    const nama = (document.getElementById("nama") as HTMLInputElement).value

    await pinjamBuku(id, nama)

    alert("Buku berhasil dipinjam")
  }
}