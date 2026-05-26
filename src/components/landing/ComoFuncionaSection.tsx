import {} from "lucide-react";

export default function ComoFuncionaSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-primary font-medium text-sm uppercase tracking-widest">
            Como funciona
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold mt-4 leading-tight">
            Três passos. Um novo corpo.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-10 left-[16%] right-[16%] h-px bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0" />
          {[
            {
              n: "01",
              title: "Tome 2 cápsulas pela manhã",
              desc: "Com um copo de água, antes do café. Simples e discreto.",
            },
            {
              n: "02",
              title: "Sinta a energia despertar",
              desc: "Nas primeiras semanas, mais disposição, menos fome ansiosa, mais foco.",
            },
            {
              n: "03",
              title: "Veja a transformação",
              desc: "Roupas folgando, espelho sorrindo, autoestima voltando ao lugar.",
            },
          ].map((s) => (
            <div key={s.n} className="text-center relative">
              <div className="w-20 h-20 mx-auto rounded-full bg-primary text-primary-foreground grid place-items-center font-display text-2xl font-bold mb-6 relative z-10 shadow-lg shadow-primary/20">
                {s.n}
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">
                {s.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
