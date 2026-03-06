import { useEffect, useState } from "react"
import { getAllBuku } from "../api/bukuService"
import { Buku } from "../types/buku"

export default function ListBuku() {
  const [buku, setBuku] = useState<Buku[]>([])

  useEffect(() => {
    getAllBuku().then(setBuku)
  }, [])

  return (
    <div>
      <h2>Daftar Buku</h2>
      {buku.map((b) => (
        <div key={b.id} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
          <h3>{b.judul}</h3>
          <p>{b.deskripsi}</p>
          <p>Status: {b.status}</p>
        </div>
      ))}
    </div>
  )
}