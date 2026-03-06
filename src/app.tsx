import { useState } from "react"
import ListBuku from "./pages/ListBuku"
import DetailBuku from "./pages/DetailBuku"
import UpdateBuku from "./pages/UpdateBuku"
import PinjamBuku from "./pages/PinjamBuku"

export default function App() {
  const [menu, setMenu] = useState("list")

  return (
    <div style={{ padding: 20 }}>
      <h1>Manajemen Buku</h1>

      <nav style={{ marginBottom: 20 }}>
        <button onClick={() => setMenu("list")}>Semua Buku</button>
        <button onClick={() => setMenu("detail")}>Detail Buku</button>
        <button onClick={() => setMenu("update")}>Update Buku</button>
        <button onClick={() => setMenu("pinjam")}>Pinjam Buku</button>
        <button onClick={() => setMenu("kembali")}>Kembalikan Buku</button>
      </nav>

      {menu === "list" && <ListBuku />}
      {menu === "detail" && <DetailBuku />}
      {menu === "update" && <UpdateBuku />}
      {menu === "pinjam" && <PinjamBuku />}
      {menu === "kembali" && <KembalikanBuku />}
    </div>
  )
}