
type PaginationProps={
    page:number;
    setPage:(page:number)=>void;
    prev?:string|null;
    next?:string|null;
    pages:number;
}

export default function Pagination ({page,setPage,prev,next,pages}:PaginationProps){
    const directPages = Array.from(new Set([
        1,
        2,
        3,
        page,
        pages - 2,
        pages - 1,
        pages,
    ])).filter((p) => p >= 1 && p <= pages).sort((a, b) => a - b);

    return (
        <div>
            <button disabled={!prev} onClick={()=> setPage(page-1)}>Previous</button>
            {directPages.map((p) => (
                <button key={p} disabled={p === page} onClick={()=> setPage(p)}>{p}</button>
            ))}
            <button disabled={!next} onClick={()=> setPage(page+1)}>Next</button>
        </div>
    );
}
