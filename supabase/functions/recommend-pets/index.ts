import { GoogleGenAI, Type } from "npm:@google/genai";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-retry-count, traceparent, tracestate, baggage",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const MODELS = ["gemini-3.5-flash", "gemini-3.5-flash-lite"];

const speciesLabel: Record<string, string> = { dog: "狗", cat: "貓" };
const ageLabel: Record<string, string> = {
  baby: "幼寵（未滿 12 個月）",
  adult: "成寵（12 個月到未滿 7 歲）",
  senior: "熟齡（7 歲以上）",
  any: "不限",
};
const sizeLabel: Record<string, string> = {
  small: "小型",
  medium: "中型",
  large: "大型",
  any: "不限",
};
const housingLabel: Record<string, string> = {
  apartment: "大樓/公寓",
  suite: "套房",
  house: "透天",
  villa: "別墅",
  other: "其他",
};
const regionLabel: Record<string, string> = {
  north: "北部",
  central: "中部",
  south: "南部",
  east: "東部",
  other: "其他",
};
const companionshipLabel: Record<string, string> = {
  under_2: "2 小時以下",
  "2_to_4": "2 ~ 4 小時",
  "4_to_6": "4 ~ 6 小時",
  over_6: "6 小時以上",
};
const budgetLabel: Record<string, string> = {
  under_3000: "NT$ 3,000 以下",
  "3000_5000": "NT$ 3,000 ~ 5,000",
  "5000_8000": "NT$ 5,000 ~ 8,000",
  over_8000: "NT$ 8,000 以上",
};
const lifestyleTagLabel: Record<string, string> = {
  nine_to_five: "朝九晚五",
  homebody: "宅在家",
  outdoor: "戶外派",
  financially_stable: "經濟穩定",
  has_kids: "有小孩",
  has_elderly: "有長輩同住",
  has_resident_cat: "有原住貓",
  has_resident_dog: "有原住狗",
  first_time_adopter: "新手飼主",
  experienced_adopter: "飼養經驗豐富",
  gentle_patient: "溫柔耐心",
  remote_worker: "在家工作",
  frequent_travel: "經常出差／旅行",
  no_pets_before: "家中尚無寵物",
};
const catColorLabel: Record<string, string> = {
  solid: "純色(黑/白/灰)",
  tabby: "虎斑",
  orange: "橘貓",
  cow: "乳牛",
  calico: "三花",
  tortoiseshell: "玳瑁",
  other: "其他",
  any: "不限",
};
const dogColorLabel: Record<string, string> = {
  black: "純色(黑)",
  white: "純色(白)",
  yellow_brown: "黃/棕",
  tabby: "虎斑",
  cow: "乳牛",
  spotted: "斑點",
  other: "其他",
  any: "不限",
};
const petStyleTagLabel: Record<string, string> = {
  quiet: "安靜",
  active: "活潑",
  playful: "愛玩",
  people_friendly: "親人",
  independent: "獨立",
  shy: "害羞",
  no_aggressive: "不攻擊性",
  stable_temperament: "個性穩定",
  dog_and_cat_friendly: "親狗親貓",
  foodie: "愛吃",
  chuuni: "中二",
  no_destructive: "不拆家",
  destructive: "拆家",
  curious: "好奇心",
  tsundere: "傲嬌",
};
const genderLabel: Record<string, string> = {
  male: "公",
  female: "母",
  unknown: "未知",
};

