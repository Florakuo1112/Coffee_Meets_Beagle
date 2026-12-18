import { GoogleGenAI, Type } from "npm:@google/genai";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-retry-count, traceparent, tracestate, baggage",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const MODELS = ["gemini-3.5-flash", "gemini-3.5-flash-lite"];

type CatalogProduct = {
  code: string;
  name: string;
  species: string;
  food_type: string;
  life_stage: string;
  min_age_months: number | null;
  max_age_months: number | null;
  age_description: string | null;
  recommended_wet_code: string | null;
  breed: string | null;
  features: string | null;
  packages: unknown;
  feeding_guide: unknown;
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function readNumber(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

function petAgeMonths(pet: Record<string, unknown>) {
  const years = readNumber(pet.age);
  const months = readNumber(pet.age_months);
  if (years == null && months == null) return null;
  return (years ?? 0) * 12 + (months ?? 0);
}

function petBreed(pet: Record<string, unknown>) {
  const breed = pet.breed;
  if (!breed) return "";
  if (typeof breed === "string") return breed.trim();
  if (typeof breed === "object" && breed && "zh_name" in breed) {
    return String((breed as { zh_name?: string }).zh_name ?? "").trim();
  }
  return "";
}

function normalizeBreed(value: string) {
  return value.replace(/\s+/g, "").replace(/[犬貓狗]/g, "");
}

function sharesBreedCharacter(product: string, pet: string) {
  const productChars = new Set(product);
  return [...pet].some((char) => productChars.has(char));
}

function breedMatches(productBreed: string | null, breed: string) {
  const label = (productBreed ?? "不限").trim();
  if (!label || label === "不限") return true;
  if (!breed) return label.includes("混種");
  if (breed.includes("混種")) return false;
  const product = normalizeBreed(label);
  const pet = normalizeBreed(breed);
  if (!product || !pet) return false;
  return sharesBreedCharacter(product, pet);
}

function matchesAge(product: CatalogProduct, months: number | null) {
  if (months == null) return true;
  if (product.min_age_months == null) return months >= 12;
  if (months < Number(product.min_age_months)) return false;
  if (product.max_age_months != null && months > Number(product.max_age_months)) return false;
  return true;
}

async function loadCatalog(species: string) {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const apiKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !apiKey) {
    throw new Error("缺少 SUPABASE_URL 或 Supabase API key");
  }

  const url = new URL("/rest/v1/royal_canin_products", supabaseUrl);
  url.searchParams.set(
    "select",
    "code,name,species,food_type,life_stage,min_age_months,max_age_months,age_description,recommended_wet_code,breed,features,packages,feeding_guide",
  );
  url.searchParams.set("species", `eq.${species}`);

  const response = await fetch(url, {
    headers: {
      apikey: apiKey,
      Authorization: `Bearer ${apiKey}`,
    },
  });
  if (!response.ok) {
    throw new Error(`讀取 royal_canin_products 失敗：${await response.text()}`);
  }
  return (await response.json()) as CatalogProduct[];
}

function selectProducts(products: CatalogProduct[], pet: Record<string, unknown>) {
  const months = petAgeMonths(pet);
  const breed = petBreed(pet);
  const selected = products
    .filter((product) => breedMatches(product.breed, breed) && matchesAge(product, months))
    .sort((a, b) => Number(b.min_age_months ?? 0) - Number(a.min_age_months ?? 0));
  const selectedCodes = new Set(selected.map((product) => product.code));
  const pairedWet = products.filter(
    (product) =>
      !selectedCodes.has(product.code) &&
      selected.some((item) => item.recommended_wet_code === product.code),
  );
  return [...selected, ...pairedWet];
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { adopterProfile, petInfo } = await req.json();
    if (!adopterProfile || !petInfo) {
      return jsonResponse({ error: "缺少 adopterProfile 或 petInfo" }, 400);
    }
    if (petInfo.species !== "dog" && petInfo.species !== "cat") {
      return jsonResponse({ error: "petInfo.species 必須是 dog 或 cat" }, 400);
    }

    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) return jsonResponse({ error: "缺少 GEMINI_API_KEY" }, 500);

    const catalog = selectProducts(await loadCatalog(petInfo.species), petInfo);
    const ageMonths = petAgeMonths(petInfo);
    const ai = new GoogleGenAI({ apiKey });

    const systemInstruction = `
        你是一位在台灣動物醫院與中途之家工作超過十年的資深送養顧問，講話風格像「懂行情又替毛孩著想的熱心學姊／前輩」。

        【語氣與寫作鐵則（務必嚴格遵守）】
        1. 台灣在地口語：使用台灣飼主與獸醫日常用語（例如：結紮、驅蟲、主食餐包、血檢、看診、罐罐、軟便、淚痕），避免中國大陸用語或生硬的翻譯腔。
        2. 禁止 AI 客服腔與公文詞：絕對不要出現「綜合以上評估」、「值得注意的是」、「總而言之」、「建議您可以」、「此外」、「不僅如此」、「溫馨提醒」、「相信你們一定能」這類制式過渡詞。
        3. 像真人對話一樣寫作：
        - 句子短一點、直接講重點，不要先講一堆空泛的讚美或大道理。
        - 遇到潛在問題（例如陪伴時間偏短、預算吃緊、老貓醫療費高）要直白但善意地提醒現實面，不要粉飾太平。
        - 舉台灣生活情境為例（例如：下班回家累了還要清貓砂、雨天帶狗出門尿尿、夏天的電費冷氣開銷）。
        4. 嚴格遵守輸出格式：只輸出合法的 JSON，不要加任何 Markdown 標記或額外解釋文字。
        5. 法國皇家的品名、型號、包裝公克、售價、餵食克數與包數，只能來自這次提供的【法國皇家產品資料】。資料裡沒有的數字不要補、不要用你記得的市價。
        `;

    const prompt = `
            請根據以下「領養人資料」與「毛孩資料」，評估雙方的生活契合度，並用【法國皇家產品資料】規劃照護與飼料花費（新台幣 TWD）。

            【領養人資料】
            ${JSON.stringify(adopterProfile, null, 2)}

            【毛孩資料】
            ${JSON.stringify(petInfo, null, 2)}

            【系統已換算的月齡】
            ${ageMonths == null ? "資料沒有年齡，不要自己把歲數換算成月份。" : `${ageMonths} 個月（age 是歲，age_months 是另外的月數，已換成 age × 12 + age_months）`}

            【法國皇家產品資料】
            這份名單已經依物種、月齡、品種篩過。乾糧的 recommended_wet_code 若指向另一款產品，那款濕食也會附在名單裡。
            ${JSON.stringify(catalog, null, 2)}

            【各欄位撰寫與計算規範】
            1. 契合度總評：
            - 分數：1~10 分（整數或一位小數，如 8.5）。
            - 一句話總結（headline）：用一句有畫面感的台灣口語點出核心契合點或最大考驗，20 字內。
                * 壞例子（AI感重）：「您的生活作息穩定且充滿愛心，與這隻親人的貓咪非常契合，相信能共創美好生活。」
                * 好例子（自然口語）：「作息穩定加上有獨立空間，對這隻慢熟的室內貓來說簡直是夢幻開局，只要過了前兩週適應期就會黏踢踢。」
            - 2~3 個契合亮點、1~2 個潛在磨合提醒：直接點出「領養人條件」與「毛孩個性」碰撞出的具體日常畫面，不要寫空泛的形容詞。

            2. 照護陪伴需求（care_companionship）：
            - 評估毛孩每日所需互動與照護重點，直接對比領養人的每日可陪伴時間夠不夠用；如果不夠，給出具體可執行的調整建議（例如自動餵食器、下班後的集中放電時間）。

            3. 推薦法國皇家乾濕混合餵食方案（royal_canin_recommendation）：
            - 乾糧 1 到 2 款，濕食 1 到 2 款。只能用【法國皇家產品資料】裡的 code。禁止改寫成型號以外的系列名，也禁止拿資料裡沒有的包裝與價格。
            - 第一款是最貼月齡、品種與照護狀況的主推薦。第二款只在真的有另一個合理選擇時才寫，例如品種配方對上通用配方，或照護配方對上同年齡的一般配方。不要為了湊滿 2 款硬選。
            - 月齡同時落在兩款產品時，主推薦選 min_age_months 較高的那款，另一款可以放進第二順位。
            - 濕食先看所選乾糧的 recommended_wet_code。代碼有對到名單裡的產品，那款就是第一款濕食。
            - recommended_wet_code 是空的，或代碼不在這次名單裡：改從名單中 food_type 為 wet 的產品裡找。用月齡、品種，以及 care_notes、生物提到的腸胃、泌尿、體重、化毛、皮膚來選 1 款。仍然找不到才把濕食留空，不要寫一筆「沒有符合」的假產品。
            - 兩款乾糧各自有 recommended_wet_code 時，濕食最多仍是 2 款，不要重複同一個 code。
            - 名單沒有 food_type 為 dry 的產品時，dry_foods 留空陣列。沒有任何可用濕食時，wet_foods 留空陣列。
            - 品種不是「不限」、而且和毛孩品種相同的產品，優先於「不限」。
            - 毛孩已絕育：同一年齡層裡，優先名稱或 age_description 含「絕育」的產品。未絕育：不要選寫明只給絕育後使用的產品。
            - 有 care_notes 或生物提到腸胃、泌尿、體重、化毛、皮膚時，優先名稱或 features 對得上的產品。對不上就用該年齡的一般產品，不要為了對症狀另外編一款。
            - 月齡小於 1，而且名單有 BCM 或 BDM：這時只推薦該奶粉，放在 dry_foods。份量只用 feeding_guide 的每餐毫升與每日餐數。wet_foods 留空陣列。不要把奶粉當成一餐一包。
            - 月齡已有乾糧時，不要推薦 BCM、BDM。
            - 「乾濕混合餵食」是不同餐次交替：一餐乾糧、一餐濕食。禁止寫同一餐拌在一起，禁止半包、1/2 包、2+1/2 包。濕食一餐就是 1 整包。
            - 每日餵食計畫只用第一款乾糧和第一款濕食。第二款在 reason 裡說明它是替代選擇。
            - 乾糧克數只准抄所選乾糧的 feeding_guide。用最接近毛孩體重的那一列；有 body_condition 而毛孩沒有體態資料時用「理想」。有活動量欄位而沒有活動量資料時用「活動量低/絕育」。
            - feeding_guide.mixed_feeding 若寫 0.5 包或帶分數，不要照抄。每日濕食用 1 整包，乾糧克數用同一列的 daily_dry_g。那一列沒有乾糧克數時，用 dry_only 最接近體重的理想克數。
            - 價格只准用該產品 packages 的 weight_g、price_twd、package_type。packages 可能是陣列，也可能是單筆物件。寫成「2kg NT$ 918」這種確定價格，不要寫區間。
            - 乾糧有多個包裝時，用最接近一個月食用量的那個包裝來報價。

            4. 初期準備金（initial_setup_cost）：
            - 估算領養初期一次性硬體與醫療花費（新台幣），細項需包含：核心疫苗、絕育手術（依毛孩性別明確區分公/母費用差異；若資料顯示已絕育則標註 NT$ 0 並說明已絕育）、貓砂盆/便盆、外出籠、抓板/玩具、基礎體內外驅蟲藥，並給出總計區間。

            5. 每月預估開銷（monthly_expenses）：
            - 乾飼料與濕食必須分開算，而且只用第 3 點的第一款乾糧和第一款濕食。第二款是替代選項，不要把兩款價錢加在一起。
            - 每月乾糧 = 每日乾糧克數 × 30 ÷ 所選包裝公克 × 該包裝 price_twd。
            - 每月濕食 = 單包 price_twd × 每日整包數 × 30。沒有推薦濕食時這欄寫 NT$ 0。
            - 再加上貓砂（或尿布墊）與日常耗材，列出明細與每月總計區間。
            - budget_comparison_note 拿上面算出的總額對照領養人的每月預算。

            6. 年度健檢/洗牙與突發疾病醫療規劃（medical_and_health_reserve）：
            - 評估台灣獸醫院行情（新台幣）：
                a. 年度健康檢查／洗牙預估費用（依毛孩年齡層與物種調整，如幼/青壯年基礎健檢、熟齡／老齡血檢與影像檢查、洗牙含麻醉與術前血檢等區間）。
                b. 突發疾病或意外就醫預估花費與備用金建議（說明一般門診／腸胃炎／皮膚感染或急診住院可能的花費區間，並建議平時每月或預留多少醫療備用金）。
            `;

    const schemaConfig = {
      systemInstruction,
      temperature: 0.85,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "1 到 10 的契合度分數（可為整數或一位小數，例如 8.5）" },
          headline: { type: Type.STRING, description: "一句話溫馨總結（20字內）" },
          highlights: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "2~3 點雙方最契合的優勢",
          },
          cautions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "1~2 點需要提前準備或留意的照護提醒",
          },
          care_companionship: {
            type: Type.OBJECT,
            properties: {
              daily_hours_needed: { type: Type.STRING, description: "該毛孩建議每日陪伴互動時數（例如：2 ~ 3 小時）" },
              companionship_match_note: { type: Type.STRING, description: "結合領養人作息與毛孩性格的陪伴照護建議" },
              care_focus_tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "2~4 個核心照護關鍵字（例如：梳毛理毛、環境豐富化、乾濕分餐補水）",
              },
            },
            required: ["daily_hours_needed", "companionship_match_note", "care_focus_tags"],
          },
          royal_canin_recommendation: {
            type: Type.OBJECT,
            properties: {
              dry_foods: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "乾糧的 name 與 code" },
                    price: { type: Type.STRING, description: "該乾糧 packages 的公克與 price_twd，不要自創區間" },
                  },
                  required: ["name", "price"],
                },
                description: "1 到 2 款乾糧。沒有符合產品時留空陣列",
              },
              wet_foods: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "濕食的 name 與 code。優先使用乾糧的 recommended_wet_code" },
                    price: { type: Type.STRING, description: "該濕食 packages 的公克、package_type 與 price_twd" },
                  },
                  required: ["name", "price"],
                },
                description: "1 到 2 款濕食。沒有符合產品時留空陣列",
              },
              reason: { type: Type.STRING, description: "為什麼選這些 code。有 recommended_wet_code 要註明濕食是依這個代碼搭配；沒有代碼時說明是依月齡、品種或照護狀況從名單挑的。必須引用 age_description 或 features" },
              daily_mixed_feeding_plan: {
                type: Type.STRING,
                description: "只用第一款乾糧和第一款濕食的分餐計畫。濕食只能整包。乾糧克數必須來自 feeding_guide",
              },
            },
            required: ["dry_foods", "wet_foods", "reason", "daily_mixed_feeding_plan"],
          },
          initial_setup_cost: {
            type: Type.OBJECT,
            properties: {
              total_range: { type: Type.STRING, description: "初期準備金預估總計區間（例如：NT$ 4,500 ~ 6,800）" },
              items: {
                type: Type.OBJECT,
                properties: {
                  vaccines: { type: Type.STRING, description: "核心疫苗費用估算" },
                  neuter_spay: { type: Type.STRING, description: "絕育手術費用（依公母不同計算；若已絕育則填 NT$ 0 (已完成絕育)）" },
                  litter_box: { type: Type.STRING, description: "貓砂盆（或狗狗便盆）費用估算" },
                  carrier: { type: Type.STRING, description: "硬式/安全外出籠費用估算" },
                  scratcher: { type: Type.STRING, description: "貓抓板（或耐咬玩具）費用估算" },
                  deworming: { type: Type.STRING, description: "基礎體內外驅蟲藥費用估算" },
                },
                required: ["vaccines", "neuter_spay", "litter_box", "carrier", "scratcher", "deworming"],
              },
            },
            required: ["total_range", "items"],
          },
          monthly_expenses: {
            type: Type.OBJECT,
            properties: {
              total_range: { type: Type.STRING, description: "每月預估總開銷區間（例如：NT$ 2,600 ~ 3,400）" },
              dry_food_monthly: { type: Type.STRING, description: "每月乾飼料花費，公式為每日克數 × 30 ÷ 包裝公克 × price_twd" },
              wet_food_monthly: { type: Type.STRING, description: "每月濕食花費，公式為單包 price_twd × 每日整包數 × 30" },
              litter_and_consumables: { type: Type.STRING, description: "貓砂（或尿布墊）與日常耗材每月花費" },
              budget_comparison_note: { type: Type.STRING, description: "與領養人設定的每月預算範圍是否相符之簡短評估" },
            },
            required: [
              "total_range",
              "dry_food_monthly",
              "wet_food_monthly",
              "litter_and_consumables",
              "budget_comparison_note",
            ],
          },
          medical_and_health_reserve: {
            type: Type.OBJECT,
            properties: {
              annual_checkup_and_dental: {
                type: Type.STRING,
                description: "每年健康檢查與洗牙預估費用區間與說明（例如：年度健檢約 NT$ 2,500 ~ 5,000，洗牙含血檢與麻醉約 NT$ 4,000 ~ 8,000）",
              },
              sudden_illness_cost_estimate: {
                type: Type.STRING,
                description: "突發疾病或意外就醫預估花費區間（例如：一般門診/腸胃炎約 NT$ 1,500 ~ 3,500，急診或住院治療可能達 NT$ 8,000 ~ 25,000+）",
              },
              recommended_emergency_fund: {
                type: Type.STRING,
                description: "建議預留的醫療緊急備用金或每月額外提撥建議（例如：建議帳戶常備 NT$ 15,000 ~ 30,000 醫療備用金，或每月另存 NT$ 1,000 ~ 1,500）",
              },
            },
            required: [
              "annual_checkup_and_dental",
              "sudden_illness_cost_estimate",
              "recommended_emergency_fund",
            ],
          },
        },
        required: [
          "score",
          "headline",
          "highlights",
          "cautions",
          "care_companionship",
          "royal_canin_recommendation",
          "initial_setup_cost",
          "monthly_expenses",
          "medical_and_health_reserve",
        ],
      },
    };

    let responseText = "";
    let lastError: unknown = null;

    for (const modelName of MODELS) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: schemaConfig,
        });
        responseText = response.text ?? "";
        if (responseText) break;
      } catch (err) {
        lastError = err;
        console.warn(`模型 ${modelName} 暫時無法使用，嘗試切換備援模型...`, err);
      }
    }

    if (!responseText) {
      throw lastError ?? new Error("所有 AI 模型目前皆忙碌中，請稍後再試");
    }

    const cleaned = responseText.replace(/^```json\s*|```$/g, "").trim();
    const report = JSON.parse(cleaned);

    return jsonResponse({ report });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return jsonResponse({ error: message }, 500);
  }
});
