// app/ssg/page.tsx
import React from "react";

export const dynamic = "force-static"; // 🔥 Fuerza SSG

async function getData() {
  // Se ejecuta en build time
  return { mensaje: "Página generada estáticamente (SSG)" };
}

export default async function SSGPage() {
  const data = await getData();

  return (
    <main style={{ padding: 20 }}>
      <h1>📦 Static Site Generation (SSG)</h1>
      <p>{data.mensaje}</p>
      <small>Esta página se generó durante el build.</small>
    </main>
  );
}
