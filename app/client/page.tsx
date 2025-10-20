'use client';

import { useState } from "react";

export default function ClientPage() {
  const [contador, setContador] = useState(0);

  return (
    <main style={{ padding: 20 }}>
      <h1>💻 Componente de Cliente</h1>
      <p>Contador: {contador}</p>
      <button
        onClick={() => setContador(contador + 1)}
        style={{
          background: "dodgerblue",
          color: "white",
          padding: "8px 12px",
          borderRadius: "5px",
          marginTop: "10px",
        }}
      >
        Incrementar
      </button>
    </main>
  );
}
