import { Leaf } from "lucide-react";

export default function LandingFooter() {
  return (
    <footer className="border-t border-border py-10 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-primary grid place-items-center">
            <Leaf className="w-4 h-4 text-accent" />
          </div>
          <span className="font-display font-semibold text-foreground">
            SlimFit Pro
          </span>
        </div>
        <p>© 2026 SlimFit Pro. Todos os direitos reservados.</p>
        <p>Este produto não substitui alimentação balanceada.</p>
      </div>
    </footer>
  );
}
