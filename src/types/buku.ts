export interface Peminjam {
  nama: string
}

export interface Buku {
  id: string
  judul: string
  deskripsi: string
  tahun: string
  kategori: string
  status: "available" | "borrowed"
  peminjam: Peminjam | null
  imageUrl: string
  createdAt: string
  updatedAt: string
}