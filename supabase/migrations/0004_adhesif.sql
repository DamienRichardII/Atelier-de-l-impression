-- Adhésif monomère mat — paliers dégressifs gérés dans le code (src/lib/cart/tiers.ts). Cette ligne ACTIVE la vente en ligne.
insert into public.atelier_products (id, name, category, price_cents, purchasable, active) values
  ('adhesif-monomere','Adhésif monomère imprimé, lamination mate','adhesif',2900,true,true)
on conflict (id) do update set price_cents = 2900, purchasable = true, active = true;
