begin;

alter table public.royal_canin_products
  alter column min_age_months type numeric(6, 2),
  alter column max_age_months type numeric(6, 2);

insert into public.royal_canin_products (
  id,
  code,
  name,
  species,
  food_type,
  life_stage,
  min_age_months,
  max_age_months,
  age_description,
  recommended_wet_code,
  features,
  packages,
  feeding_guide,
  breed,
  created_at
)
select
  gen_random_uuid(),
  v.code,
  v.name,
  v.species,
  v.food_type,
  v.life_stage,
  v.min_age_months,
  v.max_age_months,
  v.age_description,
  v.recommended_wet_code,
  v.features,
  v.packages,
  v.feeding_guide,
  v.breed,
  now()
from jsonb_to_recordset($rcwet$
[
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "HS33W",
    "name": "HS33W 亮毛貓主食濕糧",
    "life_stage": "adult",
    "age_description": "12月齡以上、1歲以上成貓適用",
    "features": "HS33W 亮毛貓主食濕糧，適用於1歲以上成貓，富含Omega6、Omega3、EPA及DHA，維持皮膚健康與毛髮亮麗，均衡礦物質支持愛貓的泌尿系統保健，是口性高讓愛貓自在享受每一餐。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 3,
          "daily_wet_packs": "2"
        },
        {
          "weight_kg": 4,
          "daily_wet_packs": "2+1/2"
        },
        {
          "weight_kg": 5,
          "daily_wet_packs": "3"
        },
        {
          "weight_kg": 6,
          "daily_wet_packs": "3"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "daily_dry_g": "20",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 4,
            "daily_dry_g": "29",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 5,
            "daily_dry_g": "38",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 6,
            "daily_dry_g": "46",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": "HS33",
        "dry_product_name": "亮毛護膚成貓乾糧 HS33",
        "wet_packs_per_day": 1
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 132,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "A30+11W",
    "name": "FHNW 11歲老貓主食濕糧A30+11W",
    "life_stage": "senior",
    "age_description": "11歲以上老貓適用",
    "features": "專為老貓設計高適口性肉塊與肉汁。HealthyAge7 Complex 精準營養配方，從腎臟、皮膚和毛髮、活動力、食慾和體重、消化、大腦和視力、免疫系統七方面支持11歲以上的貓。",
    "feeding_guide": {
      "note": "台灣官網產品頁未刊出包數或公克表",
      "wet_only": [],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣官網產品頁未刊出包數或公克表",
            "daily_dry_g": null
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": null,
        "note": "乾濕換餵區塊列出 S30+11 與 A30+11 兩款乾糧，未刊出包數或公克。"
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 180,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "A15C",
    "name": "AIRLIFT 老貓15+歲主食罐 A15C",
    "life_stage": "senior",
    "age_description": "15歲以上老貓適用",
    "features": "老貓健康7大營養（15+升級版）。專為老貓設計高適口性綿密蓬鬆口感。每罐 91 kcal。",
    "feeding_guide": {
      "note": "台灣官網產品頁未刊出包數或公克表",
      "wet_only": [],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣官網產品頁未刊出包數或公克表",
            "daily_dry_g": null
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": null
      }
    },
    "packages": [
      {
        "package_type": "can",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 180,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "A30+15W",
    "name": "FHNW 15歲老貓主食濕糧A30+15W",
    "life_stage": "senior",
    "age_description": "15歲以上超老貓適用",
    "features": "專為老貓設計高適口性肉塊與肉汁。HealthyAge7 Complex（15+升級版）從腎臟、皮膚和毛髮、活動力、食慾和體重、消化、大腦和視力、免疫系統七方面支持15歲以上的貓。",
    "feeding_guide": {
      "note": "台灣官網產品頁未刊出包數或公克表",
      "wet_only": [],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣官網產品頁未刊出包數或公克表",
            "daily_dry_g": null
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": null
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "L40C",
    "name": "AIRLIFT 體重控制成貓主食罐 L40C",
    "life_stage": "adult",
    "age_description": "體重控制成貓適用。產品頁未印起始月齡，與同系列成貓一樣從12個月起算。",
    "features": "超過90%以上貓飼主在連續餵食本配方8週內，達到了更健康的體重。高含水量及高適口性，低熱量密度設計，綿密蓬鬆舒芙蕾質地。每罐 63 kcal。",
    "feeding_guide": {
      "note": "台灣官網產品頁未刊出包數或公克表",
      "wet_only": [],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣官網產品頁未刊出包數或公克表",
            "daily_dry_g": null
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": null
      }
    },
    "packages": [
      {
        "package_type": "can",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 132,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "A11C",
    "name": "AIRLIFT 老貓11+歲主食罐 A11C",
    "life_stage": "senior",
    "age_description": "11歲以上老貓適用",
    "features": "專為老貓設計高適口性綿密蓬鬆口感。HealthyAge7 Complex 精準營養配方，從七方面支持11歲以上的貓保持最佳健康狀況和活動力。每罐 81 kcal。",
    "feeding_guide": {
      "note": "台灣官網產品頁未刊出包數或公克表",
      "wet_only": [],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣官網產品頁未刊出包數或公克表",
            "daily_dry_g": null
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": null
      }
    },
    "packages": [
      {
        "package_type": "can",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "S33C",
    "name": "AIRLIFT 腸胃保健成貓主食罐 S33C",
    "life_stage": "adult",
    "age_description": "腸胃保健成貓適用。產品頁未印起始月齡，與同系列成貓一樣從12個月起算。",
    "features": "連續餵食本配方10天內達到更健康糞便品質。高含水量及高適口性，綿密蓬鬆舒芙蕾質地。每罐 73 kcal。",
    "feeding_guide": {
      "note": "台灣官網產品頁未刊出包數或公克表",
      "wet_only": [],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣官網產品頁未刊出包數或公克表",
            "daily_dry_g": null
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": null
      }
    },
    "packages": [
      {
        "package_type": "can",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "AP40C",
    "name": "AIRLIFT 貪嘴成貓主食罐 AP40C",
    "life_stage": "adult",
    "age_description": "貪嘴成貓適用。產品頁未印起始月齡，與同系列成貓一樣從12個月起算。",
    "features": "超過90%以上貓飼主在連續餵食本配方4週內，改善討食情況。高含水量及高適口性，高視覺飽足感，柔軟好咀嚼。每罐 62 kcal。",
    "feeding_guide": {
      "note": "台灣官網產品頁未刊出包數或公克表",
      "wet_only": [],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣官網產品頁未刊出包數或公克表",
            "daily_dry_g": null
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": null
      }
    },
    "packages": [
      {
        "package_type": "can",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "L40W",
    "name": "L40W 體重控制貓主食濕糧",
    "life_stage": "adult",
    "age_description": "1歲以上控制體重需求成貓適用",
    "features": "體重控制貓主食濕糧，專為1歲以上控制體重需求成貓設計，添加左旋肉鹼，幫助脂肪代謝，精準維生素、礦物質比例，適當的蛋白質含量以幫助維持肌肉量，滿足貓的食慾，保持健康的體重。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 3,
          "daily_wet_packs": "2+1/2"
        },
        {
          "weight_kg": 4,
          "daily_wet_packs": "3+1/2"
        },
        {
          "weight_kg": 5,
          "daily_wet_packs": "3+1/2"
        },
        {
          "weight_kg": 6,
          "daily_wet_packs": "4"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "daily_dry_g": "32",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 4,
            "daily_dry_g": "43",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 5,
            "daily_dry_g": "54",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 6,
            "daily_dry_g": "64",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": 1,
        "note": "乾濕換餵欄有乾糧克數，頁面未標乾糧型號"
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "IH34W",
    "name": "IH34W 有效化毛貓主食濕糧",
    "life_stage": "adult",
    "age_description": "成貓適用。產品頁未印「1歲」，與同系列成貓一樣從12個月起算。",
    "features": "有效化毛貓主食濕糧，專為成貓設計，含洋車前子與多種膳食纖維組合，有助維持消化道健康，幫助自然排出毛髮，減少毛球堆積。美味肉塊與肉汁，適口性高，精準均衡營養配方，維持愛貓理想體態。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 3,
          "daily_wet_packs": "2+1/2"
        },
        {
          "weight_kg": 4,
          "daily_wet_packs": "3"
        },
        {
          "weight_kg": 5,
          "daily_wet_packs": "3+1/2"
        },
        {
          "weight_kg": 6,
          "daily_wet_packs": "4"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "daily_dry_g": "26",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 4,
            "daily_dry_g": "36",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 5,
            "daily_dry_g": "46",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 6,
            "daily_dry_g": "55",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": "IH34",
        "dry_product_name": "加強化毛成貓乾糧 IH34",
        "wet_packs_per_day": 1
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "S33W",
    "name": "S33W 腸胃保健貓主食濕糧",
    "life_stage": "adult",
    "age_description": "12月齡以上成貓適用",
    "features": "S33W 腸胃保健貓主食濕糧，專為胃腸敏感的成貓設計，多種維生素與膳食纖維配方，維持軟硬適中的理想糞便品質、腸道菌叢平衡與泌尿系統保健。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 3,
          "daily_wet_packs": "2"
        },
        {
          "weight_kg": 4,
          "daily_wet_packs": "2+1/2"
        },
        {
          "weight_kg": 5,
          "daily_wet_packs": "3"
        },
        {
          "weight_kg": 6,
          "daily_wet_packs": "3+1/2"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "daily_dry_g": "24",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 4,
            "daily_dry_g": "33",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 5,
            "daily_dry_g": "43",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 6,
            "daily_dry_g": "51",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": "S33",
        "dry_product_name": "腸胃敏感成貓乾糧 S33",
        "wet_packs_per_day": 1
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 84,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "F+7W",
    "name": "F+7W 理想體態貓7+歲主食濕糧",
    "life_stage": "senior",
    "age_description": "7歲以上熟齡貓適用",
    "features": "專為7歲以上熟齡貓設計，維持愛貓理想體態與泌尿道健康，專屬抗氧化配方，維持熟齡貓活力，精準磷含量，維持愛貓腎臟健康。美味濃郁肉汁，搭配室內熟齡貓專用乾糧 IN+7。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 3,
          "daily_wet_packs": "2+1/4"
        },
        {
          "weight_kg": 4,
          "daily_wet_packs": "3"
        },
        {
          "weight_kg": 5,
          "daily_wet_packs": "3+1/4"
        },
        {
          "weight_kg": 6,
          "daily_wet_packs": "3+3/4"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "daily_dry_g": "26",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 4,
            "daily_dry_g": "36",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 5,
            "daily_dry_g": "45",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 6,
            "daily_dry_g": "54",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": "IN+7",
        "dry_product_name": "室內熟齡貓專用乾糧 IN+7",
        "wet_packs_per_day": 1
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "UC33W",
    "name": "UC33W 泌尿道保健貓主食濕糧",
    "life_stage": "adult",
    "age_description": "成貓適用。產品頁未印「1歲」，與同系列成貓一樣從12個月起算。",
    "features": "泌尿道保健貓主食濕糧，專為成貓設計，濕食幫助愛貓提高水分攝取，維持愛貓尿液健康pH值，保持泌尿系統健康。均衡精準的營養配方，維持理想體態。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 3,
          "daily_wet_packs": "2+1/2"
        },
        {
          "weight_kg": 4,
          "daily_wet_packs": "3"
        },
        {
          "weight_kg": 5,
          "daily_wet_packs": "3+1/2"
        },
        {
          "weight_kg": 6,
          "daily_wet_packs": "4"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "daily_dry_g": "26",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 4,
            "daily_dry_g": "37",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 5,
            "daily_dry_g": "46",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 6,
            "daily_dry_g": "55",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": "UC33",
        "dry_product_name": "泌尿道保健成貓乾糧 UC33",
        "wet_packs_per_day": 1
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 84,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "IN+7W",
    "name": "IN+7W 室內熟齡貓主食濕糧",
    "life_stage": "senior",
    "age_description": "7歲以上室內熟齡貓與絕育熟齡貓適用",
    "features": "IN+7W 室內熟齡貓主食濕糧，專為7歲以上室內及絕育貓設計，不規則塊狀飼料提升適口性，有效支持泌尿、消化及腎臟健康，幫助毛孩保持活力與健康生活。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 4,
          "daily_wet_packs": "2+1/2"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 4,
            "daily_dry_g": "25",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": "IN+7",
        "dry_product_name": "室內熟齡貓專用乾糧 IN+7",
        "wet_packs_per_day": 1,
        "note": "官方表只列4公斤。"
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "IN27W",
    "name": "IN27W 室內貓主食濕糧",
    "life_stage": "adult",
    "age_description": "活動量低的室內成貓與絕育貓適用。產品頁未印「1歲」，與同系列成貓一樣從12個月起算。",
    "features": "室內貓主食濕糧，為活動量低的室內成貓與絕育貓量身打造營養配方，協助維持泌尿道與消化系統健康，採用不規則塊狀提升適口性。搭配同系列室內成貓專用乾糧 IN27。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 4,
          "daily_wet_packs": "2+1/2"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 4,
            "daily_dry_g": "26",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": "IN27",
        "dry_product_name": "室內成貓專用乾糧 IN27",
        "wet_packs_per_day": 1,
        "note": "官方表只列4公斤。"
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "STW",
    "name": "STW 感官饗宴™ 豐富鮮味主食濕糧",
    "life_stage": "adult",
    "age_description": "成貓適用。產品頁未印「1歲」，與同系列成貓一樣從12個月起算。",
    "features": "STW 感官饗宴豐富鮮味貓主食濕糧，專為成貓設計，獨特鮮味配方刺激貓咪味覺，結合高品質蛋白質與均衡營養，維持泌尿系統健康。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 4,
          "daily_wet_packs": "2+1/2"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 4,
            "daily_dry_g": "34",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": 1,
        "note": "乾濕換餵欄有乾糧克數，頁面未標乾糧型號"
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "SSW",
    "name": "SSW 感官饗宴™ 濃郁香氣主食濕糧",
    "life_stage": "adult",
    "age_description": "成貓適用。產品頁未印「1歲」，與同系列成貓一樣從12個月起算。",
    "features": "SSW 感官饗宴濃郁香氣貓主食濕糧，專為成貓設計，獨特香氣刺激嗅覺，提升愛貓食慾，提供完整均衡營養，照顧愛貓泌尿系統健康。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 4,
          "daily_wet_packs": "2+1/2"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 4,
            "daily_dry_g": "35",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": 1,
        "note": "乾濕換餵欄有乾糧克數，頁面未標乾糧型號"
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 4,
    "max_age_months": 12,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "K36W",
    "name": "K36W 幼貓主食濕糧",
    "life_stage": "kitten_puppy",
    "age_description": "餵食表列4至12個月幼貓",
    "features": "皇家幼貓濕糧，專為幼貓乳牙設計的柔軟質地，易於貓咪咀嚼消化。添加維生素E與維生素C，支持幼貓免疫系統發展，同時包含DHA支持大腦發育並保護貓咪視力。",
    "feeding_guide": {
      "wet_only": [
        {
          "age_months": 4,
          "expected_adult_weight_kg": 3,
          "daily_wet_packs": "2+1/2"
        },
        {
          "age_months": 4,
          "expected_adult_weight_kg": 4,
          "daily_wet_packs": "3"
        },
        {
          "age_months": 4,
          "expected_adult_weight_kg": 5,
          "daily_wet_packs": "3+1/2"
        },
        {
          "age_months": 6,
          "expected_adult_weight_kg": 3,
          "daily_wet_packs": "2+1/2"
        },
        {
          "age_months": 6,
          "expected_adult_weight_kg": 4,
          "daily_wet_packs": "3"
        },
        {
          "age_months": 6,
          "expected_adult_weight_kg": 5,
          "daily_wet_packs": "3+1/2"
        },
        {
          "age_months": 8,
          "expected_adult_weight_kg": 3,
          "daily_wet_packs": "2+1/2"
        },
        {
          "age_months": 8,
          "expected_adult_weight_kg": 4,
          "daily_wet_packs": "3"
        },
        {
          "age_months": 8,
          "expected_adult_weight_kg": 5,
          "daily_wet_packs": "3+1/2"
        },
        {
          "age_months": 10,
          "expected_adult_weight_kg": 3,
          "daily_wet_packs": "2"
        },
        {
          "age_months": 10,
          "expected_adult_weight_kg": 4,
          "daily_wet_packs": "2+1/2"
        },
        {
          "age_months": 10,
          "expected_adult_weight_kg": 5,
          "daily_wet_packs": "3"
        },
        {
          "age_months": 12,
          "expected_adult_weight_kg": 3,
          "daily_wet_packs": "2"
        },
        {
          "age_months": 12,
          "expected_adult_weight_kg": 4,
          "daily_wet_packs": "2+1/2"
        },
        {
          "age_months": 12,
          "expected_adult_weight_kg": 5,
          "daily_wet_packs": "3"
        }
      ],
      "mixed_feeding": {
        "note": "乾濕換餵為每日1包濕糧加下列乾糧。乾糧克數以皇家幼貓專用乾糧 K36 計算。",
        "schedule": [
          {
            "age_months": 4,
            "expected_adult_weight_kg": 3,
            "daily_dry_g": "35",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 4,
            "expected_adult_weight_kg": 4,
            "daily_dry_g": "45",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 4,
            "expected_adult_weight_kg": 5,
            "daily_dry_g": "57",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 6,
            "expected_adult_weight_kg": 3,
            "daily_dry_g": "35",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 6,
            "expected_adult_weight_kg": 4,
            "daily_dry_g": "46",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 6,
            "expected_adult_weight_kg": 5,
            "daily_dry_g": "58",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 8,
            "expected_adult_weight_kg": 3,
            "daily_dry_g": "30",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 8,
            "expected_adult_weight_kg": 4,
            "daily_dry_g": "40",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 8,
            "expected_adult_weight_kg": 5,
            "daily_dry_g": "51",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 10,
            "expected_adult_weight_kg": 3,
            "daily_dry_g": "24",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 10,
            "expected_adult_weight_kg": 4,
            "daily_dry_g": "34",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 10,
            "expected_adult_weight_kg": 5,
            "daily_dry_g": "43",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 12,
            "expected_adult_weight_kg": 3,
            "daily_dry_g": "20",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 12,
            "expected_adult_weight_kg": 4,
            "daily_dry_g": "30",
            "wet_packs_per_day": 1
          },
          {
            "age_months": 12,
            "expected_adult_weight_kg": 5,
            "daily_dry_g": "38",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": "K36",
        "dry_product_name": "皇家幼貓專用乾糧 K36",
        "wet_packs_per_day": 1
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 69,
        "price_per_g": 0.812
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "SFW",
    "name": "SFW 感官饗宴™ 多元口感主食濕糧",
    "life_stage": "adult",
    "age_description": "成貓適用。產品頁未印「1歲」，與同系列成貓一樣從12個月起算。",
    "features": "SFW 感官饗宴多元口感貓主食濕糧，專為成貓設計，多元質地與口感滿足愛貓挑剔味蕾，激發貓咪食慾。結合高品質蛋白質與均衡營養，支持泌尿系統健康。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 4,
          "daily_wet_packs": "2+1/2"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 4,
            "daily_dry_g": "35",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": null,
        "dry_product_name": "室內貓乾糧",
        "wet_packs_per_day": 1,
        "note": "頁面寫推薦搭配室內貓乾糧，未標型號。官方表只列4公斤。"
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 1,
    "max_age_months": 4,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "BC34W",
    "name": "BC34W 離乳貓與母貓主食濕糧",
    "life_stage": "kitten_puppy",
    "age_description": "餵食表為5至16週離乳幼貓。產品亦適用懷孕與哺乳期母貓，母貓不受4個月上限限制。母貓餵食量未刊在濕糧表。",
    "features": "離乳貓、母貓專用皇家濕糧，超滑慕斯質地幫助幼貓從液體轉換至固體食物。添加維生素E、維生素C及DHA，支持免疫系統及大腦發育，滿足離乳貓、母貓孕期與哺乳期的高能量需求。",
    "feeding_guide": {
      "note": "1罐為195公克。表內數字是每日罐數。",
      "wet_only": [
        {
          "age_weeks": "5-6",
          "expected_adult_weight_kg": 3,
          "daily_cans": "2/4"
        },
        {
          "age_weeks": "5-6",
          "expected_adult_weight_kg": 5,
          "daily_cans": "3/4"
        },
        {
          "age_weeks": "6-7",
          "expected_adult_weight_kg": 3,
          "daily_cans": "3/4"
        },
        {
          "age_weeks": "6-7",
          "expected_adult_weight_kg": 5,
          "daily_cans": "1"
        },
        {
          "age_weeks": "7-8",
          "expected_adult_weight_kg": 3,
          "daily_cans": "3/4"
        },
        {
          "age_weeks": "7-8",
          "expected_adult_weight_kg": 5,
          "daily_cans": "1"
        },
        {
          "age_weeks": "8-12",
          "expected_adult_weight_kg": 3,
          "daily_cans": "3/4"
        },
        {
          "age_weeks": "8-12",
          "expected_adult_weight_kg": 5,
          "daily_cans": "1"
        },
        {
          "age_weeks": "12-16",
          "expected_adult_weight_kg": 3,
          "daily_cans": "1"
        },
        {
          "age_weeks": "12-16",
          "expected_adult_weight_kg": 5,
          "daily_cans": "1+1/4"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此濕糧頁未提供乾濕換餵數據",
            "daily_dry_g": null
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": 0
      }
    },
    "packages": [
      {
        "package_type": "can",
        "weight_g": 195,
        "price_twd": 71,
        "price_per_g": 0.364
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "S37W",
    "name": "S37W 絕育貓主食濕糧",
    "life_stage": "adult",
    "age_description": "1歲以上絕育成貓適用",
    "features": "S37W 絕育貓主食濕糧，專為1歲以上絕育成貓設計，含左旋肉鹼，有助維持理想體重，均衡礦物質配方支持泌尿系統健康。結合高品質蛋白質與適量脂肪，滿足絕育後貓咪的營養需求。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 3,
          "daily_wet_packs": "2+1/2"
        },
        {
          "weight_kg": 4,
          "daily_wet_packs": "3"
        },
        {
          "weight_kg": 5,
          "daily_wet_packs": "3+1/2"
        },
        {
          "weight_kg": 6,
          "daily_wet_packs": "4"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "daily_dry_g": "28",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 4,
            "daily_dry_g": "39",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 5,
            "daily_dry_g": "48",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 6,
            "daily_dry_g": "58",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": null,
        "dry_product_name": null,
        "wet_packs_per_day": 1,
        "note": "乾濕換餵欄有乾糧克數，頁面未標乾糧型號"
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  },
  {
    "species": "cat",
    "food_type": "wet",
    "min_age_months": 12,
    "max_age_months": null,
    "recommended_wet_code": null,
    "breed": "不限",
    "code": "F32W",
    "name": "F32W 理想體態貓主食濕糧",
    "life_stage": "adult",
    "age_description": "12月齡以上成貓適用",
    "features": "F32W 理想體態貓主食濕糧，專為12月齡以上成貓設計，提供合宜熱量與均衡礦物質，適口性佳，幫助愛貓維持理想體重，支持泌尿系統健康。",
    "feeding_guide": {
      "wet_only": [
        {
          "weight_kg": 3,
          "daily_wet_packs": "2+1/4"
        },
        {
          "weight_kg": 4,
          "daily_wet_packs": "2+3/4"
        },
        {
          "weight_kg": 5,
          "daily_wet_packs": "3"
        },
        {
          "weight_kg": 6,
          "daily_wet_packs": "3+1/2"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "daily_dry_g": "24",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 4,
            "daily_dry_g": "35",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 5,
            "daily_dry_g": "44",
            "wet_packs_per_day": 1
          },
          {
            "weight_kg": 6,
            "daily_dry_g": "53",
            "wet_packs_per_day": 1
          }
        ],
        "dry_product_code": "F32",
        "dry_product_name": "理想體態成貓專用乾糧 F32",
        "wet_packs_per_day": 1
      }
    },
    "packages": [
      {
        "package_type": "bag",
        "weight_g": 85,
        "price_twd": 53,
        "price_per_g": 0.624
      }
    ]
  }
]
$rcwet$::jsonb) as v(
  code text,
  name text,
  species text,
  food_type text,
  life_stage text,
  min_age_months numeric,
  max_age_months numeric,
  age_description text,
  recommended_wet_code text,
  features text,
  packages jsonb,
  feeding_guide jsonb,
  breed text
)
where not exists (
  select 1
  from public.royal_canin_products as existing
  where existing.code = v.code
);

commit;
