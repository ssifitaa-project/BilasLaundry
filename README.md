# Bilas Laundry

Website resmi jasa **Bilas Laundry** — *"Bersih, Rapih, Wangi. Bilas Laundry Solusinya!"*

## Informasi Usaha
- **Nama Usaha:** Bilas Laundry
- **Bidang Usaha:** Jasa Laundry (Kiloan, Satuan, Express 6 Jam)
- **Alamat:** Jl. Pengadegan Timur Raya No. 8, RT.10/RW.2, Kel. Pengadegan, Kec. Pancoran, Kota Jakarta Selatan, 12270
- **WhatsApp:** `085882623565`

## Fitur Website
- **Home:** Profil singkat, tagline, dan navigasi cepat.
- **Layanan:** Laundry Kiloan, Laundry Satuan, dan Express 6 Jam.
- **Daftar Harga:** Tarif resmi untuk *Khusus Wilayah Pengadegan & Cikoko* dan *Luar Wilayah Pengadegan - Cikoko* (Harga Kiloan, Layanan Extra, dan Harga Satuan dengan fitur pencarian item + modal pratinjau poster asli).
- **Kalkulator Harga:** Hitung estimasi total pembayaran laundry kiloan, layanan extra, dan satuan secara real-time, lengkap dengan tombol kirim pesanan via WhatsApp.
- **Lokasi & Kontak:** Alamat lengkap, peta Google Maps, tombol buka Google Maps, salin alamat, dan tombol chat WhatsApp langsung.
- **Integrasi Supabase:** Sinkronisasi tarif live (`services_pricing`), simpan pesanan dari kalkulator dengan kode unik (`laundry_orders`), dan pelacakan status cucian (`track_laundry_order`).

## Setup Supabase
1. Buka Supabase Dashboard → **SQL Editor** → **New Query**.
2. Jalankan isi file `supabase-schema.sql` untuk membuat tabel, kebijakan RLS, fungsi pelacakan order, dan data tarif awal.

