import api from "./axios"
import { Character, CharacterResponse, Location, LocationResponse } from "@/app/types/character";

type CharacterParams = {
    page?: number;
    name?: string;
}

export const getCharacters = async ({ page = 1, name }: CharacterParams): Promise<CharacterResponse> => {
    const params = new URLSearchParams();

    params.set("page", String(page));
    if (name) params.set("name", name);

    const res = await api.get<CharacterResponse>(`/character?${params.toString()}`);
    return res.data;
}

export const getCharacterByPage = async (page:number) : Promise <CharacterResponse>=>{
    const res = await api.get<CharacterResponse>(`/character?page=${page}`);
    return res.data;
}

export const getCharacterByName = async (name:string, page:number = 1): Promise<CharacterResponse> => {
    const res = await api.get<CharacterResponse>(`/character?name=${name}&page=${page}`);
    return res.data;
}

export const getCharacterById = async (id:string): Promise<Character> => {
    const res= await api.get<Character>(`/character/${id}`);
    return res.data;
}


export const getLocationByPage= async(page:number): Promise<LocationResponse>=>{
    const res=await api.get<LocationResponse>(`/location?page=${page}`);
    return res.data;
}

export const getLocationById= async(id:string): Promise<Location>=>{
    const res=await api.get<Location>(`/location/${id}`);
    return res.data;
}
