import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";

type Pokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: { other: { "official-artwork": { front_default: string } } };
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
};
export default async function PokemonPage({
  params,
}: {
  params: { id: string };
}) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${params.id}`);
  if (!res.ok) notFound();
  const pokemon: Pokemon = await res.json();

  return (
    <main style={{ padding: 20, maxWidth: 500, margin: "0 auto" }}>
      <Link href="/">← Retour</Link>

      <h1 style={{ textTransform: "capitalize", textAlign: "center" }}>
        #{pokemon.id} {pokemon.name}
      </h1>

      <Image
        src={pokemon.sprites.other["official-artwork"].front_default}
        alt={pokemon.name}
        width={250}
        height={250}
        style={{ display: "block", margin: "0 auto" }}
      />

      <p>
        <strong>Types :</strong>{" "}
        {pokemon.types.map((t) => t.type.name).join(", ")}
      </p>
      <p>
        <strong>Taille :</strong> {pokemon.height / 10} m
      </p>
      <p>
        <strong>Poids :</strong> {pokemon.weight / 10} kg
      </p>
      <p>
        <strong>Capacités :</strong>{" "}
        {pokemon.abilities.map((a) => a.ability.name).join(", ")}
      </p>

      <h2>Statistiques</h2>
      {pokemon.stats.map((s) => (
        <div key={s.stat.name} style={{ marginBottom: 6 }}>
          <span style={{ textTransform: "capitalize" }}>
            {s.stat.name} : {s.base_stat}
          </span>
          <div style={{ background: "#eee", height: 8, borderRadius: 4 }}>
            <div
              style={{
                width: `${Math.min(s.base_stat, 150) / 1.5}%`,
                background: "#4caf50",
                height: 8,
                borderRadius: 4,
              }}
            />
          </div>
        </div>
      ))}
    </main>
  );
}