import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "utils/supabaseClient";

const useInsertMatch = () => {
  return useMutation({
    mutationFn: async ({ adopter_id, pet_id, ...data }) => {
      if (!adopter_id || !pet_id) throw new Error("無 adopter id 或 pet id");
      const { error } = await supabase
        .from("matches")
        .insert({ adopter_id, pet_id, ...data });

      if (error) throw error;
    },
  });
};

const useGetMatches = (adopterId) => {
  return useQuery({
    queryKey: ["get", "matches", adopterId],
    queryFn: async () => {
      if (!adopterId) throw new Error("無 adopter id");

      const { data, error } = await supabase
        .from("matches")
        .select(
          `
          *,
          pet:pets_information!pet_id (
            id,
            name,
            breed,
            gender,
            age,
            age_months,
            image_url,
            is_adopted,
            species,
            foster_id
          )
        `,
        )
        .eq("adopter_id", adopterId)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const fosterIds = [
        ...new Set(
          (data ?? []).map((match) => match.pet?.foster_id).filter(Boolean),
        ),
      ];
      let fosters = [];
      if (fosterIds.length) {
        const { data: profiles, error: profileError } = await supabase
          .from("profiles")
          .select("id, display_name, profile_data")
          .in("id", fosterIds);
        if (profileError) throw profileError;
        fosters = profiles ?? [];
      }

      return (data ?? []).map((match) => ({
        ...match,
        foster: fosters.find((profile) => profile.id === match.pet?.foster_id) ?? null,
      }));
    },
    enabled: Boolean(adopterId),
  });
};

const useGetMatchesByFosterId = (fosterId) => {
  return useQuery({
    queryKey: ["get", "matches", "foster", fosterId],
    queryFn: async () => {
      if (!fosterId) throw new Error("無 foster id");

      const { data, error } = await supabase
        .from("matches")
        .select(
          `
          *,
          pet:pets_information!pet_id!inner (
            id,
            name,
            breed,
            gender,
            age,
            age_months,
            image_url,
            is_adopted,
            species,
            foster_id
          )
        `,
        )
        .eq("pet.foster_id", fosterId)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const adopterIds = [
        ...new Set(
          (data ?? []).map((match) => match.adopter_id).filter(Boolean),
        ),
      ];
      let adopters = [];
      if (adopterIds.length) {
        const { data: profiles, error: profileError } = await supabase
          .from("profiles")
          .select("id, display_name, avatar_url, profile_data")
          .in("id", adopterIds);
        if (profileError) throw profileError;
        adopters = profiles ?? [];
      }

      return (data ?? []).map((match) => ({
        ...match,
        adopter:
          adopters.find((profile) => profile.id === match.adopter_id) ?? null,
      }));
    },
    enabled: Boolean(fosterId),
  });
};

const useUpdateMatchStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }) => {
      if (!id || !status) throw new Error("無申請 id 或狀態");
      const { error } = await supabase
        .from("matches")
        .update({ status })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get", "matches"] });
    },
  });
};

const matchesModulesQuery = {
  insertMatch: useInsertMatch,
  getMatches: useGetMatches,
  getMatchesByFosterId: useGetMatchesByFosterId,
  updateMatchStatus: useUpdateMatchStatus,
};

export default matchesModulesQuery;
