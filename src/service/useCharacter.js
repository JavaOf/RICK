import { persist, createJSONStorage } from "zustand/middleware";
import { useQuery } from "@tanstack/react-query";
import { create } from "zustand";
import axios from "axios";

const CHARACTERS_KEY = 'character-storage';

const $api = axios.create({
  baseURL: "https://rickandmortyapi.com/api",
});

const getCharacters = async () => {
  const { data } = await $api.get("/character");
  return data;
};

const useCharacterStore = create(persist((set) => ({
    characters: [],
    setCharacters: (characters) => {
        set({
            characters
        })
    }
}),
    {
        name: CHARACTERS_KEY,
        storage: createJSONStorage(() => localStorage)
    }
));


export const useCharacterQuery = () => {
    const setCharacters = useCharacterStore(s => s.setCharacters);

    const query = useQuery({
        queryKey: ['characters'],
        queryFn: async () => {
            const data = await getCharacters();
            setCharacters(data);
            return data;
        }
    });

    return {
        ...query,
        characters: query.data
    }
}