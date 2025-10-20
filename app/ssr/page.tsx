export const dynamic = "force-dynamic";

function getRandomQuote() {
  const quotes = [
    { content: "El conocimiento es poder.", author: "Francis Bacon" },
    { content: "La simplicidad es la clave de la verdadera elegancia.", author: "Coco Chanel" },
    { content: "La creatividad es inteligencia divirtiéndose.", author: "Albert Einstein" },
    { content: "El éxito es la suma de pequeños esfuerzos repetidos día tras día.", author: "Robert Collier" },
  ];
  return quotes[Math.floor(Math.random() * quotes.length)];
}

export default async function SSRPage() {
  // 🧠 Simulamos llamada dinámica (SSR)
  const data = getRandomQuote();

  return (
    <main style={{ padding: 20 }}>
      <h1>🔄 Server-Side Rendering (SSR)</h1>
      <p><strong>Cita:</strong> {data.content}</p>
      <p><em>- {data.author}</em></p>

      <hr />
      <p style={{ fontSize: "0.9em", color: "#555" }}>
        Recarga la página para obtener una nueva cita (generada en el servidor).
      </p>
    </main>
  );
}
