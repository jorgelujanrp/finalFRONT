export type Character={
    id: number,
    name: string,
    status: string|null,
    species: string|null,
    type: string|null,
    gender: string|null,
}

export type CharacterResponse={
    info:{
        count: number,
        pages: number,
        next: string|null,
        prev: string|null,
    },
    results:Character[]
}
