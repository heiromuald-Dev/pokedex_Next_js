"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type Pokemon = { id: number; name: string };

export default function PokemonList({ pokemons }: { pokemons: Pokemon[] }) {
  const [query, setQuery] = useState("");

  const filtered = pokemons.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      String(p.id) === query.trim()
  );

  return (
    <>
      <input
        type="text"
        placeholder="Rechercher un Pokémon (nom ou numéro)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          padding: 10,
          fontSize: 16,
          marginBottom: 20,
          boxSizing: "border-box",
        }}
      />

      {filtered.length === 0 && <p>Aucun Pokémon trouvé.</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
          gap: 12,
        }}
      >
        {filtered.map((p) => (
          <Link
            key={p.id}
            href={`/pokemon/${p.id}`}
            style={{
              border: "1px solid #ccc",
              borderRadius: 8,
              padding: 10,
              textAlign: "center",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <Image
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`}
              alt={p.name}
              width={96}
              height={96}
            />
            <div style={{ fontSize: 12, color: "#888" }}>#{p.id}</div>
            <div style={{ textTransform: "capitalize", fontWeight: "bold" }}>
              {p.name}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}