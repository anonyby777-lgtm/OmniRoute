const items = [
  {
    name: "Rafael S.",
    text: "Qualidade absurda. Tecido grosso, costura alinhada, estampa firme depois de várias lavagens.",
  },
  {
    name: "Bruno M.",
    text: "Caimento perfeito, atendimento de Formiga é outro nível. Virei cliente fiel.",
  },
  {
    name: "Diego A.",
    text: "A identidade da marca é o que me fez comprar. Aldeia tem personalidade.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-ink/5 border-y border-ink/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <p className="font-mono text-xs uppercase text-ink/50 text-center">
          O que dizem
        </p>
        <h2 className="text-center text-3xl sm:text-4xl mt-2">Quem veste Aldeia</h2>
        <ul className="mt-10 grid md:grid-cols-3 gap-6">
          {items.map((t) => (
            <li
              key={t.name}
              className="bg-paper p-6 border border-ink/10 flex flex-col"
            >
              <p className="text-ink/80 leading-relaxed">“{t.text}”</p>
              <p className="mt-4 font-mono text-xs uppercase text-ink/50">
                — {t.name}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
