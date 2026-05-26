import { Check, Leaf } from "lucide-react";
import ingredients from "../../assets/ingredients.jpg";

export default function SolucaoSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <img
            src={ingredients.src}
            alt="Ingredientes naturais da fórmula SlimFit Pro"
            width={1024}
            height={768}
            loading="lazy"
            className="rounded-3xl shadow-2xl"
          />
          <div className="absolute -bottom-6 -right-6 bg-accent text-primary p-6 rounded-2xl shadow-xl max-w-[200px]">
            <div className="text-3xl font-display font-bold">100%</div>
            <div className="text-sm font-medium">
              de ativos naturais selecionados
            </div>
          </div>
        </div>
        <div>
          <span className="text-primary font-medium text-sm uppercase tracking-widest">
            A solução
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold mt-4 mb-6 leading-tight">
            Conheça o <span className="text-primary">SlimFit Pro</span>.
          </h2>
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            Uma fórmula desenvolvida para trabalhar com o seu corpo — não contra
            ele. Combina ativos termogênicos naturais, fibras que controlam o
            apetite e nutrientes que despertam o seu metabolismo no ritmo certo.
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Sem estimulantes agressivos. Sem dietas malucas. Apenas duas
            cápsulas por dia, integradas à sua rotina, fazendo o trabalho
            enquanto você vive.
          </p>
          <div className="space-y-3">
            {[
              "Acelera o metabolismo de forma gradual e segura",
              "Reduz a vontade de doces e a fome emocional",
              "Aumenta a queima de gordura mesmo em repouso",
              "Devolve energia, foco e leveza ao seu dia",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary grid place-items-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
