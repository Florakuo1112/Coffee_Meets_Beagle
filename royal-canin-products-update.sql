begin;

alter table public.royal_canin_products
  alter column min_age_months type numeric(6, 2),
  alter column max_age_months type numeric(6, 2);

update public.royal_canin_products as p
set
  min_age_months = v.min_age_months,
  max_age_months = v.max_age_months,
  age_description = v.age_description,
  recommended_wet_code = v.recommended_wet_code,
  features = v.features,
  feeding_guide = v.feeding_guide
from jsonb_to_recordset($rcfill$
[
  {
    "id": "a377db68-dd6c-4568-9f9e-e327ca51a851",
    "min_age_months": 2,
    "max_age_months": 10,
    "age_description": "2至10個月、預期成犬體重10公斤以下的小型幼犬。11個月時，預期成犬2、5、7公斤者轉換小型成犬糧；預期成犬10公斤者仍列有餵食量。",
    "recommended_wet_code": "MNPW",
    "features": "小型幼犬乾糧，適合成犬體重10公斤以下的小型幼犬，為幼犬提供均衡營養，維護免疫系統、促進腸道健康、支持大腦發育，有助幼犬在早期訓練期間的學習。富含優質蛋白質與必需維生素，是小型幼犬理想的日常營養選擇。",
    "feeding_guide": {
      "dry_only": [
        {
          "age_years": "0.17",
          "daily_dry_g": "49",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "55",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "48",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "39",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.92",
          "daily_dry_g": null,
          "adult_weight_kg": 2,
          "note": "轉換成犬糧"
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "93",
          "adult_weight_kg": 5
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "110",
          "adult_weight_kg": 5
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "100",
          "adult_weight_kg": 5
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "78",
          "adult_weight_kg": 5
        },
        {
          "age_years": "0.92",
          "daily_dry_g": null,
          "adult_weight_kg": 5,
          "note": "轉換成犬糧"
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "113",
          "adult_weight_kg": 7
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "140",
          "adult_weight_kg": 7
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "141",
          "adult_weight_kg": 7
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "100",
          "adult_weight_kg": 7
        },
        {
          "age_years": "0.92",
          "daily_dry_g": null,
          "adult_weight_kg": 7,
          "note": "轉換成犬糧"
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "146",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "182",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "185",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "132",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "131",
          "adult_weight_kg": 10
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "age_years": "0.17",
            "daily_dry_g": "28",
            "adult_weight_kg": 2
          },
          {
            "age_years": "0.33",
            "daily_dry_g": "35",
            "adult_weight_kg": 2
          },
          {
            "age_years": "0.5",
            "daily_dry_g": "27",
            "adult_weight_kg": 2
          },
          {
            "age_years": "0.83",
            "daily_dry_g": "18",
            "adult_weight_kg": 2
          },
          {
            "age_years": "0.92",
            "daily_dry_g": null,
            "adult_weight_kg": 2,
            "note": "轉換皇家小型成犬"
          },
          {
            "age_years": "0.17",
            "daily_dry_g": "72",
            "adult_weight_kg": 5
          },
          {
            "age_years": "0.33",
            "daily_dry_g": "89",
            "adult_weight_kg": 5
          },
          {
            "age_years": "0.5",
            "daily_dry_g": "79",
            "adult_weight_kg": 5
          },
          {
            "age_years": "0.83",
            "daily_dry_g": "57",
            "adult_weight_kg": 5
          },
          {
            "age_years": "0.92",
            "daily_dry_g": null,
            "adult_weight_kg": 5,
            "note": "轉換皇家小型成犬"
          },
          {
            "age_years": "0.17",
            "daily_dry_g": "92",
            "adult_weight_kg": 7
          },
          {
            "age_years": "0.33",
            "daily_dry_g": "120",
            "adult_weight_kg": 7
          },
          {
            "age_years": "0.5",
            "daily_dry_g": "120",
            "adult_weight_kg": 7
          },
          {
            "age_years": "0.83",
            "daily_dry_g": "79",
            "adult_weight_kg": 7
          },
          {
            "age_years": "0.92",
            "daily_dry_g": null,
            "adult_weight_kg": 7,
            "note": "轉換皇家小型成犬"
          },
          {
            "age_years": "0.17",
            "daily_dry_g": "125",
            "adult_weight_kg": 10
          },
          {
            "age_years": "0.33",
            "daily_dry_g": "162",
            "adult_weight_kg": 10
          },
          {
            "age_years": "0.5",
            "daily_dry_g": "164",
            "adult_weight_kg": 10
          },
          {
            "age_years": "0.83",
            "daily_dry_g": "112",
            "adult_weight_kg": 10
          },
          {
            "age_years": "0.92",
            "daily_dry_g": "110",
            "adult_weight_kg": 10
          }
        ],
        "wet_product_name": "法國皇家小型幼犬主食濕糧 (MNPW 85g)",
        "wet_packs_per_day": 1,
        "note": "乾糧頁標題寫每日1/2包，濕糧頁MNPW與對照克數為每日1包85g。此處採MNPW頁的1包。10公斤、2個月的乾糧頁為125g，MNPW頁為126g。"
      }
    }
  },
  {
    "id": "bb2f4ebe-75e1-42b2-b4f5-0a71d4815269",
    "min_age_months": 0,
    "max_age_months": 2,
    "age_description": "離乳至2個月、預期成犬體重10公斤以下的小型幼犬。懷孕後期與哺乳期、成犬體重10公斤以下的母犬也適用，母犬不受2個月上限限制。",
    "recommended_wet_code": "STM",
    "features": "小型離乳犬與母犬乾糧，適合成犬體重10公斤以下的小型幼犬，專為哺乳期母犬和幼犬設計，提供豐富營養支持免疫系統、腸道健康。精選蛋白質與必需維生素配方，幫助健康成長，全方位照護母犬及初生幼犬的需求。",
    "feeding_guide": {
      "note": "台灣乾糧頁未刊出克數表。幼犬與母犬乾糧克數取自同一型號的英國官網。台灣STM頁另有預期成犬4-5公斤的純濕糧週齡表。",
      "dry_only": [
        {
          "age_weeks": "0-3",
          "daily_dry_g": null,
          "adult_weight_kg": "1-10",
          "note": "此階段使用幼犬奶粉，不餵此乾糧"
        },
        {
          "age_weeks": "3-4",
          "daily_dry_g": "10",
          "adult_weight_kg": 1
        },
        {
          "age_weeks": "4-5",
          "daily_dry_g": "30",
          "adult_weight_kg": 1
        },
        {
          "age_weeks": "5-6",
          "daily_dry_g": "30",
          "adult_weight_kg": 1
        },
        {
          "age_weeks": "6-7",
          "daily_dry_g": "40",
          "adult_weight_kg": 1
        },
        {
          "age_weeks": "7-8",
          "daily_dry_g": "50",
          "adult_weight_kg": 1
        },
        {
          "age_weeks": "3-4",
          "daily_dry_g": "10",
          "adult_weight_kg": 2
        },
        {
          "age_weeks": "4-5",
          "daily_dry_g": "30",
          "adult_weight_kg": 2
        },
        {
          "age_weeks": "5-6",
          "daily_dry_g": "30",
          "adult_weight_kg": 2
        },
        {
          "age_weeks": "6-7",
          "daily_dry_g": "40",
          "adult_weight_kg": 2
        },
        {
          "age_weeks": "7-8",
          "daily_dry_g": "50",
          "adult_weight_kg": 2
        },
        {
          "age_weeks": "3-4",
          "daily_dry_g": "10",
          "adult_weight_kg": 3
        },
        {
          "age_weeks": "4-5",
          "daily_dry_g": "30",
          "adult_weight_kg": 3
        },
        {
          "age_weeks": "5-6",
          "daily_dry_g": "30",
          "adult_weight_kg": 3
        },
        {
          "age_weeks": "6-7",
          "daily_dry_g": "40",
          "adult_weight_kg": 3
        },
        {
          "age_weeks": "7-8",
          "daily_dry_g": "50",
          "adult_weight_kg": 3
        },
        {
          "age_weeks": "3-4",
          "daily_dry_g": "10",
          "adult_weight_kg": 4
        },
        {
          "age_weeks": "4-5",
          "daily_dry_g": "30",
          "adult_weight_kg": 4
        },
        {
          "age_weeks": "5-6",
          "daily_dry_g": "60",
          "adult_weight_kg": 4
        },
        {
          "age_weeks": "6-7",
          "daily_dry_g": "80",
          "adult_weight_kg": 4
        },
        {
          "age_weeks": "7-8",
          "daily_dry_g": "95",
          "adult_weight_kg": 4
        },
        {
          "age_weeks": "3-4",
          "daily_dry_g": "10",
          "adult_weight_kg": 5
        },
        {
          "age_weeks": "4-5",
          "daily_dry_g": "30",
          "adult_weight_kg": 5
        },
        {
          "age_weeks": "5-6",
          "daily_dry_g": "60",
          "adult_weight_kg": 5
        },
        {
          "age_weeks": "6-7",
          "daily_dry_g": "80",
          "adult_weight_kg": 5
        },
        {
          "age_weeks": "7-8",
          "daily_dry_g": "95",
          "adult_weight_kg": 5
        },
        {
          "age_weeks": "3-4",
          "daily_dry_g": "10",
          "adult_weight_kg": 7
        },
        {
          "age_weeks": "4-5",
          "daily_dry_g": "30",
          "adult_weight_kg": 7
        },
        {
          "age_weeks": "5-6",
          "daily_dry_g": "90",
          "adult_weight_kg": 7
        },
        {
          "age_weeks": "6-7",
          "daily_dry_g": "120",
          "adult_weight_kg": 7
        },
        {
          "age_weeks": "7-8",
          "daily_dry_g": "145",
          "adult_weight_kg": 7
        },
        {
          "age_weeks": "3-4",
          "daily_dry_g": "10",
          "adult_weight_kg": 10
        },
        {
          "age_weeks": "4-5",
          "daily_dry_g": "30",
          "adult_weight_kg": 10
        },
        {
          "age_weeks": "5-6",
          "daily_dry_g": "90",
          "adult_weight_kg": 10
        },
        {
          "age_weeks": "6-7",
          "daily_dry_g": "120",
          "adult_weight_kg": 10
        },
        {
          "age_weeks": "7-8",
          "daily_dry_g": "145",
          "adult_weight_kg": 10
        }
      ],
      "mother": [
        {
          "gestation_weeks": 6,
          "daily_dry_g": "29",
          "weight_kg": 1
        },
        {
          "gestation_weeks": 8,
          "daily_dry_g": "34",
          "weight_kg": 1
        },
        {
          "gestation_weeks": "lactation",
          "daily_dry_g": null,
          "weight_kg": 1,
          "note": "哺乳期自由採食"
        },
        {
          "gestation_weeks": 6,
          "daily_dry_g": "55",
          "weight_kg": 2
        },
        {
          "gestation_weeks": 8,
          "daily_dry_g": "65",
          "weight_kg": 2
        },
        {
          "gestation_weeks": "lactation",
          "daily_dry_g": null,
          "weight_kg": 2,
          "note": "哺乳期自由採食"
        },
        {
          "gestation_weeks": 6,
          "daily_dry_g": "66",
          "weight_kg": 3
        },
        {
          "gestation_weeks": 8,
          "daily_dry_g": "77",
          "weight_kg": 3
        },
        {
          "gestation_weeks": "lactation",
          "daily_dry_g": null,
          "weight_kg": 3,
          "note": "哺乳期自由採食"
        },
        {
          "gestation_weeks": 6,
          "daily_dry_g": "95",
          "weight_kg": 4
        },
        {
          "gestation_weeks": 8,
          "daily_dry_g": "110",
          "weight_kg": 4
        },
        {
          "gestation_weeks": "lactation",
          "daily_dry_g": null,
          "weight_kg": 4,
          "note": "哺乳期自由採食"
        },
        {
          "gestation_weeks": 6,
          "daily_dry_g": "96",
          "weight_kg": 5
        },
        {
          "gestation_weeks": 8,
          "daily_dry_g": "114",
          "weight_kg": 5
        },
        {
          "gestation_weeks": "lactation",
          "daily_dry_g": null,
          "weight_kg": 5,
          "note": "哺乳期自由採食"
        },
        {
          "gestation_weeks": 6,
          "daily_dry_g": "124",
          "weight_kg": 7
        },
        {
          "gestation_weeks": 8,
          "daily_dry_g": "146",
          "weight_kg": 7
        },
        {
          "gestation_weeks": "lactation",
          "daily_dry_g": null,
          "weight_kg": 7,
          "note": "哺乳期自由採食"
        },
        {
          "gestation_weeks": 6,
          "daily_dry_g": "162",
          "weight_kg": 10
        },
        {
          "gestation_weeks": 8,
          "daily_dry_g": "191",
          "weight_kg": 10
        },
        {
          "gestation_weeks": "lactation",
          "daily_dry_g": null,
          "weight_kg": 10,
          "note": "哺乳期自由採食"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣STM頁僅列出預期成犬體重4-5公斤的純濕糧份量，不是乾濕併用克數",
            "age_weeks": "3-4",
            "wet_packs": "1/4",
            "adult_weight_kg": "4-5",
            "daily_dry_g": null
          },
          {
            "age_weeks": "4-5",
            "wet_packs": "2/4",
            "adult_weight_kg": "4-5",
            "daily_dry_g": null
          },
          {
            "age_weeks": "5-6",
            "wet_packs": "1+1/4",
            "adult_weight_kg": "4-5",
            "daily_dry_g": null
          },
          {
            "age_weeks": "6-7",
            "wet_packs": "1+2/4",
            "adult_weight_kg": "4-5",
            "daily_dry_g": null
          },
          {
            "age_weeks": "7-8",
            "wet_packs": "2",
            "adult_weight_kg": "4-5",
            "daily_dry_g": null
          }
        ],
        "wet_product_name": "法國皇家離乳犬與母犬主食濕糧 (STM 195g)",
        "wet_packs_per_day": null
      }
    }
  },
  {
    "id": "1a4001f5-50ea-4158-aa95-fc9954045361",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "10月齡以上瑪爾濟斯成犬適用。產品頁未印月齡，同站品種頁將成犬訂為10個月起。",
    "recommended_wet_code": null,
    "features": "瑪爾濟斯成犬專用飼料，量身訂製顆粒，幫助瑪爾濟斯口腔保健、管理牙垢形成的機率。精準配方滿足挑剔胃口，幫助降低排便量和異味。富含Omega 3、6營養素，幫助毛髮健康亮麗。維持愛犬體態，活力每一天。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 2,
          "activity": "輕度",
          "daily_dry_g": "39",
          "cups": "4/8"
        },
        {
          "weight_kg": 2,
          "activity": "中度",
          "daily_dry_g": "46",
          "cups": "5/8"
        },
        {
          "weight_kg": 2,
          "activity": "重度",
          "daily_dry_g": "52",
          "cups": "5/8"
        },
        {
          "weight_kg": 3,
          "activity": "輕度",
          "daily_dry_g": "53",
          "cups": "5/8"
        },
        {
          "weight_kg": 3,
          "activity": "中度",
          "daily_dry_g": "62",
          "cups": "6/8"
        },
        {
          "weight_kg": 3,
          "activity": "重度",
          "daily_dry_g": "70",
          "cups": "7/8"
        },
        {
          "weight_kg": 4,
          "activity": "輕度",
          "daily_dry_g": "66",
          "cups": "6/8"
        },
        {
          "weight_kg": 4,
          "activity": "中度",
          "daily_dry_g": "77",
          "cups": "1"
        },
        {
          "weight_kg": 4,
          "activity": "重度",
          "daily_dry_g": "87",
          "cups": "1+1/8"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據。官網活動量用詞為輕量、中量、重量。",
            "daily_dry_g": null,
            "weight_kg_range": "2-4"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "dc40aac5-f7e9-4bbb-a0f1-65c28d782249",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "10個月以上比熊成犬適用",
    "recommended_wet_code": null,
    "features": "獨特顆粒設計，含有潔牙因子，幫助管理牙垢生成。維護比熊犬的泌尿健康，也能鼓勵狗狗飲水進而達到尿液稀釋的效果。獨特複合營養素支持比熊皮膚屏障，豐沛Omega 3及維生素A幫助皮膚健康、富含琉璃苣油以滋養毛髮。幫助比熊維持理想體重。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 4,
          "activity": "輕度",
          "daily_dry_g": "70",
          "cups": "6/8"
        },
        {
          "weight_kg": 4,
          "activity": "中度",
          "daily_dry_g": "81",
          "cups": "7/8"
        },
        {
          "weight_kg": 4,
          "activity": "重度",
          "daily_dry_g": "92",
          "cups": "7/8"
        },
        {
          "weight_kg": 5,
          "activity": "輕度",
          "daily_dry_g": "82",
          "cups": "7/8"
        },
        {
          "weight_kg": 5,
          "activity": "中度",
          "daily_dry_g": "95",
          "cups": "1"
        },
        {
          "weight_kg": 5,
          "activity": "重度",
          "daily_dry_g": "108",
          "cups": "1+1/8"
        },
        {
          "weight_kg": 6,
          "activity": "輕度",
          "daily_dry_g": "94",
          "cups": "1"
        },
        {
          "weight_kg": 6,
          "activity": "中度",
          "daily_dry_g": "109",
          "cups": "1+1/8"
        },
        {
          "weight_kg": 6,
          "activity": "重度",
          "daily_dry_g": "124",
          "cups": "1+2/8"
        },
        {
          "weight_kg": 7,
          "activity": "輕度",
          "daily_dry_g": "106",
          "cups": "1+1/8"
        },
        {
          "weight_kg": 7,
          "activity": "中度",
          "daily_dry_g": "123",
          "cups": "1+2/8"
        },
        {
          "weight_kg": 7,
          "activity": "重度",
          "daily_dry_g": "140",
          "cups": "1+3/8"
        },
        {
          "weight_kg": 8,
          "activity": "輕度",
          "daily_dry_g": "117",
          "cups": "1+2/8"
        },
        {
          "weight_kg": 8,
          "activity": "中度",
          "daily_dry_g": "136",
          "cups": "1+3/8"
        },
        {
          "weight_kg": 8,
          "activity": "重度",
          "daily_dry_g": "154",
          "cups": "1+5/8"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "4-8"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "0d47bcea-82ce-480e-a06a-2e917923a5db",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "犬齡10個月以上，體重10公斤及以下",
    "recommended_wet_code": null,
    "features": "加強適口性：獨特香氣滿足食慾。配方中精準合宜的卡路里含量，可為在室內生活的小型犬提供維持健康體重和最佳身體狀況所需的能量。含有益生元、極易消化性蛋白質和合宜膳食纖維混合物，有助於減少糞便體積與異味。支持室內生活型態，含有綜合維生素和極易消化性營養物質，以達到最佳吸收。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 2,
          "activity": "輕度",
          "daily_dry_g": "42"
        },
        {
          "weight_kg": 2,
          "activity": "中度",
          "daily_dry_g": "49"
        },
        {
          "weight_kg": 2,
          "activity": "重度",
          "daily_dry_g": "56"
        },
        {
          "weight_kg": 4,
          "activity": "輕度",
          "daily_dry_g": "71"
        },
        {
          "weight_kg": 4,
          "activity": "中度",
          "daily_dry_g": "83"
        },
        {
          "weight_kg": 4,
          "activity": "重度",
          "daily_dry_g": "94"
        },
        {
          "weight_kg": 6,
          "activity": "輕度",
          "daily_dry_g": "97"
        },
        {
          "weight_kg": 6,
          "activity": "中度",
          "daily_dry_g": "112"
        },
        {
          "weight_kg": 6,
          "activity": "重度",
          "daily_dry_g": "127"
        },
        {
          "weight_kg": 8,
          "activity": "輕度",
          "daily_dry_g": "120"
        },
        {
          "weight_kg": 8,
          "activity": "中度",
          "daily_dry_g": "139"
        },
        {
          "weight_kg": 8,
          "activity": "重度",
          "daily_dry_g": "158"
        },
        {
          "weight_kg": 10,
          "activity": "輕度",
          "daily_dry_g": "142"
        },
        {
          "weight_kg": 10,
          "activity": "中度",
          "daily_dry_g": "164"
        },
        {
          "weight_kg": 10,
          "activity": "重度",
          "daily_dry_g": "186"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "2-10"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "c1ac05b3-e661-42e8-85ac-b92bfe216eb7",
    "min_age_months": 8,
    "max_age_months": null,
    "age_description": "8個月以上博美成犬適用",
    "recommended_wet_code": null,
    "features": "博美成犬專用狗飼料，針對8個月以上博美犬打造，量身訂製顆粒，有益口腔健康管理牙垢。富含EPA&DHA及礦物質，呵護小型犬的關節。滋養皮毛配方，維持皮膚屏障及滋養雙層毛髮，滿足愛犬每日完整營養需求。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 1,
          "activity": "輕度",
          "daily_dry_g": "24",
          "cups": "2/8"
        },
        {
          "weight_kg": 1,
          "activity": "中度",
          "daily_dry_g": "28",
          "cups": "2/8"
        },
        {
          "weight_kg": 1,
          "activity": "重度",
          "daily_dry_g": "32",
          "cups": "3/8"
        },
        {
          "weight_kg": 2,
          "activity": "輕度",
          "daily_dry_g": "41",
          "cups": "3/8"
        },
        {
          "weight_kg": 2,
          "activity": "中度",
          "daily_dry_g": "47",
          "cups": "4/8"
        },
        {
          "weight_kg": 2,
          "activity": "重度",
          "daily_dry_g": "53",
          "cups": "4/8"
        },
        {
          "weight_kg": 3,
          "activity": "輕度",
          "daily_dry_g": "55",
          "cups": "5/8"
        },
        {
          "weight_kg": 3,
          "activity": "中度",
          "daily_dry_g": "64",
          "cups": "5/8"
        },
        {
          "weight_kg": 3,
          "activity": "重度",
          "daily_dry_g": "72",
          "cups": "6/8"
        },
        {
          "weight_kg": 3.5,
          "activity": "輕度",
          "daily_dry_g": "62",
          "cups": "5/8"
        },
        {
          "weight_kg": 3.5,
          "activity": "中度",
          "daily_dry_g": "71",
          "cups": "6/8"
        },
        {
          "weight_kg": 3.5,
          "activity": "重度",
          "daily_dry_g": "81",
          "cups": "7/8"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "1-3.5"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "dc78aad1-b507-4836-9a84-9b189c7e1271",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "10月齡以上貴賓成犬適用",
    "recommended_wet_code": null,
    "features": "富含EPA-DHA和蛋白質，幫助毛髮亮麗健康。添加鈣離子螯合物，可管理牙垢形成的機率。有助維持貴賓犬肌肉與良好體態。為貴賓成犬量身訂製顆粒設計。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 2,
          "activity": "輕度",
          "daily_dry_g": "39",
          "cups": "3/8"
        },
        {
          "weight_kg": 2,
          "activity": "中度",
          "daily_dry_g": "45",
          "cups": "4/8"
        },
        {
          "weight_kg": 2,
          "activity": "重度",
          "daily_dry_g": "52",
          "cups": "5/8"
        },
        {
          "weight_kg": 6,
          "activity": "輕度",
          "daily_dry_g": "89",
          "cups": "1"
        },
        {
          "weight_kg": 6,
          "activity": "中度",
          "daily_dry_g": "104",
          "cups": "1+1/8"
        },
        {
          "weight_kg": 6,
          "activity": "重度",
          "daily_dry_g": "118",
          "cups": "1+2/8"
        },
        {
          "weight_kg": 10,
          "activity": "輕度",
          "daily_dry_g": "131",
          "cups": "1+3/8"
        },
        {
          "weight_kg": 10,
          "activity": "中度",
          "daily_dry_g": "152",
          "cups": "1+5/8"
        },
        {
          "weight_kg": 10,
          "activity": "重度",
          "daily_dry_g": "173",
          "cups": "1+7/8"
        },
        {
          "weight_kg": 12,
          "activity": "輕度",
          "daily_dry_g": "150",
          "cups": "1+5/8"
        },
        {
          "weight_kg": 12,
          "activity": "中度",
          "daily_dry_g": "174",
          "cups": "1+7/8"
        },
        {
          "weight_kg": 12,
          "activity": "重度",
          "daily_dry_g": "198",
          "cups": "2+1/8"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "2-12"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "e1ecc5b0-4ac8-4115-bc19-a7e0f6023d2b",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "10月齡以上臘腸成犬適用",
    "recommended_wet_code": null,
    "features": "臘腸犬成犬專用飼料，專為臘腸犬的體型打造，L.I.P.蛋白質配方，有助於降低排便量和異味，適當鈣磷含量設計，幫助臘腸犬維持骨骼關節健康，維持臘腸犬肌肉與健康體態。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 2,
          "activity": "輕度",
          "daily_dry_g": "43",
          "cups": "4/8"
        },
        {
          "weight_kg": 2,
          "activity": "中度",
          "daily_dry_g": "50",
          "cups": "5/8"
        },
        {
          "weight_kg": 2,
          "activity": "重度",
          "daily_dry_g": "56",
          "cups": "6/8"
        },
        {
          "weight_kg": 5,
          "activity": "輕度",
          "daily_dry_g": "85",
          "cups": "1+1/8"
        },
        {
          "weight_kg": 5,
          "activity": "中度",
          "daily_dry_g": "99",
          "cups": "1+2/8"
        },
        {
          "weight_kg": 5,
          "activity": "重度",
          "daily_dry_g": "112",
          "cups": "1+4/8"
        },
        {
          "weight_kg": 8,
          "activity": "輕度",
          "daily_dry_g": "121",
          "cups": "1+5/8"
        },
        {
          "weight_kg": 8,
          "activity": "中度",
          "daily_dry_g": "140",
          "cups": "1+7/8"
        },
        {
          "weight_kg": 8,
          "activity": "重度",
          "daily_dry_g": "159",
          "cups": "2+1/8"
        },
        {
          "weight_kg": 10,
          "activity": "輕度",
          "daily_dry_g": "143",
          "cups": "1+7/8"
        },
        {
          "weight_kg": 10,
          "activity": "中度",
          "daily_dry_g": "166",
          "cups": "2+1/8"
        },
        {
          "weight_kg": 10,
          "activity": "重度",
          "daily_dry_g": "188",
          "cups": "2+4/8"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "2-10"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "eff8af68-efbc-476d-8ab1-d8cc096a0d0f",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "犬齡10個月以上，體重10公斤及以下",
    "recommended_wet_code": null,
    "features": "加強適口性：獨特香氣滿足食慾。合宜卡路里含量滿足小型成犬的特定能量需求，有助犬保持理想體重。均衡的營養素有助保持骨骼健康。含綜合維生素和高消化率的營養素，有助於最佳吸收。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 2,
          "activity": "輕度",
          "daily_dry_g": "41"
        },
        {
          "weight_kg": 2,
          "activity": "中度",
          "daily_dry_g": "47"
        },
        {
          "weight_kg": 2,
          "activity": "重度",
          "daily_dry_g": "54"
        },
        {
          "weight_kg": 4,
          "activity": "輕度",
          "daily_dry_g": "69"
        },
        {
          "weight_kg": 4,
          "activity": "中度",
          "daily_dry_g": "80"
        },
        {
          "weight_kg": 4,
          "activity": "重度",
          "daily_dry_g": "90"
        },
        {
          "weight_kg": 6,
          "activity": "輕度",
          "daily_dry_g": "93"
        },
        {
          "weight_kg": 6,
          "activity": "中度",
          "daily_dry_g": "108"
        },
        {
          "weight_kg": 6,
          "activity": "重度",
          "daily_dry_g": "122"
        },
        {
          "weight_kg": 8,
          "activity": "輕度",
          "daily_dry_g": "116"
        },
        {
          "weight_kg": 8,
          "activity": "中度",
          "daily_dry_g": "134"
        },
        {
          "weight_kg": 8,
          "activity": "重度",
          "daily_dry_g": "152"
        },
        {
          "weight_kg": 10,
          "activity": "輕度",
          "daily_dry_g": "137"
        },
        {
          "weight_kg": 10,
          "activity": "中度",
          "daily_dry_g": "158"
        },
        {
          "weight_kg": 10,
          "activity": "重度",
          "daily_dry_g": "180"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "2-10"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "f04d1bb1-4e81-45b7-9103-e42121fbb573",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "10月齡以上約克夏成犬適用",
    "recommended_wet_code": null,
    "features": "富含Omega 3、6營養素，幫助毛髮健康亮麗。量身打造的配方，滿足挑剔的胃口。嚴選多種營養素，幫助成熟身體活力維持。量身訂製顆粒，可幫助管理牙垢形成的機率、口腔保健。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 2,
          "activity": "輕度",
          "daily_dry_g": "40"
        },
        {
          "weight_kg": 2,
          "activity": "重度",
          "daily_dry_g": "53"
        },
        {
          "weight_kg": 3,
          "activity": "輕度",
          "daily_dry_g": "55"
        },
        {
          "weight_kg": 3,
          "activity": "重度",
          "daily_dry_g": "72"
        },
        {
          "weight_kg": 4,
          "activity": "輕度",
          "daily_dry_g": "68"
        },
        {
          "weight_kg": 4,
          "activity": "重度",
          "daily_dry_g": "89"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "官方表只有輕度與重度，沒有中度，也沒有乾溼換餵。",
            "daily_dry_g": null,
            "weight_kg_range": "2-4"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "f4438c48-d3bf-4752-b96c-6ca178918634",
    "min_age_months": 2,
    "max_age_months": 12,
    "age_description": "2至12月齡法國鬥牛幼犬適用。預期成犬8公斤者於11個月轉換成犬糧，10公斤與14公斤者於12個月轉換。",
    "recommended_wet_code": null,
    "features": "法國鬥牛幼犬專用狗飼料，顆粒大小、質地與形狀專為2至12月齡法國鬥牛幼犬量身設計，適口性更佳。營養配方支持幼犬發展天然屏障，發展天然免疫力，維持消化道健康，降低便臭。",
    "feeding_guide": {
      "dry_only": [
        {
          "age_years": "0.17",
          "daily_dry_g": "122",
          "adult_weight_kg": 8,
          "cups": "1+2/8"
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "143",
          "adult_weight_kg": 8,
          "cups": "1+4/8"
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "152",
          "adult_weight_kg": 8,
          "cups": "1+4/8"
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "154",
          "adult_weight_kg": 8,
          "cups": "1+5/8"
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "153",
          "adult_weight_kg": 8,
          "cups": "1+4/8"
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "138",
          "adult_weight_kg": 8,
          "cups": "1+3/8"
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "110",
          "adult_weight_kg": 8,
          "cups": "1+1/8"
        },
        {
          "age_years": "0.92",
          "daily_dry_g": null,
          "adult_weight_kg": 8,
          "note": "更換法國鬥牛成犬專用乾糧"
        },
        {
          "age_years": "1",
          "daily_dry_g": null,
          "adult_weight_kg": 8,
          "note": "更換法國鬥牛成犬專用乾糧"
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "144",
          "adult_weight_kg": 10,
          "cups": "1+4/8"
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "169",
          "adult_weight_kg": 10,
          "cups": "1+6/8"
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "180",
          "adult_weight_kg": 10,
          "cups": "1+7/8"
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "183",
          "adult_weight_kg": 10,
          "cups": "1+7/8"
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "182",
          "adult_weight_kg": 10,
          "cups": "1+7/8"
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "165",
          "adult_weight_kg": 10,
          "cups": "1+5/8"
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "131",
          "adult_weight_kg": 10,
          "cups": "1+3/8"
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "129",
          "adult_weight_kg": 10,
          "cups": "1+2/8"
        },
        {
          "age_years": "1",
          "daily_dry_g": null,
          "adult_weight_kg": 10,
          "note": "更換法國鬥牛成犬專用乾糧"
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "182",
          "adult_weight_kg": 14,
          "cups": "1+7/8"
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "215",
          "adult_weight_kg": 14,
          "cups": "2+1/8"
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "230",
          "adult_weight_kg": 14,
          "cups": "2+3/8"
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "235",
          "adult_weight_kg": 14,
          "cups": "2+3/8"
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "234",
          "adult_weight_kg": 14,
          "cups": "2+3/8"
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "217",
          "adult_weight_kg": 14,
          "cups": "2+2/8"
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "185",
          "adult_weight_kg": 14,
          "cups": "1+7/8"
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "166",
          "adult_weight_kg": 14,
          "cups": "1+6/8"
        },
        {
          "age_years": "1",
          "daily_dry_g": null,
          "adult_weight_kg": 14,
          "note": "更換法國鬥牛成犬專用乾糧"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "adult_weight_kg": "8-14"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "84866aeb-be54-4168-b5f1-3d7ff56c6760",
    "min_age_months": 4,
    "max_age_months": 12,
    "age_description": "4-12個月幼貓適用",
    "recommended_wet_code": "K36W",
    "features": "專為4-12個月幼貓成長階段設計，包含維他命C、維他命E及DHA，助於骨骼、消化系統與免疫力的健康發展。",
    "feeding_guide": {
      "dry_only": [
        {
          "age_years": "0.1-0.2",
          "daily_dry_g": "29-49",
          "weight_kg_range": "0.4-1"
        },
        {
          "age_years": "0.25-0.33",
          "daily_dry_g": "61-67",
          "weight_kg_range": "1.3-2"
        },
        {
          "age_years": "0.4-0.5",
          "daily_dry_g": "70-67",
          "weight_kg_range": "2.3-2.9"
        },
        {
          "age_years": "0.6-1",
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
    }
  },
  {
    "id": "2823dc18-8df0-4527-a3e2-704a43c4f522",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "10月齡以上迷你雪納瑞成犬適用",
    "recommended_wet_code": null,
    "features": "精確礦物質比例，幫助雪納瑞泌尿系統保健。理想含量的特殊胺基酸，維持毛色自然亮澤。配方有助維持理想體重。雪納瑞成犬專屬顆粒設計，可管理牙垢形成的機率。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 4,
          "activity": "輕度",
          "daily_dry_g": "74",
          "cups": "7/8"
        },
        {
          "weight_kg": 4,
          "activity": "中度",
          "daily_dry_g": "86",
          "cups": "1"
        },
        {
          "weight_kg": 4,
          "activity": "重度",
          "daily_dry_g": "98",
          "cups": "1+1/8"
        },
        {
          "weight_kg": 5,
          "activity": "輕度",
          "daily_dry_g": "88",
          "cups": "1"
        },
        {
          "weight_kg": 5,
          "activity": "中度",
          "daily_dry_g": "102",
          "cups": "1+1/8"
        },
        {
          "weight_kg": 5,
          "activity": "重度",
          "daily_dry_g": "115",
          "cups": "1+2/8"
        },
        {
          "weight_kg": 6,
          "activity": "輕度",
          "daily_dry_g": "101",
          "cups": "1+1/8"
        },
        {
          "weight_kg": 6,
          "activity": "中度",
          "daily_dry_g": "116",
          "cups": "1+2/8"
        },
        {
          "weight_kg": 6,
          "activity": "重度",
          "daily_dry_g": "132",
          "cups": "1+4/8"
        },
        {
          "weight_kg": 7,
          "activity": "輕度",
          "daily_dry_g": "113",
          "cups": "1+2/8"
        },
        {
          "weight_kg": 7,
          "activity": "中度",
          "daily_dry_g": "131",
          "cups": "1+4/8"
        },
        {
          "weight_kg": 7,
          "activity": "重度",
          "daily_dry_g": "148",
          "cups": "1+5/8"
        },
        {
          "weight_kg": 8,
          "activity": "輕度",
          "daily_dry_g": "125",
          "cups": "1+3/8"
        },
        {
          "weight_kg": 8,
          "activity": "中度",
          "daily_dry_g": "144",
          "cups": "1+5/8"
        },
        {
          "weight_kg": 8,
          "activity": "重度",
          "daily_dry_g": "164",
          "cups": "1+7/8"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "4-8"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "3564ddaa-7400-426a-8002-50f387087748",
    "min_age_months": 2,
    "max_age_months": 10,
    "age_description": "2至10個月、預期成犬體重10公斤以下、主要生活在室內的小型幼犬。11個月時，預期成犬2公斤與6公斤者轉換室內成犬糧；預期成犬10公斤者仍列有餵食量。",
    "recommended_wet_code": "MNPW",
    "features": "MNINP 小型室內幼犬專用乾糧，針對小型室內幼犬需求設計，富含易消化成分與適量能量，另有益生元支持幼犬消化健康，建議搭配小型幼犬主食濕糧補充水分，支持愛犬成長發育，打造活力健康的室內生活。",
    "feeding_guide": {
      "note": "台灣產品頁未刊出克數表。克數取自同一型號的新加坡官網，該頁寫明2至10個月。",
      "dry_only": [
        {
          "age_years": "0.17",
          "daily_dry_g": "51",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "56",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "58",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "58",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "50",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "42",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "41",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "41",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "41",
          "adult_weight_kg": 2
        },
        {
          "age_years": "0.92",
          "daily_dry_g": null,
          "adult_weight_kg": 2,
          "note": "轉換小型室內成犬糧"
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "107",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "124",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "130",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "131",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "130",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "118",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "105",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "94",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "93",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.92",
          "daily_dry_g": null,
          "adult_weight_kg": 6,
          "note": "轉換小型室內成犬糧"
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "152",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "179",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "190",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "193",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "192",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "174",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "156",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "139",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "138",
          "adult_weight_kg": 10
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "136",
          "adult_weight_kg": 10
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "台灣頁建議搭配小型幼犬主食濕糧，但未列出乾濕換餵克數",
            "daily_dry_g": null,
            "adult_weight_kg": "2-10"
          }
        ],
        "wet_product_name": "法國皇家小型幼犬主食濕糧 (MNPW 85g)",
        "wet_packs_per_day": null
      }
    }
  },
  {
    "id": "638a2c4a-a170-45f8-ad04-ce66516ecd97",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "1歲以上法國鬥牛成犬適用",
    "recommended_wet_code": null,
    "features": "理想蛋白質含量維持肌肉質量。專業配方幫助維持皮膚屏障功能。幫助腸道健康，降低便臭。為法國鬥牛成犬量身訂製顆粒設計。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 8,
          "activity": "輕度",
          "daily_dry_g": "112",
          "cups": "1+3/8"
        },
        {
          "weight_kg": 8,
          "activity": "中度",
          "daily_dry_g": "130",
          "cups": "1+4/8"
        },
        {
          "weight_kg": 8,
          "activity": "重度",
          "daily_dry_g": "147",
          "cups": "1+6/8"
        },
        {
          "weight_kg": 9,
          "activity": "輕度",
          "daily_dry_g": "122",
          "cups": "1+4/8"
        },
        {
          "weight_kg": 9,
          "activity": "中度",
          "daily_dry_g": "142",
          "cups": "1+6/8"
        },
        {
          "weight_kg": 9,
          "activity": "重度",
          "daily_dry_g": "161",
          "cups": "1+7/8"
        },
        {
          "weight_kg": 10,
          "activity": "輕度",
          "daily_dry_g": "132",
          "cups": "1+5/8"
        },
        {
          "weight_kg": 10,
          "activity": "中度",
          "daily_dry_g": "153",
          "cups": "1+7/8"
        },
        {
          "weight_kg": 10,
          "activity": "重度",
          "daily_dry_g": "174",
          "cups": "2+1/8"
        },
        {
          "weight_kg": 11,
          "activity": "輕度",
          "daily_dry_g": "142",
          "cups": "1+6/8"
        },
        {
          "weight_kg": 11,
          "activity": "中度",
          "daily_dry_g": "165",
          "cups": "2"
        },
        {
          "weight_kg": 11,
          "activity": "重度",
          "daily_dry_g": "187",
          "cups": "2+2/8"
        },
        {
          "weight_kg": 12,
          "activity": "輕度",
          "daily_dry_g": "152",
          "cups": "1+6/8"
        },
        {
          "weight_kg": 12,
          "activity": "中度",
          "daily_dry_g": "176",
          "cups": "2+1/8"
        },
        {
          "weight_kg": 12,
          "activity": "重度",
          "daily_dry_g": "200",
          "cups": "2+3/8"
        },
        {
          "weight_kg": 14,
          "activity": "輕度",
          "daily_dry_g": "170",
          "cups": "2"
        },
        {
          "weight_kg": 14,
          "activity": "中度",
          "daily_dry_g": "197",
          "cups": "2+3/8"
        },
        {
          "weight_kg": 14,
          "activity": "重度",
          "daily_dry_g": "224",
          "cups": "2+5/8"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "8-14"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "7ac32a2e-7892-4894-b147-ec4c3f64dd06",
    "min_age_months": 96,
    "max_age_months": null,
    "age_description": "犬齡8歲以上，體重10公斤及以下",
    "recommended_wet_code": null,
    "features": "加強適口性：獨特香氣滿足食慾。合宜卡路里含量滿足小型熟齡犬的特定能量需求，有助犬保持理想體重。均衡的營養素有助保持骨骼健康。綜合維生素複合物有助保持活力。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 2,
          "activity": "輕度",
          "daily_dry_g": "41"
        },
        {
          "weight_kg": 2,
          "activity": "中度",
          "daily_dry_g": "47"
        },
        {
          "weight_kg": 2,
          "activity": "重度",
          "daily_dry_g": "54"
        },
        {
          "weight_kg": 4,
          "activity": "輕度",
          "daily_dry_g": "68"
        },
        {
          "weight_kg": 4,
          "activity": "中度",
          "daily_dry_g": "79"
        },
        {
          "weight_kg": 4,
          "activity": "重度",
          "daily_dry_g": "90"
        },
        {
          "weight_kg": 6,
          "activity": "輕度",
          "daily_dry_g": "93"
        },
        {
          "weight_kg": 6,
          "activity": "中度",
          "daily_dry_g": "107"
        },
        {
          "weight_kg": 6,
          "activity": "重度",
          "daily_dry_g": "122"
        },
        {
          "weight_kg": 8,
          "activity": "輕度",
          "daily_dry_g": "115"
        },
        {
          "weight_kg": 8,
          "activity": "中度",
          "daily_dry_g": "133"
        },
        {
          "weight_kg": 8,
          "activity": "重度",
          "daily_dry_g": "152"
        },
        {
          "weight_kg": 10,
          "activity": "輕度",
          "daily_dry_g": "136"
        },
        {
          "weight_kg": 10,
          "activity": "中度",
          "daily_dry_g": "158"
        },
        {
          "weight_kg": 10,
          "activity": "重度",
          "daily_dry_g": "179"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "2-10"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "0ca1b514-f752-48e5-936c-13bcf426e941",
    "min_age_months": 15,
    "max_age_months": null,
    "age_description": "犬齡15個月以上，體重26-44公斤",
    "recommended_wet_code": null,
    "features": "顆粒大小合宜：適合鼓勵咀嚼。高消化率蛋白質及均衡纖維，有助於維持消化健康。礦物質和營養素組合幫助維持大型犬骨骼關節健康。含綜合維生素和高消化率的營養素，有助於最佳吸收。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 26,
          "activity": "輕度",
          "daily_dry_g": "278"
        },
        {
          "weight_kg": 26,
          "activity": "中度",
          "daily_dry_g": "322"
        },
        {
          "weight_kg": 26,
          "activity": "重度",
          "daily_dry_g": "366"
        },
        {
          "weight_kg": 30,
          "activity": "輕度",
          "daily_dry_g": "310"
        },
        {
          "weight_kg": 30,
          "activity": "中度",
          "daily_dry_g": "358"
        },
        {
          "weight_kg": 30,
          "activity": "重度",
          "daily_dry_g": "407"
        },
        {
          "weight_kg": 35,
          "activity": "輕度",
          "daily_dry_g": "347"
        },
        {
          "weight_kg": 35,
          "activity": "中度",
          "daily_dry_g": "402"
        },
        {
          "weight_kg": 35,
          "activity": "重度",
          "daily_dry_g": "457"
        },
        {
          "weight_kg": 40,
          "activity": "輕度",
          "daily_dry_g": "384"
        },
        {
          "weight_kg": 40,
          "activity": "中度",
          "daily_dry_g": "445"
        },
        {
          "weight_kg": 40,
          "activity": "重度",
          "daily_dry_g": "505"
        },
        {
          "weight_kg": 44,
          "activity": "輕度",
          "daily_dry_g": "413"
        },
        {
          "weight_kg": 44,
          "activity": "中度",
          "daily_dry_g": "478"
        },
        {
          "weight_kg": 44,
          "activity": "重度",
          "daily_dry_g": "543"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "26-44"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "35985377-6ec0-47f7-926a-0d464f3de4fc",
    "min_age_months": 2,
    "max_age_months": 12,
    "age_description": "2-12個月幼犬適用",
    "recommended_wet_code": null,
    "features": "貴賓幼犬專用飼料，根據貴賓犬品種需求打造，專屬顆粒設計，方便幼犬咀嚼吞嚥。富含EPA-DHA和蛋白質幫助貴賓幼犬毛髮亮麗健康，精準營養維持天然免疫力，維護腸道菌叢生態，支持腸胃健康，讓您的愛犬安心成長。",
    "feeding_guide": {
      "dry_only": [
        {
          "age_years": "0.17",
          "daily_dry_g": "64",
          "adult_weight_kg": 3
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "72",
          "adult_weight_kg": 3
        },
        {
          "age_years": "0.33-0.42",
          "daily_dry_g": "76",
          "adult_weight_kg": 3
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "69",
          "adult_weight_kg": 3
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "62",
          "adult_weight_kg": 3
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "55",
          "adult_weight_kg": 3
        },
        {
          "age_years": "0.75-0.83",
          "daily_dry_g": "54",
          "adult_weight_kg": 3
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "104",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "120",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.33-0.5",
          "daily_dry_g": "126-127",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "114",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "102",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.75-0.83",
          "daily_dry_g": "91-90",
          "adult_weight_kg": 6
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "167",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "197",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "210",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "214",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "213",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "193",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "173",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.75-0.83",
          "daily_dry_g": "154-153",
          "adult_weight_kg": 12
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據（11個月後請更換貴賓成犬專用乾糧）",
            "daily_dry_g": null,
            "adult_weight_kg": "3-12"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "24756dd9-1620-4b02-84c2-fccacbf9411a",
    "min_age_months": 144,
    "max_age_months": null,
    "age_description": "犬齡12歲以上，體重4公斤及以下",
    "recommended_wet_code": null,
    "features": "XSA+12迷你型老犬飼料，專為12歲以上、體重4公斤以下的超小型老犬設計，富含EPA、DHA與綜合維生素，助於維持免疫系統，鈣離子螯合物助於維持牙齒健康，讓愛犬持續擁有活力與健康生活。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 1,
          "activity": "輕度",
          "daily_dry_g": "24"
        },
        {
          "weight_kg": 1,
          "activity": "中度",
          "daily_dry_g": "28"
        },
        {
          "weight_kg": 1,
          "activity": "重度",
          "daily_dry_g": "32"
        },
        {
          "weight_kg": 2,
          "activity": "輕度",
          "daily_dry_g": "40"
        },
        {
          "weight_kg": 2,
          "activity": "中度",
          "daily_dry_g": "47"
        },
        {
          "weight_kg": 2,
          "activity": "重度",
          "daily_dry_g": "53"
        },
        {
          "weight_kg": 2.5,
          "activity": "輕度",
          "daily_dry_g": "48"
        },
        {
          "weight_kg": 2.5,
          "activity": "中度",
          "daily_dry_g": "55"
        },
        {
          "weight_kg": 2.5,
          "activity": "重度",
          "daily_dry_g": "63"
        },
        {
          "weight_kg": 3,
          "activity": "輕度",
          "daily_dry_g": "55"
        },
        {
          "weight_kg": 3,
          "activity": "中度",
          "daily_dry_g": "63"
        },
        {
          "weight_kg": 3,
          "activity": "重度",
          "daily_dry_g": "72"
        },
        {
          "weight_kg": 4,
          "activity": "輕度",
          "daily_dry_g": "68"
        },
        {
          "weight_kg": 4,
          "activity": "中度",
          "daily_dry_g": "79"
        },
        {
          "weight_kg": 4,
          "activity": "重度",
          "daily_dry_g": "89"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "1-4"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "0f14911c-f4e1-4494-b85d-c1211fb8b31d",
    "min_age_months": 12,
    "max_age_months": null,
    "age_description": "犬齡1歲以上，體重11-25公斤",
    "recommended_wet_code": null,
    "features": "顆粒大小合宜：適合鼓勵咀嚼。合宜的優質蛋白質含量，有助維持肌肉量。維生素C、E和益生元，有助維護犬的自身免疫力。含綜合維生素和高消化率的營養素，有助於最佳吸收。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 11,
          "activity": "輕度",
          "daily_dry_g": "150"
        },
        {
          "weight_kg": 11,
          "activity": "中度",
          "daily_dry_g": "173"
        },
        {
          "weight_kg": 11,
          "activity": "重度",
          "daily_dry_g": "197"
        },
        {
          "weight_kg": 14,
          "activity": "輕度",
          "daily_dry_g": "179"
        },
        {
          "weight_kg": 14,
          "activity": "中度",
          "daily_dry_g": "208"
        },
        {
          "weight_kg": 14,
          "activity": "重度",
          "daily_dry_g": "236"
        },
        {
          "weight_kg": 16,
          "activity": "輕度",
          "daily_dry_g": "198"
        },
        {
          "weight_kg": 16,
          "activity": "中度",
          "daily_dry_g": "230"
        },
        {
          "weight_kg": 16,
          "activity": "重度",
          "daily_dry_g": "261"
        },
        {
          "weight_kg": 20,
          "activity": "輕度",
          "daily_dry_g": "234"
        },
        {
          "weight_kg": 20,
          "activity": "中度",
          "daily_dry_g": "271"
        },
        {
          "weight_kg": 20,
          "activity": "重度",
          "daily_dry_g": "309"
        },
        {
          "weight_kg": 25,
          "activity": "輕度",
          "daily_dry_g": "277"
        },
        {
          "weight_kg": 25,
          "activity": "中度",
          "daily_dry_g": "321"
        },
        {
          "weight_kg": 25,
          "activity": "重度",
          "daily_dry_g": "365"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "11-25"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "165560c4-d8c1-4d7a-8413-14dd23975863",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "10月齡以上柴犬成犬適用",
    "recommended_wet_code": null,
    "features": "柴犬成犬專用飼料，專為10個月以上柴犬設計，量身訂製飼料形狀、大小、質地，符合柴犬的咀嚼習慣。精準營養針對柴犬腸胃健康需求，支持愛犬的腸胃保健。同時富含EPA/DHA等營養素，幫助皮膚毛髮健康亮麗。",
    "feeding_guide": {
      "dry_only": [
        {
          "cups": "7/8",
          "activity": "輕度",
          "weight_kg": 4,
          "daily_dry_g": "83"
        },
        {
          "cups": "1",
          "activity": "重度",
          "weight_kg": 4,
          "daily_dry_g": "94"
        },
        {
          "cups": "1+1/8",
          "activity": "輕度",
          "weight_kg": 5,
          "daily_dry_g": "98"
        },
        {
          "cups": "1+2/8",
          "activity": "重度",
          "weight_kg": 5,
          "daily_dry_g": "111"
        },
        {
          "cups": "1+2/8",
          "activity": "輕度",
          "weight_kg": 6,
          "daily_dry_g": "112"
        },
        {
          "cups": "1+3/8",
          "activity": "重度",
          "weight_kg": 6,
          "daily_dry_g": "127"
        },
        {
          "cups": "1+3/8",
          "activity": "輕度",
          "weight_kg": 7,
          "daily_dry_g": "126"
        },
        {
          "cups": "1+5/8",
          "activity": "重度",
          "weight_kg": 7,
          "daily_dry_g": "143"
        },
        {
          "cups": "1+5/8",
          "activity": "輕度",
          "weight_kg": 9,
          "daily_dry_g": "152"
        },
        {
          "cups": "2",
          "activity": "重度",
          "weight_kg": 9,
          "daily_dry_g": "173"
        },
        {
          "cups": "1+7/8",
          "activity": "輕度",
          "weight_kg": 10,
          "daily_dry_g": "164"
        },
        {
          "cups": "2+1/8",
          "activity": "重度",
          "weight_kg": 10,
          "daily_dry_g": "187"
        },
        {
          "cups": "2",
          "activity": "輕度",
          "weight_kg": 11,
          "daily_dry_g": "177"
        },
        {
          "cups": "2+2/8",
          "activity": "重度",
          "weight_kg": 11,
          "daily_dry_g": "201"
        },
        {
          "cups": "2+1/8",
          "activity": "輕度",
          "weight_kg": 12,
          "daily_dry_g": "188"
        },
        {
          "cups": "2+3/8",
          "activity": "重度",
          "weight_kg": 12,
          "daily_dry_g": "214"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "4-12"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "2c60cb51-c518-495d-b9e4-7f2f2a404672",
    "min_age_months": 96,
    "max_age_months": null,
    "age_description": "8歲以上，成犬體重10公斤以下",
    "recommended_wet_code": null,
    "features": "MNINA+8小型室內熟齡犬乾糧，專為8歲以上、成犬體重10公斤以下的室內小型犬設計，富含抗氧化物複合配方，維持老犬元氣活力，亦可維護腸道機能、減少糞便異味，滿足老年犬的特殊需求。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 2,
          "activity": "輕度",
          "daily_dry_g": "42",
          "cups": "4/8"
        },
        {
          "weight_kg": 2,
          "activity": "中度",
          "daily_dry_g": "48",
          "cups": "4/8"
        },
        {
          "weight_kg": 2,
          "activity": "重度",
          "daily_dry_g": "55",
          "cups": "5/8"
        },
        {
          "weight_kg": 3,
          "activity": "輕度",
          "daily_dry_g": "57",
          "cups": "5/8"
        },
        {
          "weight_kg": 3,
          "activity": "中度",
          "daily_dry_g": "65",
          "cups": "6/8"
        },
        {
          "weight_kg": 3,
          "activity": "重度",
          "daily_dry_g": "74",
          "cups": "7/8"
        },
        {
          "weight_kg": 4,
          "activity": "輕度",
          "daily_dry_g": "70",
          "cups": "6/8"
        },
        {
          "weight_kg": 4,
          "activity": "中度",
          "daily_dry_g": "81",
          "cups": "1"
        },
        {
          "weight_kg": 4,
          "activity": "重度",
          "daily_dry_g": "92",
          "cups": "1+1/8"
        },
        {
          "weight_kg": 5,
          "activity": "輕度",
          "daily_dry_g": "83",
          "cups": "1"
        },
        {
          "weight_kg": 5,
          "activity": "中度",
          "daily_dry_g": "96",
          "cups": "1+1/8"
        },
        {
          "weight_kg": 5,
          "activity": "重度",
          "daily_dry_g": "109",
          "cups": "1+2/8"
        },
        {
          "weight_kg": 7,
          "activity": "輕度",
          "daily_dry_g": "107",
          "cups": "1+2/8"
        },
        {
          "weight_kg": 7,
          "activity": "中度",
          "daily_dry_g": "124",
          "cups": "1+3/8"
        },
        {
          "weight_kg": 7,
          "activity": "重度",
          "daily_dry_g": "140",
          "cups": "1+5/8"
        },
        {
          "weight_kg": 8,
          "activity": "輕度",
          "daily_dry_g": "118",
          "cups": "1+3/8"
        },
        {
          "weight_kg": 8,
          "activity": "中度",
          "daily_dry_g": "137",
          "cups": "1+5/8"
        },
        {
          "weight_kg": 8,
          "activity": "重度",
          "daily_dry_g": "155",
          "cups": "1+6/8"
        },
        {
          "weight_kg": 9,
          "activity": "輕度",
          "daily_dry_g": "129",
          "cups": "1+4/8"
        },
        {
          "weight_kg": 9,
          "activity": "中度",
          "daily_dry_g": "149",
          "cups": "1+6/8"
        },
        {
          "weight_kg": 9,
          "activity": "重度",
          "daily_dry_g": "170",
          "cups": "2"
        },
        {
          "weight_kg": 10,
          "activity": "輕度",
          "daily_dry_g": "140",
          "cups": "1+5/8"
        },
        {
          "weight_kg": 10,
          "activity": "中度",
          "daily_dry_g": "162",
          "cups": "1+7/8"
        },
        {
          "weight_kg": 10,
          "activity": "重度",
          "daily_dry_g": "184",
          "cups": "2+1/8"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "2-10"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "464572a5-084e-455f-9a04-0a47cc804ec1",
    "min_age_months": 2,
    "max_age_months": 15,
    "age_description": "2至15個月、預期成犬體重26-44公斤的大型幼犬",
    "recommended_wet_code": null,
    "features": "大型幼犬乾糧，適合成犬體重26-44公斤的大型幼犬，提供豐富易消化的蛋白質及均衡營養，有助維持免疫系統、支持骨骼和肌肉健康發育。富含DHA與益生元，為健康成長提供全面保障。",
    "feeding_guide": {
      "note": "台灣產品頁未刊出克數表。克數取自同一型號的印度官網，該表沒有7、9、11、13個月。其他地區官網克數略有不同。",
      "dry_only": [
        {
          "age_years": "0.17",
          "daily_dry_g": "264",
          "adult_weight_kg": 26
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "326",
          "adult_weight_kg": 26
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "354",
          "adult_weight_kg": 26
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "380",
          "adult_weight_kg": 26
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "404",
          "adult_weight_kg": 26
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "374",
          "adult_weight_kg": 26
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "318",
          "adult_weight_kg": 26
        },
        {
          "age_years": "1",
          "daily_dry_g": "287",
          "adult_weight_kg": 26
        },
        {
          "age_years": "1.17",
          "daily_dry_g": "285",
          "adult_weight_kg": 26
        },
        {
          "age_years": "1.25",
          "daily_dry_g": "285",
          "adult_weight_kg": 26
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "273",
          "adult_weight_kg": 30
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "343",
          "adult_weight_kg": 30
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "374",
          "adult_weight_kg": 30
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "413",
          "adult_weight_kg": 30
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "449",
          "adult_weight_kg": 30
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "418",
          "adult_weight_kg": 30
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "355",
          "adult_weight_kg": 30
        },
        {
          "age_years": "1",
          "daily_dry_g": "320",
          "adult_weight_kg": 30
        },
        {
          "age_years": "1.17",
          "daily_dry_g": "318",
          "adult_weight_kg": 30
        },
        {
          "age_years": "1.25",
          "daily_dry_g": "318",
          "adult_weight_kg": 30
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "285",
          "adult_weight_kg": 35
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "364",
          "adult_weight_kg": 35
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "399",
          "adult_weight_kg": 35
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "453",
          "adult_weight_kg": 35
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "504",
          "adult_weight_kg": 35
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "470",
          "adult_weight_kg": 35
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "401",
          "adult_weight_kg": 35
        },
        {
          "age_years": "1",
          "daily_dry_g": "362",
          "adult_weight_kg": 35
        },
        {
          "age_years": "1.17",
          "daily_dry_g": "357",
          "adult_weight_kg": 35
        },
        {
          "age_years": "1.25",
          "daily_dry_g": "357",
          "adult_weight_kg": 35
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "297",
          "adult_weight_kg": 40
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "386",
          "adult_weight_kg": 40
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "424",
          "adult_weight_kg": 40
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "494",
          "adult_weight_kg": 40
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "556",
          "adult_weight_kg": 40
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "523",
          "adult_weight_kg": 40
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "457",
          "adult_weight_kg": 40
        },
        {
          "age_years": "1",
          "daily_dry_g": "401",
          "adult_weight_kg": 40
        },
        {
          "age_years": "1.17",
          "daily_dry_g": "394",
          "adult_weight_kg": 40
        },
        {
          "age_years": "1.25",
          "daily_dry_g": "394",
          "adult_weight_kg": 40
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "307",
          "adult_weight_kg": 44
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "403",
          "adult_weight_kg": 44
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "444",
          "adult_weight_kg": 44
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "526",
          "adult_weight_kg": 44
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "597",
          "adult_weight_kg": 44
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "595",
          "adult_weight_kg": 44
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "519",
          "adult_weight_kg": 44
        },
        {
          "age_years": "1",
          "daily_dry_g": "432",
          "adult_weight_kg": 44
        },
        {
          "age_years": "1.17",
          "daily_dry_g": "425",
          "adult_weight_kg": 44
        },
        {
          "age_years": "1.25",
          "daily_dry_g": "425",
          "adult_weight_kg": 44
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此處採用的官網克數表沒有乾溼換餵數據",
            "daily_dry_g": null,
            "adult_weight_kg": "26-44"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "87ee4100-737d-4a32-b3a0-db877b734563",
    "min_age_months": 120,
    "max_age_months": null,
    "age_description": "犬齡10歲以上，體重11-25公斤",
    "recommended_wet_code": null,
    "features": "M+10 中型老犬乾糧，專為10歲以上、體重11-25公斤的中型犬設計，含維生素C、E和益生元，助於維護老犬的自身免疫力，合宜的優質蛋白質含量，有助維持肌肉量，滿足老年犬特殊需求。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 11,
          "activity": "輕度",
          "daily_dry_g": "148"
        },
        {
          "weight_kg": 11,
          "activity": "中度",
          "daily_dry_g": "172"
        },
        {
          "weight_kg": 11,
          "activity": "重度",
          "daily_dry_g": "195"
        },
        {
          "weight_kg": 14,
          "activity": "輕度",
          "daily_dry_g": "178"
        },
        {
          "weight_kg": 14,
          "activity": "中度",
          "daily_dry_g": "206"
        },
        {
          "weight_kg": 14,
          "activity": "重度",
          "daily_dry_g": "234"
        },
        {
          "weight_kg": 16,
          "activity": "輕度",
          "daily_dry_g": "196"
        },
        {
          "weight_kg": 16,
          "activity": "中度",
          "daily_dry_g": "227"
        },
        {
          "weight_kg": 16,
          "activity": "重度",
          "daily_dry_g": "258"
        },
        {
          "weight_kg": 20,
          "activity": "輕度",
          "daily_dry_g": "232"
        },
        {
          "weight_kg": 20,
          "activity": "中度",
          "daily_dry_g": "269"
        },
        {
          "weight_kg": 20,
          "activity": "重度",
          "daily_dry_g": "306"
        },
        {
          "weight_kg": 25,
          "activity": "輕度",
          "daily_dry_g": "275"
        },
        {
          "weight_kg": 25,
          "activity": "中度",
          "daily_dry_g": "318"
        },
        {
          "weight_kg": 25,
          "activity": "重度",
          "daily_dry_g": "361"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "11-25"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "bf454849-1d09-4f04-8748-68a8c4279e2f",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "10月齡以上小型成犬適用（成犬體重10公斤以下）",
    "recommended_wet_code": null,
    "features": "DGMN 腸胃保健小型成犬乾糧，專為10公斤以下消化敏感的小型犬設計，使用高消化性蛋白質、益生元及植物纖維，平衡腸道菌叢，維持良好消化系統健康與理想糞便品質。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 1,
          "activity": "輕度",
          "daily_dry_g": "22",
          "cups": "1/8"
        },
        {
          "weight_kg": 1,
          "activity": "中度",
          "daily_dry_g": "26",
          "cups": "2/8"
        },
        {
          "weight_kg": 1,
          "activity": "重度",
          "daily_dry_g": "29",
          "cups": "2/8"
        },
        {
          "weight_kg": 3,
          "activity": "輕度",
          "daily_dry_g": "51",
          "cups": "3/8"
        },
        {
          "weight_kg": 3,
          "activity": "中度",
          "daily_dry_g": "59",
          "cups": "4/8"
        },
        {
          "weight_kg": 3,
          "activity": "重度",
          "daily_dry_g": "67",
          "cups": "4/8"
        },
        {
          "weight_kg": 6,
          "activity": "輕度",
          "daily_dry_g": "86",
          "cups": "6/8"
        },
        {
          "weight_kg": 6,
          "activity": "中度",
          "daily_dry_g": "99",
          "cups": "7/8"
        },
        {
          "weight_kg": 6,
          "activity": "重度",
          "daily_dry_g": "113",
          "cups": "1"
        },
        {
          "weight_kg": 10,
          "activity": "輕度",
          "daily_dry_g": "125",
          "cups": "1"
        },
        {
          "weight_kg": 10,
          "activity": "中度",
          "daily_dry_g": "145",
          "cups": "1+2/8"
        },
        {
          "weight_kg": 10,
          "activity": "重度",
          "daily_dry_g": "165",
          "cups": "1+3/8"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "1-10"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "ca0fbdec-e355-422a-bc9c-b1967439b509",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "10月齡以上小型成犬適用（成犬體重10公斤以下）",
    "recommended_wet_code": null,
    "features": "飼餵證實88%達到更健康體重。高蛋白質、低脂配方，維持肌肉量。添加左旋肉鹼，幫助脂肪代謝。以理想的比例添加多種纖維提升飽足感。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 1,
          "activity": "輕度",
          "daily_dry_g": "23",
          "cups": "2/8"
        },
        {
          "weight_kg": 1,
          "activity": "中度",
          "daily_dry_g": "30",
          "cups": "3/8"
        },
        {
          "weight_kg": 1,
          "activity": "重度",
          "daily_dry_g": "34",
          "cups": "3/8"
        },
        {
          "weight_kg": 3,
          "activity": "輕度",
          "daily_dry_g": "53",
          "cups": "5/8"
        },
        {
          "weight_kg": 3,
          "activity": "中度",
          "daily_dry_g": "68",
          "cups": "7/8"
        },
        {
          "weight_kg": 3,
          "activity": "重度",
          "daily_dry_g": "79",
          "cups": "1"
        },
        {
          "weight_kg": 6,
          "activity": "輕度",
          "daily_dry_g": "89",
          "cups": "1+1/8"
        },
        {
          "weight_kg": 6,
          "activity": "中度",
          "daily_dry_g": "114",
          "cups": "1+4/8"
        },
        {
          "weight_kg": 6,
          "activity": "重度",
          "daily_dry_g": "132",
          "cups": "1+5/8"
        },
        {
          "weight_kg": 10,
          "activity": "輕度",
          "daily_dry_g": "130",
          "cups": "1+5/8"
        },
        {
          "weight_kg": 10,
          "activity": "中度",
          "daily_dry_g": "167",
          "cups": "2+1/8"
        },
        {
          "weight_kg": 10,
          "activity": "重度",
          "daily_dry_g": "194",
          "cups": "2+4/8"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "weight_kg": 1,
            "activity": "輕度",
            "daily_dry_g": "14",
            "cups": "1/8"
          },
          {
            "weight_kg": 1,
            "activity": "中度",
            "daily_dry_g": "20",
            "cups": "2/8"
          },
          {
            "weight_kg": 1,
            "activity": "重度",
            "daily_dry_g": "25",
            "cups": "3/8"
          },
          {
            "weight_kg": 3,
            "activity": "輕度",
            "daily_dry_g": "34",
            "cups": "3/8"
          },
          {
            "weight_kg": 3,
            "activity": "中度",
            "daily_dry_g": "49",
            "cups": "5/8"
          },
          {
            "weight_kg": 3,
            "activity": "重度",
            "daily_dry_g": "60",
            "cups": "6/8"
          },
          {
            "weight_kg": 6,
            "activity": "輕度",
            "daily_dry_g": "70",
            "cups": "7/8"
          },
          {
            "weight_kg": 6,
            "activity": "中度",
            "daily_dry_g": "95",
            "cups": "1+2/8"
          },
          {
            "weight_kg": 6,
            "activity": "重度",
            "daily_dry_g": "114",
            "cups": "1+3/8"
          },
          {
            "weight_kg": 10,
            "activity": "輕度",
            "daily_dry_g": "112",
            "cups": "1+3/8"
          },
          {
            "weight_kg": 10,
            "activity": "中度",
            "daily_dry_g": "149",
            "cups": "1+7/8"
          },
          {
            "weight_kg": 10,
            "activity": "重度",
            "daily_dry_g": "175",
            "cups": "2+2/8"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0.5,
        "note": "官方表只寫搭配濕糧1/2包，沒有寫濕糧型號。"
      }
    }
  },
  {
    "id": "ccb6b09f-4206-4e6c-8df4-d5ca797ebfd5",
    "min_age_months": 10,
    "max_age_months": null,
    "age_description": "10月齡以上小型成犬適用（成犬體重10公斤以下）",
    "recommended_wet_code": null,
    "features": "實驗證明有效幫助尿液稀釋以及礦物質平衡。全新完整營養配方，專為泌尿道系統健康設計。此配方建議長期食用，維持低飽和度尿液，不利結石生成的膀胱環境。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 1,
          "activity": "輕度",
          "daily_dry_g": "25"
        },
        {
          "weight_kg": 1,
          "activity": "中度",
          "daily_dry_g": "29"
        },
        {
          "weight_kg": 1,
          "activity": "重度",
          "daily_dry_g": "33"
        },
        {
          "weight_kg": 3,
          "activity": "輕度",
          "daily_dry_g": "57"
        },
        {
          "weight_kg": 3,
          "activity": "中度",
          "daily_dry_g": "66"
        },
        {
          "weight_kg": 3,
          "activity": "重度",
          "daily_dry_g": "75"
        },
        {
          "weight_kg": 6,
          "activity": "輕度",
          "daily_dry_g": "95"
        },
        {
          "weight_kg": 6,
          "activity": "中度",
          "daily_dry_g": "110"
        },
        {
          "weight_kg": 6,
          "activity": "重度",
          "daily_dry_g": "125"
        },
        {
          "weight_kg": 10,
          "activity": "輕度",
          "daily_dry_g": "140"
        },
        {
          "weight_kg": 10,
          "activity": "中度",
          "daily_dry_g": "162"
        },
        {
          "weight_kg": 10,
          "activity": "重度",
          "daily_dry_g": "184"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "1-10"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "d3e04d6b-1e01-470b-ad46-657fd5be17c5",
    "min_age_months": 2,
    "max_age_months": 12,
    "age_description": "2至12個月、預期成犬體重11-25公斤的中型幼犬。預期成犬15公斤以上者，餵食表可延到12個月之後；25公斤者列到14個月。",
    "recommended_wet_code": null,
    "features": "中型幼犬乾糧，適合成犬體重11-25公斤的中型幼犬，幫助維護幼犬免疫力、支持骨骼發展及腸道健康。結合優質蛋白質、維生素與礦物質配方，滿足幼犬成長所需。",
    "feeding_guide": {
      "note": "台灣產品頁未刊出克數表。克數取自同一型號的英國官網。表中沒有列的月齡代表該體重應轉中型成犬糧。澳洲官網同一表克數略少1至3公克。",
      "dry_only": [
        {
          "age_years": "0.17",
          "daily_dry_g": "155",
          "adult_weight_kg": 11
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "183",
          "adult_weight_kg": 11
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "194",
          "adult_weight_kg": 11
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "198",
          "adult_weight_kg": 11
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "197",
          "adult_weight_kg": 11
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "178",
          "adult_weight_kg": 11
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "160",
          "adult_weight_kg": 11
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "143",
          "adult_weight_kg": 11
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "141",
          "adult_weight_kg": 11
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "140",
          "adult_weight_kg": 11
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "165",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "194",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "207",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "211",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "210",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "190",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "171",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "152",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "151",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "149",
          "adult_weight_kg": 12
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "184",
          "adult_weight_kg": 14
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "217",
          "adult_weight_kg": 14
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "233",
          "adult_weight_kg": 14
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "237",
          "adult_weight_kg": 14
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "237",
          "adult_weight_kg": 14
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "220",
          "adult_weight_kg": 14
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "204",
          "adult_weight_kg": 14
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "187",
          "adult_weight_kg": 14
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "170",
          "adult_weight_kg": 14
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "168",
          "adult_weight_kg": 14
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "194",
          "adult_weight_kg": 15
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "229",
          "adult_weight_kg": 15
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "246",
          "adult_weight_kg": 15
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "250",
          "adult_weight_kg": 15
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "250",
          "adult_weight_kg": 15
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "232",
          "adult_weight_kg": 15
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "216",
          "adult_weight_kg": 15
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "198",
          "adult_weight_kg": 15
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "180",
          "adult_weight_kg": 15
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "178",
          "adult_weight_kg": 15
        },
        {
          "age_years": "1",
          "daily_dry_g": "177",
          "adult_weight_kg": 15
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "202",
          "adult_weight_kg": 16
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "239",
          "adult_weight_kg": 16
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "257",
          "adult_weight_kg": 16
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "262",
          "adult_weight_kg": 16
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "262",
          "adult_weight_kg": 16
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "243",
          "adult_weight_kg": 16
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "227",
          "adult_weight_kg": 16
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "207",
          "adult_weight_kg": 16
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "188",
          "adult_weight_kg": 16
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "186",
          "adult_weight_kg": 16
        },
        {
          "age_years": "1",
          "daily_dry_g": "185",
          "adult_weight_kg": 16
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "218",
          "adult_weight_kg": 18
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "260",
          "adult_weight_kg": 18
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "280",
          "adult_weight_kg": 18
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "286",
          "adult_weight_kg": 18
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "286",
          "adult_weight_kg": 18
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "266",
          "adult_weight_kg": 18
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "248",
          "adult_weight_kg": 18
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "227",
          "adult_weight_kg": 18
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "206",
          "adult_weight_kg": 18
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "204",
          "adult_weight_kg": 18
        },
        {
          "age_years": "1",
          "daily_dry_g": "202",
          "adult_weight_kg": 18
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "234",
          "adult_weight_kg": 20
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "281",
          "adult_weight_kg": 20
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "303",
          "adult_weight_kg": 20
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "310",
          "adult_weight_kg": 20
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "311",
          "adult_weight_kg": 20
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "289",
          "adult_weight_kg": 20
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "269",
          "adult_weight_kg": 20
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "246",
          "adult_weight_kg": 20
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "224",
          "adult_weight_kg": 20
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "221",
          "adult_weight_kg": 20
        },
        {
          "age_years": "1",
          "daily_dry_g": "219",
          "adult_weight_kg": 20
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "238",
          "adult_weight_kg": 22
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "289",
          "adult_weight_kg": 22
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "312",
          "adult_weight_kg": 22
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "325",
          "adult_weight_kg": 22
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "333",
          "adult_weight_kg": 22
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "331",
          "adult_weight_kg": 22
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "300",
          "adult_weight_kg": 22
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "269",
          "adult_weight_kg": 22
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "240",
          "adult_weight_kg": 22
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "238",
          "adult_weight_kg": 22
        },
        {
          "age_years": "1",
          "daily_dry_g": "236",
          "adult_weight_kg": 22
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "243",
          "adult_weight_kg": 24
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "297",
          "adult_weight_kg": 24
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "322",
          "adult_weight_kg": 24
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "341",
          "adult_weight_kg": 24
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "356",
          "adult_weight_kg": 24
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "354",
          "adult_weight_kg": 24
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "321",
          "adult_weight_kg": 24
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "288",
          "adult_weight_kg": 24
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "257",
          "adult_weight_kg": 24
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "255",
          "adult_weight_kg": 24
        },
        {
          "age_years": "1",
          "daily_dry_g": "253",
          "adult_weight_kg": 24
        },
        {
          "age_years": "0.17",
          "daily_dry_g": "245",
          "adult_weight_kg": 25
        },
        {
          "age_years": "0.25",
          "daily_dry_g": "301",
          "adult_weight_kg": 25
        },
        {
          "age_years": "0.33",
          "daily_dry_g": "326",
          "adult_weight_kg": 25
        },
        {
          "age_years": "0.42",
          "daily_dry_g": "348",
          "adult_weight_kg": 25
        },
        {
          "age_years": "0.5",
          "daily_dry_g": "368",
          "adult_weight_kg": 25
        },
        {
          "age_years": "0.58",
          "daily_dry_g": "365",
          "adult_weight_kg": 25
        },
        {
          "age_years": "0.67",
          "daily_dry_g": "331",
          "adult_weight_kg": 25
        },
        {
          "age_years": "0.75",
          "daily_dry_g": "297",
          "adult_weight_kg": 25
        },
        {
          "age_years": "0.83",
          "daily_dry_g": "265",
          "adult_weight_kg": 25
        },
        {
          "age_years": "0.92",
          "daily_dry_g": "263",
          "adult_weight_kg": 25
        },
        {
          "age_years": "1",
          "daily_dry_g": "261",
          "adult_weight_kg": 25
        },
        {
          "age_years": "1.08",
          "daily_dry_g": "259",
          "adult_weight_kg": 25
        },
        {
          "age_years": "1.17",
          "daily_dry_g": "259",
          "adult_weight_kg": 25
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "英國官網另有140g中型幼犬濕糧每日1包的換餵表，台灣頁沒有對應濕糧型號，此處不填克數",
            "daily_dry_g": null,
            "adult_weight_kg": "11-25"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "e25b47e8-4c38-422a-aeee-b96ec710a6d0",
    "min_age_months": 96,
    "max_age_months": null,
    "age_description": "犬齡8歲以上，體重4公斤及以下",
    "recommended_wet_code": null,
    "features": "XSA+8 迷你型熟齡犬8+歲以上專用乾糧，專為8歲迷你犬設計，採用易消化蛋白與精選穀物，均衡維他命及礦物質，專為滿足初老狗狗的營養需求，促進消化吸收與免疫健康。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 1,
          "activity": "輕度",
          "daily_dry_g": "24"
        },
        {
          "weight_kg": 1,
          "activity": "中度",
          "daily_dry_g": "27"
        },
        {
          "weight_kg": 1,
          "activity": "重度",
          "daily_dry_g": "31"
        },
        {
          "weight_kg": 2,
          "activity": "輕度",
          "daily_dry_g": "40"
        },
        {
          "weight_kg": 2,
          "activity": "中度",
          "daily_dry_g": "46"
        },
        {
          "weight_kg": 2,
          "activity": "重度",
          "daily_dry_g": "52"
        },
        {
          "weight_kg": 2.5,
          "activity": "輕度",
          "daily_dry_g": "47"
        },
        {
          "weight_kg": 2.5,
          "activity": "中度",
          "daily_dry_g": "54"
        },
        {
          "weight_kg": 2.5,
          "activity": "重度",
          "daily_dry_g": "62"
        },
        {
          "weight_kg": 3,
          "activity": "輕度",
          "daily_dry_g": "54"
        },
        {
          "weight_kg": 3,
          "activity": "中度",
          "daily_dry_g": "62"
        },
        {
          "weight_kg": 3,
          "activity": "重度",
          "daily_dry_g": "71"
        },
        {
          "weight_kg": 4,
          "activity": "輕度",
          "daily_dry_g": "67"
        },
        {
          "weight_kg": 4,
          "activity": "中度",
          "daily_dry_g": "77"
        },
        {
          "weight_kg": 4,
          "activity": "重度",
          "daily_dry_g": "88"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "1-4"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  },
  {
    "id": "f4de014f-802d-4125-bc69-e5d443fec60f",
    "min_age_months": 84,
    "max_age_months": null,
    "age_description": "犬齡7歲以上，體重11-25公斤",
    "recommended_wet_code": null,
    "features": "顆粒大小合宜：適合鼓勵咀嚼。合宜的優質蛋白質含量，有助維持肌肉量。維生素C、E和益生元，有助維護犬的自身免疫力。維生素複合物有助保持活力。",
    "feeding_guide": {
      "dry_only": [
        {
          "weight_kg": 11,
          "activity": "輕度",
          "daily_dry_g": "149"
        },
        {
          "weight_kg": 11,
          "activity": "中度",
          "daily_dry_g": "173"
        },
        {
          "weight_kg": 11,
          "activity": "重度",
          "daily_dry_g": "197"
        },
        {
          "weight_kg": 14,
          "activity": "輕度",
          "daily_dry_g": "179"
        },
        {
          "weight_kg": 14,
          "activity": "中度",
          "daily_dry_g": "207"
        },
        {
          "weight_kg": 14,
          "activity": "重度",
          "daily_dry_g": "236"
        },
        {
          "weight_kg": 16,
          "activity": "輕度",
          "daily_dry_g": "198"
        },
        {
          "weight_kg": 16,
          "activity": "中度",
          "daily_dry_g": "229"
        },
        {
          "weight_kg": 16,
          "activity": "重度",
          "daily_dry_g": "260"
        },
        {
          "weight_kg": 20,
          "activity": "輕度",
          "daily_dry_g": "234"
        },
        {
          "weight_kg": 20,
          "activity": "中度",
          "daily_dry_g": "271"
        },
        {
          "weight_kg": 20,
          "activity": "重度",
          "daily_dry_g": "308"
        },
        {
          "weight_kg": 25,
          "activity": "輕度",
          "daily_dry_g": "277"
        },
        {
          "weight_kg": 25,
          "activity": "中度",
          "daily_dry_g": "320"
        },
        {
          "weight_kg": 25,
          "activity": "重度",
          "daily_dry_g": "364"
        }
      ],
      "mixed_feeding": {
        "schedule": [
          {
            "note": "此配方官方建議表無提供乾溼換餵數據",
            "daily_dry_g": null,
            "weight_kg_range": "11-25"
          }
        ],
        "wet_product_name": null,
        "wet_packs_per_day": 0
      }
    }
  }
]
$rcfill$::jsonb) as v(
  id uuid,
  min_age_months numeric,
  max_age_months numeric,
  age_description text,
  recommended_wet_code text,
  features text,
  feeding_guide jsonb
)
where p.id = v.id;

commit;
