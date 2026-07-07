-- ============================================================
-- ALPHA CLOTHING — Supabase Schema
-- Paste this whole file into: Supabase Dashboard -> SQL Editor -> New query -> Run
-- ============================================================

-- 1. PROFILES (extends auth.users, holds the admin role)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz default now()
);

-- Auto-create a profile whenever a user signs up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''))
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. CATEGORIES
create table if not exists public.categories (
  id bigint generated always as identity primary key,
  name text not null,
  slug text not null unique
);

-- 3. PRODUCTS
create table if not exists public.products (
  id bigint generated always as identity primary key,
  name text not null,
  slug text not null unique,
  description text default '',
  price numeric(10,2) not null,          -- price in INR
  compare_at_price numeric(10,2),        -- optional "strike-through" price
  category_id bigint references public.categories(id) on delete set null,
  sizes text[] not null default '{S,M,L,XL,XXL}',
  images text[] not null default '{}',   -- public URLs from Supabase Storage
  stock int not null default 0,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz default now()
);
create index if not exists idx_products_category on public.products(category_id);
create index if not exists idx_products_active on public.products(is_active);

-- 4. ORDERS
create table if not exists public.orders (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  email text not null,
  phone text not null,
  full_name text not null,
  address_line text not null,
  city text not null,
  state text not null,
  pincode text not null,
  items jsonb not null,                  -- [{product_id, name, size, qty, price}]
  subtotal numeric(10,2) not null,
  shipping numeric(10,2) not null default 0,
  total numeric(10,2) not null,
  status text not null default 'pending'
    check (status in ('pending','paid','shipped','delivered','cancelled','refunded')),
  razorpay_order_id text,
  razorpay_payment_id text,
  created_at timestamptz default now()
);
create index if not exists idx_orders_user on public.orders(user_id);
create index if not exists idx_orders_status on public.orders(status);

-- 5. HELPER: is the current user an admin?
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- 6. ROW LEVEL SECURITY
alter table public.profiles  enable row level security;
alter table public.categories enable row level security;
alter table public.products  enable row level security;
alter table public.orders    enable row level security;

-- Profiles: users read/update their own; admins read all
create policy "read own profile"   on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "update own profile" on public.profiles for update using (auth.uid() = id);

-- Categories: public read; admin write
create policy "public read categories" on public.categories for select using (true);
create policy "admin write categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());

-- Products: everyone can read active products; admins can do everything
create policy "public read products" on public.products for select using (is_active = true or public.is_admin());
create policy "admin write products" on public.products for all using (public.is_admin()) with check (public.is_admin());

-- Orders: customers see their own; admins see/update all.
-- Inserts happen from the server (service role) after payment verification, which bypasses RLS.
create policy "read own orders"    on public.orders for select using (auth.uid() = user_id or public.is_admin());
create policy "admin update orders" on public.orders for update using (public.is_admin());

-- 7. STORAGE bucket for product images
insert into storage.buckets (id, name, public) values ('products','products', true)
on conflict (id) do nothing;

create policy "public read product images" on storage.objects
  for select using (bucket_id = 'products');
create policy "admin upload product images" on storage.objects
  for insert with check (bucket_id = 'products' and public.is_admin());
create policy "admin delete product images" on storage.objects
  for delete using (bucket_id = 'products' and public.is_admin());

-- 8. SEED DATA
insert into public.categories (name, slug) values
  ('T-Shirts','t-shirts'), ('Oversized Tees','oversized-tees'),
  ('Hoodies','hoodies'), ('Streetwear','streetwear')
on conflict (slug) do nothing;

insert into public.products (name, slug, description, price, compare_at_price, category_id, images, stock, is_featured) values
  ('Alpha Signature Tee','alpha-signature-tee','Heavyweight 240 GSM cotton tee with the signature α print. Pre-shrunk, bio-washed, built for everyday rotation.',799,999,(select id from categories where slug='t-shirts'),'{https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900}',50,true),
  ('Street Alpha Oversized','street-alpha-oversized','Drop-shoulder oversized fit in 220 GSM French terry. Boxy cut, tonal α embroidery on chest.',999,1299,(select id from categories where slug='oversized-tees'),'{https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900}',40,true),
  ('Gradient Fade Tee','gradient-fade-tee','Sunset-to-charcoal gradient print inspired by the Alpha mark. 100% combed cotton.',899,1099,(select id from categories where slug='t-shirts'),'{https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900}',35,true),
  ('Alpha Core Hoodie','alpha-core-hoodie','380 GSM brushed-fleece hoodie with kangaroo pocket and embroidered α. Winter-ready.',1799,2199,(select id from categories where slug='hoodies'),'{https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900}',25,true)
on conflict (slug) do nothing;

-- ============================================================
-- AFTER RUNNING THIS FILE:
-- 1) Sign up on your website with your own email.
-- 2) Come back to SQL Editor and run (replace the email):
--    update public.profiles set role='admin'
--    where id = (select id from auth.users where email='you@example.com');
-- 3) Now yourdomain.com/admin opens the dashboard for you.
-- ============================================================
