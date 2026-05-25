"use client"
import {useState, useEffect} from "react"
import { getCharacterByPage } from "../lib/api/characters"
import { CharacterResponse } from "../types"
import { useRouter } from "next/navigation" //click en objetos -> pag. del personaje

const characterPage = () => {
    const [cha, setcha] = useState<CharacterResponse|null>(null);
    const [loading, setloading] = useState<boolean>(true);
    const [error, seterror] = useState<string>("");

    const router=useRouter();
    const [page, setpage]=useState<number>(1);

    const fetchCha= async()=> { //siempre que haya async hay await
        try{
            setloading(true);
            seterror("");

            const data=await getCharacterByPage(page);
            setcha(data);
        } catch (e){
            setcha(null);
            seterror("No se han encontrado personajes");
        }finally{
            setloading(false);
        }
    }
    
    useEffect(()=>{
        fetchCha();
    },[page]) //se pueden añadir más parametros si hacen cambiar la página ej. buscador

    if(loading){
        return <h1>Loading...</h1> //importante despues de useEffect
    }

    return(
        <>
        <h1>Personajes de Rick&Morty</h1>
            {error && <h1>{error}</h1>}
        
            {cha?.results.map((cha)=>(
               <div key = {cha.id} onClick={()=>router.push(`/character/${cha.id}`)}>
                <p>{cha.name}</p>
               </div>
            ))}

            <div>
                <button disabled={!cha?.info.prev} onClick={()=> setpage(page-1)}> Anterior</button>

                <h3>Página {page}</h3>

                <button disabled={!cha?.info.next} onClick={()=> setpage(page+1)}> Siguiente</button>
            </div>
        
        
        
        </>
    );
}

export default characterPage;
