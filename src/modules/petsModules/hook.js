import { useMutation, useQuery } from "@tanstack/react-query";
import { supabase } from "utils/supabaseClient";

const useInsertPet = () => {
  return useMutation({
    mutationFn: async ({ foster_id, ...data }) => {
      if (!foster_id) throw new Error("無 foster id");
      const { error } = await supabase
        .from("pets_information")
        .insert({ foster_id, ...data });

      if (error) throw error;
    },
  });
};

const useUpdatePet = () => {
  return useMutation({
    mutationFn: async ({ id, ...data }) => {
      if (!id) throw new Error("無 pet id");
      const { error } = await supabase
        .from("pets_information")
        .update(data)
        .eq("id", id);

      if (error) throw error;
    },
  });
};

const useGetPetsByFosterId = (fosterId) => {
  return useQuery({
    queryKey: ["get", "pets", fosterId],
    queryFn: async () => {
      if (!fosterId) throw new Error("無 foster id");

      const { data, error } = await supabase
        .from("pets_information")
        .select("*")
        .eq("foster_id", fosterId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
    enabled: Boolean(fosterId),
  });
};

const useGetPetProfile = (petId) => {
  return useQuery({
    queryKey: ["get", "petProfile", petId],
    queryFn: async () => {
      if (!petId) throw new Error("無 pet id");

      const { data, error } = await supabase
        .from("pets_information")
        .select("*")
        .eq("id", petId)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: Boolean(petId),
  });
};

const useGetProfileByFosterId = (fosterId) => {
  return useQuery({
    queryKey: ["get", "profile", fosterId],
    queryFn: async () => {
      if (!fosterId) throw new Error("無 foster id");

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", fosterId)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: Boolean(fosterId),
  });
};

const useInsertPetDecision = () => {
  return useMutation({
    mutationFn: async ({ adopter_id, pet_id, decision, ...data }) => {
      if (!adopter_id) throw new Error("無 adopter id");
      if (!pet_id) throw new Error("無 pet id");
      const { error } = await supabase
        .from("pet_decisions")
        .insert({ adopter_id, pet_id, decision, ...data });

      if (error) throw error;
    },
  });
};

const petsModulesQuery = {
  insertPet: useInsertPet,
  updatePet: useUpdatePet,
  getPetsByFosterId: useGetPetsByFosterId,
  getPetProfile: useGetPetProfile,
  getProfileByFosterId: useGetProfileByFosterId,
  insertPetDecision: useInsertPetDecision,
};

export default petsModulesQuery;
