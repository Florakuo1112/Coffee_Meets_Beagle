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
from jsonb_to_recordset($rccat$
[
  {
    "code": "O30",
    "name": "O30 潔牙保健成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上成貓適用",
    "recommended_wet_code": null,
    "features": "O30 潔牙保健成貓專用乾糧，獨特顆粒形狀與質地，達到類似刷牙效果，幫助管理進食期間牙菌斑和牙垢堆積。富含活性護齒成分，維持愛貓口腔衛生。另有礦物質成分，支持泌尿系統保健，適合所有體型成貓的日常保健。",
    "packages": [
      {
        "weight_g": 1500,
        "price_twd": 792,
        "price_per_g": 0.528
      },
      {
        "weight_g": 3500,
        "price_twd": 1530,
        "price_per_g": 0.437
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "46"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "56"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "66"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "75"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "36"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "45"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "52"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "60"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "3-6"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    },
    "breed": "不限"
  },
  {
    "code": "IH34",
    "name": "IH34 有效化毛成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上成貓適用",
    "recommended_wet_code": "IH34W",
    "features": "IH34 有效化毛成貓專用乾糧，專為有毛球問題的成貓設計，精準均衡的營養配方，隨糞便排出貓咪每天吞下的毛髮，避免累積在腸胃道或由吐毛排出，天然膳食纖維支持腸道自然蠕動。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 1062,
        "price_per_g": 0.531
      },
      {
        "weight_g": 4000,
        "price_twd": 1710,
        "price_per_g": 0.428
      },
      {
        "weight_g": 10000,
        "price_twd": 3555,
        "price_per_g": 0.356
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "45"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "55"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "65"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "74"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "36"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "44"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "52"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "59"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "理想",
            "daily_dry_g": "26"
          },
          {
            "weight_kg": 4,
            "body_condition": "理想",
            "daily_dry_g": "36"
          },
          {
            "weight_kg": 5,
            "body_condition": "理想",
            "daily_dry_g": "46"
          },
          {
            "weight_kg": 6,
            "body_condition": "理想",
            "daily_dry_g": "55"
          },
          {
            "weight_kg": 3,
            "body_condition": "過重",
            "daily_dry_g": "17"
          },
          {
            "weight_kg": 4,
            "body_condition": "過重",
            "daily_dry_g": "25"
          },
          {
            "weight_kg": 5,
            "body_condition": "過重",
            "daily_dry_g": "33"
          },
          {
            "weight_kg": 6,
            "body_condition": "過重",
            "daily_dry_g": "40"
          }
        ],
        "wet_product_name": "法國皇家主食濕糧 (IH34W 85g)",
        "wet_packs_per_day": 1
      }
    },
    "breed": "不限"
  },
  {
    "code": "UC33",
    "name": "UC33 泌尿道保健成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "成貓適用。產品頁未印「1歲」，與同系列成貓一樣從12個月起算。濕糧頁標明搭配泌尿道保健成貓乾糧 UC33。",
    "recommended_wet_code": "UC33W",
    "features": "泌尿道保健貓乾糧，經皇家研發中心數據證實，連續餵食10天，有助於成貓維持泌尿道健康，搭配均衡營養與精準礦物質控制，有助維持理想礦物質比例，建議搭配濕食提升水分攝取。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 1035,
        "price_per_g": 0.518
      },
      {
        "weight_g": 4000,
        "price_twd": 1620,
        "price_per_g": 0.405
      },
      {
        "weight_g": 10000,
        "price_twd": 3555,
        "price_per_g": 0.356
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "45"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "55"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "65"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "74"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "36"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "44"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "52"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "59"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "理想",
            "daily_dry_g": "26"
          },
          {
            "weight_kg": 4,
            "body_condition": "理想",
            "daily_dry_g": "37"
          },
          {
            "weight_kg": 5,
            "body_condition": "理想",
            "daily_dry_g": "46"
          },
          {
            "weight_kg": 6,
            "body_condition": "理想",
            "daily_dry_g": "55"
          },
          {
            "weight_kg": 3,
            "body_condition": "過重",
            "daily_dry_g": "17"
          },
          {
            "weight_kg": 4,
            "body_condition": "過重",
            "daily_dry_g": "25"
          },
          {
            "weight_kg": 5,
            "body_condition": "過重",
            "daily_dry_g": "33"
          },
          {
            "weight_kg": 6,
            "body_condition": "過重",
            "daily_dry_g": "40"
          }
        ],
        "wet_product_name": "法國皇家主食濕糧 (UC33W 85g)",
        "wet_packs_per_day": 1
      }
    },
    "breed": "不限"
  },
  {
    "code": "K36",
    "name": "K36 幼貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "kitten_puppy",
    "min_age_months": 4,
    "max_age_months": 12,
    "age_description": "4-12個月幼貓適用",
    "recommended_wet_code": "K36W",
    "features": "法國皇家專為幼貓成長階段設計，包含維他命C、維他命E及DHA，助於骨骼、消化系統與免疫力的健康發展。法國皇家以科學研究寵物所需營養，滿足不同成長階段的營養需求，陪伴您的幼貓健康成長。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 918,
        "price_per_g": 0.459
      },
      {
        "weight_g": 4000,
        "price_twd": 1602,
        "price_per_g": 0.401
      },
      {
        "weight_g": 10000,
        "price_twd": 3060,
        "price_per_g": 0.306
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "age_years": "0.08-0.17",
          "daily_dry_g": "29-49",
          "weight_kg_range": "0.4-1"
        },
        {
          "age_years": "0.25-0.33",
          "daily_dry_g": "61-67",
          "weight_kg_range": "1.3-2"
        },
        {
          "age_years": "0.42-0.5",
          "daily_dry_g": "70-67",
          "weight_kg_range": "2.3-2.9"
        },
        {
          "age_years": "0.58-1",
          "daily_dry_g": "65-51",
          "weight_kg_range": "3.1-4"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此體重區間不適用乾溼換餵",
            "daily_dry_g": null,
            "weight_kg_range": "0.4-1"
          },
          {
            "note": "此體重區間不適用乾溼換餵",
            "daily_dry_g": null,
            "weight_kg_range": "1.3-2"
          },
          {
            "daily_dry_g": "48-46",
            "weight_kg_range": "2.3-2.9"
          },
          {
            "daily_dry_g": "43-30",
            "weight_kg_range": "3.1-4"
          }
        ],
        "wet_product_name": "法國皇家幼貓主食濕糧 (K36W 85g)",
        "wet_packs_per_day": 1
      }
    },
    "breed": "不限"
  },
  {
    "code": "F32",
    "name": "F32 理想體態成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上成貓適用",
    "recommended_wet_code": "F32W",
    "features": "理想體態貓飼料，專為1歲以上成貓研發，透過均衡營養、合宜熱量控制，搭配泌尿保健配方，守護愛貓泌尿道健康。另添加化毛配方，幫助自然排出消化道累積的毛髮。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 954,
        "price_per_g": 0.477
      },
      {
        "weight_g": 4000,
        "price_twd": 1458,
        "price_per_g": 0.365
      },
      {
        "weight_g": 10000,
        "price_twd": 3060,
        "price_per_g": 0.306
      },
      {
        "weight_g": 15000,
        "price_twd": 4095,
        "price_per_g": 0.273
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "44"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "54"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "63"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "72"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "35"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "43"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "51"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "58"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "理想",
            "daily_dry_g": "24"
          },
          {
            "weight_kg": 4,
            "body_condition": "理想",
            "daily_dry_g": "34"
          },
          {
            "weight_kg": 5,
            "body_condition": "理想",
            "daily_dry_g": "43"
          },
          {
            "weight_kg": 6,
            "body_condition": "理想",
            "daily_dry_g": "52"
          },
          {
            "weight_kg": 3,
            "body_condition": "過重",
            "daily_dry_g": "15"
          },
          {
            "weight_kg": 4,
            "body_condition": "過重",
            "daily_dry_g": "23"
          },
          {
            "weight_kg": 5,
            "body_condition": "過重",
            "daily_dry_g": "30"
          },
          {
            "weight_kg": 6,
            "body_condition": "過重",
            "daily_dry_g": "37"
          }
        ],
        "wet_product_name": "法國皇家主食濕糧 (F32W 85g)",
        "wet_packs_per_day": 1
      }
    },
    "breed": "不限"
  },
  {
    "code": "S36+7",
    "name": "S36+7 絕育熟齡貓7+歲齡專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "senior",
    "min_age_months": 84,
    "max_age_months": null,
    "age_description": "7歲以上絕育後熟齡貓適用",
    "recommended_wet_code": null,
    "features": "S36+7 絕育熟齡貓專用乾糧，專為7歲以上絕育後熟齡貓設計。無論是泌尿保健、腎臟與腸胃調理，都能提供均衡營養，低熱量控制體重。",
    "packages": [
      {
        "weight_g": 1500,
        "price_twd": 792,
        "price_per_g": 0.528
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "46"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "56"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "66"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "75"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "37"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "45"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "53"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "60"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "理想",
            "daily_dry_g": "30"
          },
          {
            "weight_kg": 4,
            "body_condition": "理想",
            "daily_dry_g": "40"
          },
          {
            "weight_kg": 5,
            "body_condition": "理想",
            "daily_dry_g": "50"
          },
          {
            "weight_kg": 6,
            "body_condition": "理想",
            "daily_dry_g": "59"
          },
          {
            "weight_kg": 3,
            "body_condition": "過重",
            "daily_dry_g": "20"
          },
          {
            "weight_kg": 4,
            "body_condition": "過重",
            "daily_dry_g": "29"
          },
          {
            "weight_kg": 5,
            "body_condition": "過重",
            "daily_dry_g": "36"
          },
          {
            "weight_kg": 6,
            "body_condition": "過重",
            "daily_dry_g": "44"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 1,
        "note": "乾糧頁有乾濕換餵克數，未標濕糧型號"
      }
    },
    "breed": "不限"
  },
  {
    "code": "L40",
    "name": "L40 體重控制成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上需體重控制的成貓適用",
    "recommended_wet_code": "L40W",
    "features": "體重控制貓飼料，針對1歲以上需體重控制的成貓設計，使用精準均衡的營養配方以協助貓咪保持健康體態，添加左旋肉鹼，有助於脂肪代謝。適當蛋白質含量以維持肌肉量。",
    "packages": [
      {
        "weight_g": 1500,
        "price_twd": 792,
        "price_per_g": 0.528
      },
      {
        "weight_g": 3000,
        "price_twd": 1494,
        "price_per_g": 0.498
      },
      {
        "weight_g": 8000,
        "price_twd": 3042,
        "price_per_g": 0.38
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "51"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "62"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "73"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "83"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "37"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "46"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "54"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "61"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "理想",
            "daily_dry_g": "32"
          },
          {
            "weight_kg": 4,
            "body_condition": "理想",
            "daily_dry_g": "43"
          },
          {
            "weight_kg": 5,
            "body_condition": "理想",
            "daily_dry_g": "54"
          },
          {
            "weight_kg": 6,
            "body_condition": "理想",
            "daily_dry_g": "64"
          },
          {
            "weight_kg": 3,
            "body_condition": "過重",
            "daily_dry_g": "19"
          },
          {
            "weight_kg": 4,
            "body_condition": "過重",
            "daily_dry_g": "27"
          },
          {
            "weight_kg": 5,
            "body_condition": "過重",
            "daily_dry_g": "35"
          },
          {
            "weight_kg": 6,
            "body_condition": "過重",
            "daily_dry_g": "42"
          }
        ],
        "wet_product_name": "法國皇家主食濕糧 (L40W 85g)",
        "wet_packs_per_day": 1
      }
    },
    "breed": "不限"
  },
  {
    "code": "E35",
    "name": "E35 挑嘴貓絕佳口感成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上挑剔口感的成貓適用",
    "recommended_wet_code": null,
    "features": "挑嘴成貓絕佳口感貓飼料，專為1歲以上挑剔口感的成貓設計，雙質地、雙配方，滿足口感偏好的愛貓，特製能量配方，有助維持理想體重，支持泌尿道系統的健康。",
    "packages": [
      {
        "weight_g": 4000,
        "price_twd": 1800,
        "price_per_g": 0.45
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "43"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "53"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "62"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "70"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "34"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "42"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "49"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "56"
        },
        {
          "weight_kg": 3,
          "body_condition": "不足",
          "daily_dry_g": "51"
        },
        {
          "weight_kg": 4,
          "body_condition": "不足",
          "daily_dry_g": "63"
        },
        {
          "weight_kg": 5,
          "body_condition": "不足",
          "daily_dry_g": "74"
        },
        {
          "weight_kg": 6,
          "body_condition": "不足",
          "daily_dry_g": "84"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "3-6"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    },
    "breed": "不限"
  },
  {
    "code": "BSK38",
    "name": "BSK38 英國短毛幼貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "kitten_puppy",
    "min_age_months": 2,
    "max_age_months": 12,
    "age_description": "2至12個月英國短毛幼貓適用",
    "recommended_wet_code": null,
    "features": "專為英國短毛幼貓訂製，飼料設計適合英國短毛貓的獨特下顎，針對12個月以下幼貓需求，幫助肌肉和骨骼的成長，支持消化、維持免疫力。富含洋車前子、左旋肉鹼。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 1080,
        "price_per_g": 0.54
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "age_years": "0.17-0.25",
          "daily_dry_g": "40-70",
          "weight_kg_range": "0.8-2.1"
        },
        {
          "age_years": "0.33-0.5",
          "daily_dry_g": "56-77",
          "weight_kg_range": "1.8-3.9"
        },
        {
          "age_years": "0.58-0.75",
          "daily_dry_g": "53-67",
          "weight_kg_range": "2.4-5"
        },
        {
          "age_years": "0.83-1",
          "daily_dry_g": "44-58",
          "weight_kg_range": "2.9-5"
        }
      ],
      "mixed_feeding": {
        "note": "乾糧頁有乾濕換餵克數，未標濕糧型號",
        "schedule": [
          {
            "age_years": "0.17-0.25",
            "daily_dry_g": "16-45",
            "weight_kg_range": "0.8-2.1",
            "wet_packs_per_day": 0.5
          },
          {
            "age_years": "0.33-0.5",
            "daily_dry_g": "35-56",
            "weight_kg_range": "1.8-3.9",
            "wet_packs_per_day": 1
          },
          {
            "age_years": "0.58-0.75",
            "daily_dry_g": "32-46",
            "weight_kg_range": "2.4-5",
            "wet_packs_per_day": 1
          },
          {
            "age_years": "0.83-1",
            "daily_dry_g": "23-37",
            "weight_kg_range": "2.9-5",
            "wet_packs_per_day": 1
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": null
      }
    },
    "breed": "英國短毛"
  },
  {
    "code": "BC34",
    "name": "BC34 離乳貓與母貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "kitten_puppy",
    "min_age_months": 1,
    "max_age_months": 4,
    "age_description": "1至4個月離乳幼貓適用。懷孕與哺乳期母貓也適用，母貓不受4個月上限限制。",
    "recommended_wet_code": "BC34W",
    "features": "離乳貓、母貓專用乾飼料，支持貓咪健康成長、免疫力發展及大腦發育。添加維生素E、維生素C及DHA，適合母貓與幼貓在哺乳到離乳過程中的需求。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 972,
        "price_per_g": 0.486
      },
      {
        "weight_g": 4000,
        "price_twd": 1602,
        "price_per_g": 0.401
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "age_years": "0.08",
          "daily_dry_g": "26",
          "weight_kg": 0.4
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "45",
          "weight_kg": 1
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "56",
          "weight_kg": 1.3
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "61",
          "weight_kg": 2
        }
      ],
      "mother": [
        {
          "gestation_weeks": 3,
          "daily_dry_g": "51",
          "weight_kg": 3
        },
        {
          "gestation_weeks": 9,
          "daily_dry_g": "78",
          "weight_kg": 3
        },
        {
          "gestation_weeks": 3,
          "daily_dry_g": "62",
          "weight_kg": 4
        },
        {
          "gestation_weeks": 9,
          "daily_dry_g": "96",
          "weight_kg": 4
        },
        {
          "gestation_weeks": 3,
          "daily_dry_g": "73",
          "weight_kg": 5
        },
        {
          "gestation_weeks": 9,
          "daily_dry_g": "112",
          "weight_kg": 5
        },
        {
          "gestation_weeks": 3,
          "daily_dry_g": "101",
          "weight_kg": 6
        },
        {
          "gestation_weeks": 9,
          "daily_dry_g": "157",
          "weight_kg": 6
        }
      ],
      "mixed_feeding": {
        "note": "乾濕換餵為每日濕糧100公克，再加下列乾糧。BC34W 為195g罐。",
        "schedule": [
          {
            "age_years": "0.08",
            "daily_dry_g": "0",
            "weight_kg": 0.4
          },
          {
            "age_years": "0.17",
            "daily_dry_g": "21",
            "weight_kg": 1
          },
          {
            "age_years": "0.25",
            "daily_dry_g": "33",
            "weight_kg": 1.3
          },
          {
            "age_years": "0.33",
            "daily_dry_g": "37",
            "weight_kg": 2
          }
        ],
        "wet_product_name": "法國皇家離乳貓與母貓主食濕糧 (BC34W 195g)",
        "wet_packs_per_day": null
      }
    },
    "breed": "不限"
  },
  {
    "code": "P30",
    "name": "P30 波斯成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上波斯長毛貓適用",
    "recommended_wet_code": null,
    "features": "專為1歲以上波斯長毛貓設計，特殊杏仁形狀顆粒，讓波斯貓可輕鬆啣起咀嚼。精選膳食纖維與Omega 3、6，呵護長毛貓皮膚屏障，刺激腸道蠕動、排出毛髮，並兼顧腸胃與泌尿道保健。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 990,
        "price_per_g": 0.495
      },
      {
        "weight_g": 4000,
        "price_twd": 1620,
        "price_per_g": 0.405
      },
      {
        "weight_g": 10000,
        "price_twd": 3150,
        "price_per_g": 0.315
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "33"
        },
        {
          "weight_kg": 4,
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "40"
        },
        {
          "weight_kg": 5,
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "47"
        },
        {
          "weight_kg": 6,
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "54"
        },
        {
          "weight_kg": 3,
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "41"
        },
        {
          "weight_kg": 4,
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "50"
        },
        {
          "weight_kg": 5,
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "59"
        },
        {
          "weight_kg": 6,
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "67"
        }
      ],
      "mixed_feeding": {
        "note": "乾糧頁有乾濕換餵克數，未標濕糧型號",
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "11"
          },
          {
            "weight_kg": 4,
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "18"
          },
          {
            "weight_kg": 5,
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "25"
          },
          {
            "weight_kg": 6,
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "32"
          },
          {
            "weight_kg": 3,
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "21"
          },
          {
            "weight_kg": 4,
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "31"
          },
          {
            "weight_kg": 5,
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "41"
          },
          {
            "weight_kg": 6,
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "45"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 1
      }
    },
    "breed": "波斯"
  },
  {
    "code": "S37",
    "name": "S37 絕育成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上絕育後成貓適用",
    "recommended_wet_code": "S37W",
    "features": "適度的脂肪含量和餵食規劃，有助體重控制。均衡的礦物質，有助於維持泌尿系統健康。高蛋白質含量配方，有助於維持肌肉質量。富含左旋肉鹼幫助脂肪代謝。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 972,
        "price_per_g": 0.486
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "47"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "57"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "67"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "76"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "37"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "46"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "54"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "61"
        }
      ],
      "mixed_feeding": {
        "note": "克數用乾糧頁。S37W 頁的換餵克數略少，3公斤理想體重為1包+28g。",
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "理想",
            "daily_dry_g": "30"
          },
          {
            "weight_kg": 4,
            "body_condition": "理想",
            "daily_dry_g": "41"
          },
          {
            "weight_kg": 5,
            "body_condition": "理想",
            "daily_dry_g": "51"
          },
          {
            "weight_kg": 6,
            "body_condition": "理想",
            "daily_dry_g": "60"
          },
          {
            "weight_kg": 3,
            "body_condition": "過重",
            "daily_dry_g": "21"
          },
          {
            "weight_kg": 4,
            "body_condition": "過重",
            "daily_dry_g": "29"
          },
          {
            "weight_kg": 5,
            "body_condition": "過重",
            "daily_dry_g": "37"
          },
          {
            "weight_kg": 6,
            "body_condition": "過重",
            "daily_dry_g": "44"
          }
        ],
        "wet_product_name": "法國皇家主食濕糧 (S37W 85g)",
        "wet_packs_per_day": 1
      }
    },
    "breed": "不限"
  },
  {
    "code": "IN+7",
    "name": "IN+7 室內熟齡貓7+歲齡專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "senior",
    "min_age_months": 84,
    "max_age_months": null,
    "age_description": "7歲以上熟齡貓適用",
    "recommended_wet_code": "IN+7W",
    "features": "IN+7 室內熟齡貓專用乾糧，專為7歲以上熟齡貓設計，富含蛋白質與纖維，有助形成理想的糞便狀態，維持理想體重，支持消化吸收。精準磷含量，維持腎臟與泌尿系統的健康。",
    "packages": [
      {
        "weight_g": 1500,
        "price_twd": 792,
        "price_per_g": 0.528
      },
      {
        "weight_g": 3500,
        "price_twd": 1530,
        "price_per_g": 0.437
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "45"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "55"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "65"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "74"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "36"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "44"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "52"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "59"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "理想",
            "daily_dry_g": "24"
          },
          {
            "weight_kg": 4,
            "body_condition": "理想",
            "daily_dry_g": "34"
          },
          {
            "weight_kg": 5,
            "body_condition": "理想",
            "daily_dry_g": "44"
          },
          {
            "weight_kg": 6,
            "body_condition": "理想",
            "daily_dry_g": "53"
          },
          {
            "weight_kg": 3,
            "body_condition": "過重",
            "daily_dry_g": "15"
          },
          {
            "weight_kg": 4,
            "body_condition": "過重",
            "daily_dry_g": "23"
          },
          {
            "weight_kg": 5,
            "body_condition": "過重",
            "daily_dry_g": "31"
          },
          {
            "weight_kg": 6,
            "body_condition": "過重",
            "daily_dry_g": "38"
          }
        ],
        "wet_product_name": "法國皇家主食濕糧 (IN+7W 85g)",
        "wet_packs_per_day": 1
      }
    },
    "breed": "不限"
  },
  {
    "code": "E42",
    "name": "E42 挑嘴貓營養滿分成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上偏好蛋白質的成貓適用",
    "recommended_wet_code": null,
    "features": "挑嘴成貓營養滿分貓飼料，針對1歲以上偏好蛋白質的成貓設計，高蛋白質均衡配方，滿足挑嘴貓的高蛋白需求同時，維持理想體重，支持泌尿道系統的健康。",
    "packages": [
      {
        "weight_g": 4000,
        "price_twd": 1800,
        "price_per_g": 0.45
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "43"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "53"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "62"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "71"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "43"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "50"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "57"
        },
        {
          "weight_kg": 3,
          "body_condition": "不足",
          "daily_dry_g": "52"
        },
        {
          "weight_kg": 4,
          "body_condition": "不足",
          "daily_dry_g": "64"
        },
        {
          "weight_kg": 5,
          "body_condition": "不足",
          "daily_dry_g": "75"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "3-6"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    },
    "breed": "不限"
  },
  {
    "code": "S33",
    "name": "S33 腸胃敏感成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上成貓適用",
    "recommended_wet_code": "S33W",
    "features": "S33 腸胃敏感成貓專用乾糧，專為1歲以上、胃腸敏感易軟便的貓咪設計，維護消化道機能，支持腸胃健康。量身訂製三種不同顆粒與高單位能量配方，滿足敏感貓食慾與熱量需求。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 990,
        "price_per_g": 0.495
      },
      {
        "weight_g": 4000,
        "price_twd": 1620,
        "price_per_g": 0.405
      },
      {
        "weight_g": 10000,
        "price_twd": 3375,
        "price_per_g": 0.338
      },
      {
        "weight_g": 15000,
        "price_twd": 4410,
        "price_per_g": 0.294
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "40"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "49"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "57"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "65"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "32"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "39"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "45"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "52"
        }
      ],
      "mixed_feeding": {
        "note": "克數用乾糧頁。S33W 頁 3 公斤理想體重為 1 包+24g。",
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "理想",
            "daily_dry_g": "23"
          },
          {
            "weight_kg": 4,
            "body_condition": "理想",
            "daily_dry_g": "33"
          },
          {
            "weight_kg": 5,
            "body_condition": "理想",
            "daily_dry_g": "42"
          },
          {
            "weight_kg": 6,
            "body_condition": "理想",
            "daily_dry_g": "51"
          },
          {
            "weight_kg": 3,
            "body_condition": "過重",
            "daily_dry_g": "13"
          },
          {
            "weight_kg": 4,
            "body_condition": "過重",
            "daily_dry_g": "21"
          },
          {
            "weight_kg": 5,
            "body_condition": "過重",
            "daily_dry_g": "27"
          },
          {
            "weight_kg": 6,
            "body_condition": "過重",
            "daily_dry_g": "33"
          }
        ],
        "wet_product_name": "法國皇家主食濕糧 (S33W 85g)",
        "wet_packs_per_day": 1
      }
    },
    "breed": "不限"
  },
  {
    "code": "E33",
    "name": "E33 挑嘴貓濃郁香味成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上成貓適用",
    "recommended_wet_code": null,
    "features": "挑嘴貓濃郁香味貓飼料，專為1歲以上成貓設計。挑嘴貓對香氣、口感或蛋白質特別執著，富含魚肉配方，濃郁香氣滿足貓咪偏好。有助維持泌尿系統健康與理想體重。",
    "packages": [
      {
        "weight_g": 4000,
        "price_twd": 1800,
        "price_per_g": 0.45
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "44"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "54"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "63"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "72"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "43"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "50"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "57"
        },
        {
          "weight_kg": 3,
          "body_condition": "不足",
          "daily_dry_g": "52"
        },
        {
          "weight_kg": 4,
          "body_condition": "不足",
          "daily_dry_g": "64"
        },
        {
          "weight_kg": 5,
          "body_condition": "不足",
          "daily_dry_g": "75"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "3-6"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    },
    "breed": "不限"
  },
  {
    "code": "A30+15",
    "name": "A30+15 老貓15+歲齡專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "senior",
    "min_age_months": 180,
    "max_age_months": null,
    "age_description": "15歲以上老貓適用",
    "recommended_wet_code": null,
    "features": "專為15歲以上老貓設計。HealthyAge7 Complex 從腎臟、皮膚毛髮、活動力、食慾和體重、消化、大腦和視力、免疫系統七方面支持超老齡貓。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 972,
        "price_per_g": 0.486
      }
    ],
    "feeding_guide": {
      "note": "台灣官網產品頁有餵食指南區塊，但未刊出公克數表",
      "dry_only": [],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣官網產品頁未刊出公克數表",
            "daily_dry_g": null
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    },
    "breed": "不限"
  },
  {
    "code": "HS33",
    "name": "HS33 亮毛護膚成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上成貓適用",
    "recommended_wet_code": "HS33W",
    "features": "HS33 亮毛護膚成貓專用乾糧，適用於1歲以上成貓，採用優質蛋白質與胺基酸，富含Omega 6及Omega 3，維持貓咪的皮膚與毛髮亮澤，維持皮膚屏障。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 1062,
        "price_per_g": 0.531
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "41"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "50"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "59"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "67"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "33"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "40"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "47"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "53"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "理想",
            "daily_dry_g": "20"
          },
          {
            "weight_kg": 4,
            "body_condition": "理想",
            "daily_dry_g": "29"
          },
          {
            "weight_kg": 5,
            "body_condition": "理想",
            "daily_dry_g": "38"
          },
          {
            "weight_kg": 6,
            "body_condition": "理想",
            "daily_dry_g": "46"
          },
          {
            "weight_kg": 3,
            "body_condition": "過重",
            "daily_dry_g": "11"
          },
          {
            "weight_kg": 4,
            "body_condition": "過重",
            "daily_dry_g": "19"
          },
          {
            "weight_kg": 5,
            "body_condition": "過重",
            "daily_dry_g": "26"
          },
          {
            "weight_kg": 6,
            "body_condition": "過重",
            "daily_dry_g": "32"
          }
        ],
        "wet_product_name": "法國皇家主食濕糧 (HS33W 85g)",
        "wet_packs_per_day": 1
      }
    },
    "breed": "不限"
  },
  {
    "code": "IN27",
    "name": "IN27 室內成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "活動量低的室內成貓適用。產品頁未印「1歲」，與同系列成貓一樣從12個月起算。",
    "recommended_wet_code": "IN27W",
    "features": "室內成貓專用乾糧，專為活動量低的室內貓設計，適量蛋白質與脂肪，合宜纖維比例，維持理想糞便狀態，自然排出消化道累積的毛髮，維持泌尿系統保健。",
    "packages": [
      {
        "weight_g": 10000,
        "price_twd": 3375,
        "price_per_g": 0.338
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "理想",
          "daily_dry_g": "45"
        },
        {
          "weight_kg": 4,
          "body_condition": "理想",
          "daily_dry_g": "56"
        },
        {
          "weight_kg": 5,
          "body_condition": "理想",
          "daily_dry_g": "65"
        },
        {
          "weight_kg": 6,
          "body_condition": "理想",
          "daily_dry_g": "74"
        },
        {
          "weight_kg": 3,
          "body_condition": "過重",
          "daily_dry_g": "36"
        },
        {
          "weight_kg": 4,
          "body_condition": "過重",
          "daily_dry_g": "44"
        },
        {
          "weight_kg": 5,
          "body_condition": "過重",
          "daily_dry_g": "52"
        },
        {
          "weight_kg": 6,
          "body_condition": "過重",
          "daily_dry_g": "59"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "理想",
            "daily_dry_g": "26"
          },
          {
            "weight_kg": 4,
            "body_condition": "理想",
            "daily_dry_g": "36"
          },
          {
            "weight_kg": 5,
            "body_condition": "理想",
            "daily_dry_g": "46"
          },
          {
            "weight_kg": 6,
            "body_condition": "理想",
            "daily_dry_g": "55"
          },
          {
            "weight_kg": 3,
            "body_condition": "過重",
            "daily_dry_g": "17"
          },
          {
            "weight_kg": 4,
            "body_condition": "過重",
            "daily_dry_g": "25"
          },
          {
            "weight_kg": 5,
            "body_condition": "過重",
            "daily_dry_g": "33"
          },
          {
            "weight_kg": 6,
            "body_condition": "過重",
            "daily_dry_g": "40"
          }
        ],
        "wet_product_name": "法國皇家主食濕糧 (IN27W 85g)",
        "wet_packs_per_day": 1
      }
    },
    "breed": "不限"
  },
  {
    "code": "A30+11",
    "name": "A30+11 老貓11+歲齡專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "senior",
    "min_age_months": 132,
    "max_age_months": null,
    "age_description": "11歲以上老貓適用",
    "recommended_wet_code": null,
    "features": "專為11歲以上老貓設計。HealthyAge7 Complex 從腎臟、皮膚毛髮、活動力、食慾和體重、消化、大腦和視力、免疫系統七方面支持老貓。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 972,
        "price_per_g": 0.486
      }
    ],
    "feeding_guide": {
      "note": "台灣官網產品頁有餵食指南區塊，但未刊出公克數表",
      "dry_only": [],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣官網產品頁未刊出公克數表",
            "daily_dry_g": null
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    },
    "breed": "不限"
  },
  {
    "code": "S30+11",
    "name": "S30+11 絕育老貓11+歲齡專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "senior",
    "min_age_months": 132,
    "max_age_months": null,
    "age_description": "11歲以上絕育老貓適用",
    "recommended_wet_code": null,
    "features": "專為11歲以上絕育老貓設計。HealthyAge7 Complex 從腎臟、皮膚毛髮、活動力、食慾和體重、消化、大腦和視力、免疫系統七方面支持絕育老貓。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 972,
        "price_per_g": 0.486
      }
    ],
    "feeding_guide": {
      "note": "台灣官網產品頁有餵食指南區塊，但未刊出公克數表",
      "dry_only": [],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣官網產品頁未刊出公克數表",
            "daily_dry_g": null
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    },
    "breed": "不限"
  },
  {
    "code": "BS34",
    "name": "BS34 英國短毛成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上英國短毛成貓適用",
    "recommended_wet_code": null,
    "features": "以1歲以上的英國短毛成貓獨特需求為基礎，專為英國短毛貓的獨特下顎特製飼料大小與紋理。適當的蛋白質成分有助於維持肌肉量，並添加 EPA、DHA 與牛磺酸，守護骨骼、關節與心臟健康。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 990,
        "price_per_g": 0.495
      },
      {
        "weight_g": 4000,
        "price_twd": 1620,
        "price_per_g": 0.405
      }
    ],
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 3,
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "34"
        },
        {
          "weight_kg": 4,
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "41"
        },
        {
          "weight_kg": 5,
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "49"
        },
        {
          "weight_kg": 6,
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "55"
        },
        {
          "weight_kg": 7,
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "62"
        },
        {
          "weight_kg": 8,
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "68"
        },
        {
          "weight_kg": 3,
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "42"
        },
        {
          "weight_kg": 4,
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "52"
        },
        {
          "weight_kg": 5,
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "61"
        },
        {
          "weight_kg": 6,
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "69"
        },
        {
          "weight_kg": 7,
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "77"
        },
        {
          "weight_kg": 8,
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "85"
        }
      ],
      "mixed_feeding": {
        "note": "乾糧頁有乾濕換餵克數，未標濕糧型號",
        "schedule": [
          {
            "weight_kg": 3,
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "15"
          },
          {
            "weight_kg": 4,
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "23"
          },
          {
            "weight_kg": 5,
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "30"
          },
          {
            "weight_kg": 6,
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "37"
          },
          {
            "weight_kg": 7,
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "43"
          },
          {
            "weight_kg": 8,
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "49"
          },
          {
            "weight_kg": 3,
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "24"
          },
          {
            "weight_kg": 4,
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "33"
          },
          {
            "weight_kg": 5,
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "42"
          },
          {
            "weight_kg": 6,
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "51"
          },
          {
            "weight_kg": 7,
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "59"
          },
          {
            "weight_kg": 8,
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "66"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 1
      }
    },
    "breed": "英國短毛"
  },
  {
    "code": "BG40",
    "name": "BG40 豹成貓專用乾糧",
    "species": "cat",
    "food_type": "dry",
    "life_stage": "adult",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上豹貓適用",
    "recommended_wet_code": null,
    "features": "專為1歲以上的豹貓設計，精選易消化蛋白質與益生元，維護腸道健康。高含量蛋白質與適當脂肪，維持豹貓的運動體態。Y字形顆粒鼓勵咀嚼。",
    "packages": [
      {
        "weight_g": 2000,
        "price_twd": 990,
        "price_per_g": 0.495
      }
    ],
    "feeding_guide": {
      "note": "第二列官網標題同時出現「過重」與「活動量中/未絕育」。克數高於第一列，這裡依活動量中/未絕育記錄。",
      "dry_only": [
        {
          "weight_kg": "3-4",
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "34-41"
        },
        {
          "weight_kg": "5-6",
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "48-55"
        },
        {
          "weight_kg": "7-8",
          "body_condition": "活動量低/絕育",
          "daily_dry_g": "61-67"
        },
        {
          "weight_kg": "3-4",
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "42-51"
        },
        {
          "weight_kg": "5-6",
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "60-69"
        },
        {
          "weight_kg": "7-8",
          "body_condition": "活動量中/未絕育",
          "daily_dry_g": "77-84"
        }
      ],
      "mixed_feeding": {
        "note": "乾糧頁有乾濕換餵克數，未標濕糧型號",
        "schedule": [
          {
            "weight_kg": "3-4",
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "12-20"
          },
          {
            "weight_kg": "5-6",
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "27-34"
          },
          {
            "weight_kg": "7-8",
            "body_condition": "活動量低/絕育",
            "daily_dry_g": "40-46"
          },
          {
            "weight_kg": "3-4",
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "21-30"
          },
          {
            "weight_kg": "5-6",
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "39-48"
          },
          {
            "weight_kg": "7-8",
            "body_condition": "活動量中/未絕育",
            "daily_dry_g": "55-63"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 1
      }
    },
    "breed": "豹貓"
  }
]
$rccat$::jsonb) as v(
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
