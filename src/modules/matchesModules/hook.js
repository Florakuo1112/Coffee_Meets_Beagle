import { useMutation, useQuery } from "@tanstack/react-query";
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

const matchesModulesQuery = {
  insertMatch: useInsertMatch,
};

export default matchesModulesQuery;
