begin;

update public.royal_canin_products as p
set packages = (
  select jsonb_agg(pkg order by (pkg->>'weight_g')::numeric)
  from (
    select elem as pkg
    from jsonb_array_elements(p.packages) as elem
    union all
    select jsonb_build_object(
      'weight_g', 4000,
      'price_twd', 1602,
      'price_per_g', 0.401
    )
  ) as added
)
where p.id = '84866aeb-be54-4168-b5f1-3d7ff56c6760'
  and p.code = 'K36'
  and not exists (
    select 1
    from jsonb_array_elements(p.packages) as elem
    where (elem->>'weight_g')::numeric = 4000
  );

commit;
