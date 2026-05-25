"use client"
import {useState, useEffect} from "react"
import { getCharacter } from "@/app/lib/api/characters"
import { Character } from "@/app/types"
import { useRouter, useParams } from "next/navigation" //click en objetos -> pag. del personaje

const characterPage = () => {
    const [cha, setcha] = useState<Character|null>(null);
    const [loading, setloading] = useState<boolean>(true);
    const [error, seterror] = useState<string>("");
    const {id}= useParams<{id:string}>();

    const router=useRouter();
    const [page, setpage]=useState<number>(1);

    const fetchCha= async()=> { //siempre que haya async hay await
        try{
            setloading(true);
            seterror("");

            const data=await getCharacter(id);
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
    },[id]) //se pueden añadir más parametros si hacen cambiar la página ej. buscador

    if(loading){
        return <h1>Loading...</h1> //importante despues de useEffect
    }

    //Pintamos Características
    return(
        <>
        <button onClick={()=>router.push("/characters")}> Volver </button>       
        
            {error && <h1>{error}</h1>}

            
            <h1>{cha?.id}</h1>
            <h1>{cha?.name}</h1>
            <h2>{cha?.status}</h2>
            <h2>{cha?.species}</h2>
            <h2>{cha?.type}</h2>
            <h2>{cha?.gender}</h2>

        </>
    );
}

export default characterPage;
