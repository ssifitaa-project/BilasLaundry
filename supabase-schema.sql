-- ============================================================================
-- Bilas Laundry — Supabase Database Schema, RLS Policies, RPC & Seed Data
-- Jalankan script ini di Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Tabel Daftar Harga Layanan (services_pricing)
create table if not exists public.services_pricing (
  id text primary key,
  zone text not null check (zone in ('local', 'outside')),
  category text not null check (category in ('kiloan', 'extra', 'satuan')),
  name text not null,
  meta text default '',
  price integer not null default 0 check (price >= 0),
  highlight boolean not null default false,
  is_free boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.services_pricing enable row level security;

drop policy if exists "Public can read active pricing" on public.services_pricing;
create policy "Public can read active pricing"
  on public.services_pricing
  for select
  to anon, authenticated
  using (is_active = true);

-- 2. Tabel Pesanan Laundry (laundry_orders)
create table if not exists public.laundry_orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  customer_name text not null,
  customer_whatsapp text default '',
  zone text not null check (zone in ('local', 'outside')),
  kiloan_service text default '',
  weight_kg numeric(6, 2) not null default 0 check (weight_kg >= 0),
  subtotal_kiloan integer not null default 0 check (subtotal_kiloan >= 0),
  satuan_items jsonb not null default '[]'::jsonb,
  subtotal_satuan integer not null default 0 check (subtotal_satuan >= 0),
  total_price integer not null default 0 check (total_price >= 0),
  notes text default '',
  status text not null default 'Menunggu Konfirmasi'
    check (status in (
      'Menunggu Konfirmasi',
      'Sedang Diproses',
      'Sedang Disetrika',
      'Siap Diambil / Diantar',
      'Selesai'
    )),
  created_at timestamptz not null default now()
);

create index if not exists idx_laundry_orders_code on public.laundry_orders (order_code);

alter table public.laundry_orders enable row level security;

-- Hanya izinkan pelanggan membuat pesanan (INSERT); data pribadi pelanggan tidak dibuka untuk SELECT publik
drop policy if exists "Public can insert laundry orders" on public.laundry_orders;
create policy "Public can insert laundry orders"
  on public.laundry_orders
  for insert
  to anon, authenticated
  with check (
    char_length(trim(customer_name)) >= 1
    and total_price >= 0
  );

-- 3. Fungsi RPC aman untuk melacak status pesanan berdasarkan kode pesanan
create or replace function public.track_laundry_order(p_order_code text)
returns table (
  order_code text,
  customer_name text,
  zone text,
  kiloan_service text,
  weight_kg numeric,
  satuan_items jsonb,
  total_price integer,
  status text,
  created_at timestamptz
)
language sql
security definer
set search_path = public
as $$
  select
    o.order_code,
    o.customer_name,
    o.zone,
    o.kiloan_service,
    o.weight_kg,
    o.satuan_items,
    o.total_price,
    o.status,
    o.created_at
  from public.laundry_orders o
  where upper(trim(o.order_code)) = upper(trim(p_order_code))
  limit 1;
$$;

grant execute on function public.track_laundry_order(text) to anon, authenticated;

