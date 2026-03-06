import { apiFetch } from "../utils/apiClient"
import { Buku } from "../types/buku"

export async function getAllBuku(): Promise<Buku[]> {
  const res = await apiFetch("/buku")
  return res.data
}

export async function getBukuById(id: string): Promise<Buku> {
  const res = await apiFetch(`/buku/${id}`)
  return res.data
}

export async function updateBuku(id: string, buku: Partial<Buku>) {
  return apiFetch(`/buku/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      data: buku
    })
  })
}

export async function pinjamBuku(id: string, nama: string) {
  return apiFetch(`/buku/${id}/pinjam`, {
    method: "POST",
    body: JSON.stringify({
      peminjam: {
        nama
      }
    })
  })
}

export async function kembalikanBuku(id: string) {
  return apiFetch(`/buku/${id}/balik`, {
    method: "POST"
  })
}