type PetRow = {
  id: string;
  name: string | null;
  species: string | null;
  breed: unknown;
  color_pattern: string | null;
  personality: string[] | null;
  gender: string | null;
  age: number | null;
  age_months: number | null;
  weight_kg: number | null;
  neutered: boolean | null;
  bio: string | null;
  care_notes: string | null;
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

function totalMonths(pet: { age: unknown; age_months: unknown }) {
  const years = readNumber(pet.age);
  const months = readNumber(pet.age_months);
  if (years == null && months == null) return null;
  return (years ?? 0) * 12 + (months ?? 0);
}

function matchesPreferredAge(months: number | null, preferred: string) {
  if (!preferred || preferred === "any") return true;
  if (months == null) return true;
  if (preferred === "baby") return months < 12;
  if (preferred === "adult") return months >= 12 && months < 84;
  if (preferred === "senior") return months >= 84;
  return true;
}

function labelOf(labels: Record<string, string>, value: unknown) {
  if (value == null || value === "") return "未填";
  const key = String(value);
  return labels[key] || key;
}

function breedText(breed: unknown) {
  if (!breed) return "未填";
  if (typeof breed === "string") return breed.trim() || "未填";
  if (typeof breed === "object" && breed && "zh_name" in breed) {
    return String((breed as { zh_name?: string }).zh_name ?? "").trim() || "未填";
  }
  return "未填";
}

function adopterView(profile: Record<string, unknown>) {
  const species = String(profile.preferredSpecies ?? "");
  const colors = species === "cat" ? catColorLabel : dogColorLabel;
  const tags = Array.isArray(profile.lifestyleTags) ? profile.lifestyleTags : [];
  return {
    display_name: profile.display_name ?? null,
    region: labelOf(regionLabel, profile.region),
    housing: labelOf(housingLabel, profile.housingType),
    balcony_protection: profile.hasBalconyProtection ? "陽台與窗戶已做防護" : "尚未設定防護",
    experience_years: profile.experienceYears ?? 0,
    daily_companionship: labelOf(companionshipLabel, profile.dailyCompanionshipTime),
    monthly_budget: labelOf(budgetLabel, profile.monthlyBudget),
    preferred_species: labelOf(speciesLabel, species),
    preferred_age: labelOf(ageLabel, profile.preferredAge),
    preferred_color: labelOf(colors, profile.preferredColor),
    preferred_size: species === "dog" ? labelOf(sizeLabel, profile.preferredSize) : "貓不看體型",
    lifestyle: tags.map((tag) => labelOf(lifestyleTagLabel, tag)),
    notes: profile.notes || "未填",
  };
}

function petView(pet: PetRow) {
  const months = totalMonths(pet);
  const colors = pet.species === "cat" ? catColorLabel : dogColorLabel;
  const tags = Array.isArray(pet.personality) ? pet.personality : [];
  return {
    id: pet.id,
    name: pet.name || "未命名",
    species: labelOf(speciesLabel, pet.species),
    breed: breedText(pet.breed),
    color: labelOf(colors, pet.color_pattern),
    gender: labelOf(genderLabel, pet.gender),
    age_text:
      months == null
        ? "未填年齡"
        : `${readNumber(pet.age) ?? 0} 歲 ${readNumber(pet.age_months) ?? 0} 個月（共 ${months} 個月）`,
    weight_kg: pet.weight_kg ?? "未填",
    neutered: pet.neutered ? "已結紮" : "尚未結紮",
    personality: tags.map((tag) => labelOf(petStyleTagLabel, tag)),
    bio: pet.bio || "未填",
    care_notes: pet.care_notes || "未填",
  };
}

function getSupabaseConfig() {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const apiKey =
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !apiKey) {
    throw new Error("缺少 SUPABASE_URL 或 Supabase API key");
  }
  return { supabaseUrl, apiKey };
}

async function loadPets(species: string) {
  const { supabaseUrl, apiKey } = getSupabaseConfig();

  const url = new URL("/rest/v1/pets_information", supabaseUrl);
  url.searchParams.set(
    "select",
    "id,name,species,breed,color_pattern,personality,gender,age,age_months,weight_kg,neutered,bio,care_notes",
  );
  url.searchParams.set("or", "(is_adopted.eq.false,is_adopted.is.null)");
  if (species === "dog" || species === "cat") url.searchParams.set("species", `eq.${species}`);

  const response = await fetch(url, {
    headers: { apikey: apiKey, Authorization: `Bearer ${apiKey}` },
  });
  if (!response.ok) throw new Error(`讀取 pets_information 失敗：${await response.text()}`);
  return (await response.json()) as PetRow[];
}