-- 4. Seed Data Resmi Bilas Laundry (Pengadegan & Cikoko + Luar Wilayah)
insert into public.services_pricing (id, zone, category, name, meta, price, highlight, is_free, sort_order)
values
  -- ZONA LOCAL: Pengadegan & Cikoko
  ('loc-k-cks', 'local', 'kiloan', 'Cuci + Kering + Setrika', 'Estimasi 3 Hari', 6000, false, false, 1),
  ('loc-k-ck', 'local', 'kiloan', 'Cuci + Kering', 'Reguler', 4000, false, false, 2),
  ('loc-k-s', 'local', 'kiloan', 'Setrika', 'Reguler', 4000, false, false, 3),

  ('loc-e-1d', 'local', 'extra', '1 Hari Selesai', 'Layanan Extra', 10000, false, false, 1),
  ('loc-e-6h', 'local', 'extra', 'Express 6 Jam', 'Kilat Hari Ini', 15000, true, false, 2),

  ('loc-s-bc-s', 'local', 'satuan', 'Badcover Kecil', '', 10000, false, false, 1),
  ('loc-s-bc-m', 'local', 'satuan', 'Badcover Sedang', '', 15000, false, false, 2),
  ('loc-s-bc-l', 'local', 'satuan', 'Badcover Besar', '', 20000, false, false, 3),
  ('loc-s-batik', 'local', 'satuan', 'Baju Batik', '', 10000, false, false, 4),
  ('loc-s-cpendek', 'local', 'satuan', 'Celana Pendek', '', 10000, false, false, 5),
  ('loc-s-cpanjang', 'local', 'satuan', 'Celana Panjang', '', 15000, false, false, 6),
  ('loc-s-kpendek', 'local', 'satuan', 'Kemeja Pendek', '', 10000, false, false, 7),
  ('loc-s-kpanjang', 'local', 'satuan', 'Kemeja Panjang', '', 15000, false, false, 8),
  ('loc-s-kaos', 'local', 'satuan', 'Kaos / T-Shirt', '', 10000, false, false, 9),
  ('loc-s-gpendek', 'local', 'satuan', 'Gaun Pendek', '', 15000, false, false, 10),
  ('loc-s-gpanjang', 'local', 'satuan', 'Gaun Panjang', '', 20000, false, false, 11),
  ('loc-s-hkecil', 'local', 'satuan', 'Handuk Kecil', '', 10000, false, false, 12),
  ('loc-s-hbesar', 'local', 'satuan', 'Handuk Besar', '', 15000, false, false, 13),
  ('loc-s-sprei', 'local', 'satuan', 'Sprei / Selimut', '', 15000, false, false, 14),
  ('loc-s-jas', 'local', 'satuan', 'Jas', '', 25000, false, false, 15),
  ('loc-s-jaket', 'local', 'satuan', 'Jaket Biasa', '', 15000, false, false, 16),
  ('loc-s-jkulit', 'local', 'satuan', 'Jaket Kulit', '', 25000, false, false, 17),
  ('loc-s-blezer', 'local', 'satuan', 'Blezer', '', 20000, false, false, 18),
  ('loc-s-kebaya-p', 'local', 'satuan', 'Kebaya Pendek', '', 10000, false, false, 19),
  ('loc-s-kebaya-l', 'local', 'satuan', 'Kebaya Panjang', '', 15000, false, false, 20),
  ('loc-s-mukena', 'local', 'satuan', 'Mukena 1 Set', '', 0, false, true, 21),

  -- ZONA OUTSIDE: Luar Wilayah Pengadegan - Cikoko
  ('out-r-cks', 'outside', 'kiloan', 'Cuci + Kering + Setrika', '3 Hari Reguler', 7000, false, false, 1),
  ('out-r-ck', 'outside', 'kiloan', 'Cuci Kering', '3 Hari Reguler', 6000, false, false, 2),
  ('out-r-s', 'outside', 'kiloan', 'Setrika', '3 Hari Reguler', 6000, false, false, 3),

  ('out-e-cks', 'outside', 'extra', '1 Hari Express — Cuci + Kering + Setrika', 'Selesai 1 Hari', 13000, false, false, 1),
  ('out-e-ck', 'outside', 'extra', '1 Hari Express — Cuci Kering', 'Selesai 1 Hari', 10000, false, false, 2),
  ('out-e-s', 'outside', 'extra', '1 Hari Express — Setrika', 'Selesai 1 Hari', 10000, false, false, 3),
  ('out-k-cks', 'outside', 'extra', '6 Jam Kilat — Cuci + Kering + Setrika', 'Kilat 6 Jam', 15000, true, false, 4),
  ('out-k-ck', 'outside', 'extra', '6 Jam Kilat — Cuci Kering', 'Kilat 6 Jam', 13000, true, false, 5),
  ('out-k-s', 'outside', 'extra', '6 Jam Kilat — Setrika', 'Kilat 6 Jam', 13000, true, false, 6),

  ('out-s-bc-s', 'outside', 'satuan', 'Badcover Kecil', '', 20000, false, false, 1),
  ('out-s-bc-m', 'outside', 'satuan', 'Badcover Sedang', '', 25000, false, false, 2),
  ('out-s-bc-l', 'outside', 'satuan', 'Badcover Besar', '', 35000, false, false, 3),
  ('out-s-batik', 'outside', 'satuan', 'Baju Batik', '', 15000, false, false, 4),
  ('out-s-cpanjang', 'outside', 'satuan', 'Celana Panjang', '', 20000, false, false, 5),
  ('out-s-cpendek', 'outside', 'satuan', 'Celana Pendek', '', 15000, false, false, 6),
  ('out-s-kpanjang', 'outside', 'satuan', 'Kemeja Panjang', '', 20000, false, false, 7),
  ('out-s-kpendek', 'outside', 'satuan', 'Kemeja Pendek', '', 15000, false, false, 8),
  ('out-s-kaos', 'outside', 'satuan', 'Kaos / T-Shirt', '', 15000, false, false, 9),
  ('out-s-gpendek', 'outside', 'satuan', 'Gaun Pendek', '', 20000, false, false, 10),
  ('out-s-gpanjang', 'outside', 'satuan', 'Gaun Panjang', '', 25000, false, false, 11),
  ('out-s-hkecil', 'outside', 'satuan', 'Handuk Kecil', '', 15000, false, false, 12),
  ('out-s-hbesar', 'outside', 'satuan', 'Handuk Besar', '', 20000, false, false, 13),
  ('out-s-sprai', 'outside', 'satuan', 'Sprai 1 Set', '', 20000, false, false, 14),
  ('out-s-selimut', 'outside', 'satuan', 'Selimut', '', 20000, false, false, 15),
  ('out-s-jas', 'outside', 'satuan', 'Jas', '', 20000, false, false, 16),
  ('out-s-jaket', 'outside', 'satuan', 'Jaket Biasa', '', 20000, false, false, 17)
on conflict (id) do update set
  zone = excluded.zone,
  category = excluded.category,
  name = excluded.name,
  meta = excluded.meta,
  price = excluded.price,
  highlight = excluded.highlight,
  is_free = excluded.is_free,
  sort_order = excluded.sort_order,
  updated_at = now();
