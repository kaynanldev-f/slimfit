import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";

export default function CtaFinalSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-semibold leading-tight mb-6">
          Sua próxima versão{" "}
          <span className="text-primary italic font-display">já existe</span> —
          ela só está esperando você decidir.
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          Daqui a 30 dias você vai estar exatamente onde está hoje. Ou vai estar
          mais leve, mais disposta, com a autoestima renovada. A escolha começa
          agora.
        </p>
        <a href="#oferta">
          <Button
            size="lg"
            className="rounded-full h-16 px-10 text-lg bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/30 group"
          >
            Sim, quero começar minha mudança
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </a>
        <p className="text-sm text-muted-foreground mt-6">
          Estoque limitado · Garantia de 30 dias · Frete grátis para todo o
          Brasil
        </p>
      </div>
    </section>
  );
}
