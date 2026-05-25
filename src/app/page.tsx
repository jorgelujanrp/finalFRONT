import Link from "next/link"

export default function Home() {
  return (
    <>
      <h1>Rick&Morty Web</h1>

      <Link href="/characters">
        Ver personajes
      </Link>
    </>
  );
}
