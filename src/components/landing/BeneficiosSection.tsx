import { Activity, Apple, Clock, Flame, Leaf, Zap } from "lucide-react";

export default function BeneficiosSection() {
  return (
    <section className="py-24 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-widest">
            Benefícios
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold mt-4 leading-tight">
            Tudo que seu corpo precisa.
            <br />
            <span className="text-primary">Nada que ele não precise.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Flame,
              title: "Queima de gordura ativa",
              desc: "Termogênicos naturais que potencializam a oxidação de gordura ao longo do dia.",
            },
            {
              icon: Zap,
              title: "Energia e disposição",
              desc: "Você acorda mais leve, treina com vontade e termina o dia sem se arrastar.",
            },
            {
              icon: Apple,
              title: "Apetite sob controle",
              desc: "Reduz a fome ansiosa e os ataques de açúcar — sem você precisar lutar contra eles.",
            },
            {
              icon: Leaf,
              title: "Fórmula natural",
              desc: "Ingredientes vegetais selecionados. Livre de estimulantes pesados e aditivos artificiais.",
            },
            {
              icon: Clock,
              title: "Praticidade real",
              desc: "Duas cápsulas por dia. Cabe na correria, na viagem, no escritório. Sem complicação.",
            },
            {
              icon: Activity,
              title: "Apoio ao metabolismo",
              desc: "Estimula o funcionamento metabólico de forma contínua, não em picos.",
            },
          ].map((b) => (
            <div
              key={b.title}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 grid place-items-center mb-5 group-hover:bg-primary group-hover:scale-110 transition">
                <b.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">
                {b.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
