import { ArrowRight, Leaf, ShieldCheck, Sparkles, Star } from "lucide-react";
import heroProduct from "../../assets/hero-product.jpg";
import { Button } from "../ui/Button";

export default function OfertaSection() {
  return (
    <section
      id="oferta"
      className="py-24 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-accent/50 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-primary text-sm font-semibold mb-6">
            <Star className="w-4 h-4 fill-current" />
            Oferta de lançamento · Por tempo limitado
          </div>
          <h2 className="text-4xl md:text-6xl font-semibold leading-tight">
            Comece hoje. <br className="md:hidden" />
            <span className="text-accent">Sinta a diferença em 30 dias.</span>
          </h2>
        </div>

        <div className="bg-card text-card-foreground rounded-3xl p-8 md:p-12 shadow-2xl max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src={heroProduct.src}
                alt="SlimFit Pro"
                className="rounded-2xl w-full"
                loading="lazy"
              />
            </div>
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-accent/30 text-primary text-xs font-semibold mb-4">
                KIT 3 MESES · MAIS ESCOLHIDO
              </div>
              <h3 className="font-display text-2xl font-semibold mb-2">
                SlimFit Pro Tratamento Completo
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                3 frascos + e-book exclusivo de receitas termogênicas + plano de
                rotina leve.
              </p>

              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-muted-foreground line-through text-lg">
                  De R$ 597
                </span>
              </div>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-sm">12x de</span>
                <span className="text-5xl font-display font-bold text-primary">
                  R$ 24
                </span>
                <span className="text-muted-foreground">,70</span>
              </div>
              <div className="text-sm text-muted-foreground mb-6">
                ou{" "}
                <span className="font-semibold text-foreground">
                  R$ 247 à vista
                </span>{" "}
                · frete grátis
              </div>

              <a
                href="https://api.whatsapp.com/send?phone=5584996926834&text=Ol%C3%A1%21%20Tenho%20interesse%20no%20SlimFit%20Pro%20e%20quero%20saber%20mais%20detalhes%20sobre%20o%20produto%20e%20a%20oferta%20dispon%C3%ADvel.%20Pode%20me%20ajudar%3F"
                className="block"
              >
                <Button
                  size="lg"
                  className="w-full h-14 rounded-full text-base font-semibold bg-primary hover:bg-primary/90 shadow-xl shadow-primary/30 group"
                >
                  Garantir minha transformação
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>

              <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
                <ShieldCheck className="w-4 h-4 text-primary" />
                Garantia incondicional de 30 dias
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mt-10 max-w-3xl mx-auto">
            {[
              { icon: ShieldCheck, t: "Compra 100% segura" },
              { icon: Leaf, t: "Fórmula natural certificada" },
              { icon: Sparkles, t: "Bônus exclusivos inclusos" },
            ].map((x) => (
              <div
                key={x.t}
                className="flex items-center gap-3 px-5 py-4 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10"
              >
                <x.icon className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm font-medium">{x.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
