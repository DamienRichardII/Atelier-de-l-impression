-- Planche d'impression DTF 30 cm x 1 m — 15 € — commandable en ligne (ADDITIF, préfixe atelier_)
insert into public.atelier_products (id, name, category, price_cents, purchasable, active) values
  ('planche-dtf','Planche d''impression DTF','dtf',1500,true,true)
on conflict (id) do update set price_cents = 1500, purchasable = true, active = true;
