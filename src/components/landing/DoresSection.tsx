import {
  Activity,
  Battery,
  Frown,
  RotateCw,
  Salad,
  TrendingDown,
} from "lucide-react";

export default function DoresSection() {
  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-accent blur-3xl" />
      </div>
      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="max-w-3xl mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-widest">
            Você se reconhece?
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold mt-4 leading-tight">
            Cansada de tentar de tudo e{" "}
            <span className="text-accent">não ver resultado</span>?
          </h2>
          <p className="text-lg text-primary-foreground/70 mt-6 leading-relaxed">
            Você não está sozinha. Milhares de pessoas vivem o mesmo ciclo de
            frustração — e quase ninguém fala sobre o que realmente está
            acontecendo no seu corpo.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: TrendingDown,
              title: "A balaņça não desce",
              desc: "Você se cuida, mas o ponteiro parece travado há semanas.",
            },
            {
              icon: RotateCw,
              title: "Metabolismo lento",
              desc: "Sente que tudo que você come vira gordura — mesmo comendo pouco.",
            },
            {
              icon: Battery,
              title: "Cansaço o dia inteiro",
              desc: "Acorda sem energia, chega no fim do dia sem forças para nada.",
            },
            {
              icon: Salad,
              title: "Dietas que sufocam",
              desc: "Restrições impossíveis que duram 3 dias e deixam um vazio.",
            },
            {
              icon: Frown,
              title: "Efeito sanfona",
              desc: "Perde 3kg, recupera 5. E cada recaída pesa mais do que a anterior.",
            },
            {
              icon: Activity,
              title: "Vontade de comer doce",
              desc: "Compulsão à tarde, ataques à noite, culpa no dia seguinte.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur hover:bg-primary-foreground/10 transition"
            >
              <item.icon className="w-7 h-7 text-accent mb-4" />
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <p className="text-xl md:text-2xl font-display italic text-center mt-16 max-w-3xl mx-auto text-accent">
          "O problema nunca foi você. Foi a abordagem."
        </p>
      </div>
    </section>
  );
}
