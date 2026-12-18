import PokemonList from "./PokemonList";

export default async function Home() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
  const { results } = await res.json();

  const pokemons = results.map((p: { name: string }, i: number) => ({
    id: i + 1,
    name: p.name,
  }));

  return (
    <main style={{ padding: 20, maxWidth: 1000, margin: "0 auto" }}>
      <h1>Pokédex (1-100)</h1>
      <PokemonList pokemons={pokemons} />
    </main>
  );
}