async function loadDecidedPetIds(adopterId: string) {
  const { supabaseUrl, apiKey } = getSupabaseConfig();

  const url = new URL("/rest/v1/pet_decisions", supabaseUrl);
  url.searchParams.set("select", "pet_id");
  url.searchParams.set("adopter_id", `eq.${adopterId}`);

  const response = await fetch(url, {
    headers: { apikey: apiKey, Authorization: `Bearer ${apiKey}` },
  });
  if (!response.ok) {
    throw new Error(`讀取 pet_decisions 失敗：${await response.text()}`);
  }

  const rows = (await response.json()) as Array<{ pet_id?: string | null }>;
  return new Set(
    rows
      .map((row) => row.pet_id)
      .filter((petId): petId is string => Boolean(petId)),
  );
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const { adopterProfile } = await req.json();
    if (!adopterProfile) return jsonResponse({ error: "缺少 adopterProfile" }, 400);

    const adopterId = String(adopterProfile.id ?? "");
    if (!adopterId) return jsonResponse({ error: "缺少 adopter id" }, 400);

    const profile = (adopterProfile.profile_data ?? adopterProfile) as Record<string, unknown>;
    const preferredSpecies = String(profile.preferredSpecies ?? "");
    const preferredAge = String(profile.preferredAge ?? "any");

    const decidedPetIds = await loadDecidedPetIds(adopterId);
    const pets = (await loadPets(preferredSpecies))
      .filter((pet) => matchesPreferredAge(totalMonths(pet), preferredAge))
      .filter((pet) => !decidedPetIds.has(pet.id));
    const candidates = pets.map(petView);
    if (candidates.length === 0) return jsonResponse({ matches: [] });

    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) return jsonResponse({ error: "缺少 GEMINI_API_KEY" }, 500);

    const ai = new GoogleGenAI({ apiKey });
    const systemInstruction = `
        你是一位在台灣動物醫院與中途之家工作超過十年的資深送養顧問。
        台灣口語，句子短，直接講這個人和這隻毛孩的日常差在哪。
        不要用「綜合以上評估」、「值得注意的是」、「總而言之」、「建議您可以」、「溫馨提醒」。
        只輸出合法 JSON。pet_id 只能用名單裡的 id，不要自己編毛孩。
        `;
    const prompt = `
        從【待領養毛孩】裡挑出最適合這位領養人的毛孩，最多 3 隻，依契合度由高到低。
        不合適的不要硬湊滿 3 隻。名單是空的就回傳空陣列。

        判斷時看這些：
        - 每日可陪伴時間對不對得上個性。活潑、愛玩、拆家需要較長陪伴；獨立、安靜比較扛得住短時間。
        - 有小孩、有長輩、家裡已有貓或狗時，優先看親人、個性穩定、親狗親貓，避開攻擊性或很害羞又沒寫適應說明的。
        - 預算偏低時，熟齡、care_notes 寫到慢性病或特殊照護的毛孩要扣分，並在 reason 裡直說。
        - 花色和體型是偏好。對不上可以仍然入選，但分數不要高過條件更貼的毛孩。
        - 尚未結紮不是淘汰條件。

        【領養人】
        ${JSON.stringify({ ...adopterView(profile), display_name: adopterProfile.display_name ?? null }, null, 2)}

        【待領養毛孩】
        ${JSON.stringify(candidates, null, 2)}
        `;

    const schemaConfig = {
      systemInstruction,
      temperature: 0.4,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          matches: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                pet_id: { type: Type.STRING, description: "必須是待領養名單裡的 id" },
                name: { type: Type.STRING, description: "名單裡的名字" },
                score: { type: Type.NUMBER, description: "1 到 10，可有一位小數" },
                headline: { type: Type.STRING, description: "20 字內的台灣口語，點出為什麼配" },
                reason: { type: Type.STRING, description: "用領養人的作息、預算、家人，對上這隻毛孩的個性和照護" },
              },
              required: ["pet_id", "name", "score", "headline", "reason"],
            },
          },
        },
        required: ["matches"],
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
    if (!responseText) throw lastError ?? new Error("所有 AI 模型目前皆忙碌中，請稍後再試");

    const report = JSON.parse(responseText.replace(/^```json\s*|```$/g, "").trim()) as {
      matches?: Array<{ pet_id?: string }>;
    };
    const allowed = new Set(candidates.map((pet) => pet.id));
    const matches = (report.matches ?? []).filter((item) => item.pet_id && allowed.has(item.pet_id));
    return jsonResponse({ matches });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return jsonResponse({ error: message }, 500);
  }
});
