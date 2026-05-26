import {
  ArrowRight,
  Activity,
  Clock,
  Flame,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import heroProduct from "../../assets/hero-product.jpg";
import { Button } from "../ui/Button";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-sm text-primary mb-6">
            <Sparkles className="w-4 h-4" />
            Fórmula 100% natural · Sem efeitos colaterais
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] mb-6">
            Emagreça com{" "}
            <em className="text-primary not-italic italic">leveza</em>,
            <br />
            viva com <span className="text-primary">energia</span>.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
            SlimFit Pro acelera seu metabolismo, controla a fome e devolve sua
            disposição — tudo com uma fórmula natural que cabe na sua rotina.
            Sem dietas extremas. Sem promessas vazias.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <a href="#oferta">
              <Button
                size="lg"
                className="rounded-full h-14 px-8 text-base bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 group"
              >
                Quero meu SlimFit Pro
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="w-5 h-5 text-primary" />
              Garantia de 30 dias
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-primary" /> Ingredientes naturais
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" /> 2 cápsulas por dia
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" /> Resultado contínuo
            </div>
          </div>
        </div>

        <div
          className="relative animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-accent/40 to-primary/10 rounded-[3rem] blur-2xl" />
          <div className="relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-accent/20 to-primary/5 p-8">
            <img
              src={heroProduct.src}
              alt="Frasco SlimFit Pro com ingredientes naturais"
              width={1024}
              height={1024}
              className="w-full h-auto animate-float drop-shadow-2xl"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 bg-card border border-border shadow-xl rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 grid place-items-center">
              <Flame className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">
                Termogênico natural
              </div>
              <div className="font-semibold text-sm">Ativa em 30min</div>
            </div>
          </div>
          <div className="absolute -top-4 -right-4 bg-card border border-border shadow-xl rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/30 grid place-items-center">
              <Leaf className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Composição</div>
              <div className="font-semibold text-sm">100% Natural</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
