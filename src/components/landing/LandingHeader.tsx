import { Leaf } from "lucide-react";
import { Button } from "../ui/Button";

export default function LandingHeader() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-primary grid place-items-center">
            <Leaf className="w-5 h-5 text-accent" />
          </div>
          <span className="font-display text-xl font-semibold">
            SlimFit Pro
          </span>
        </div>
        <a href="#oferta">
          <Button
            size="sm"
            className="rounded-full bg-primary hover:bg-primary/90 hidden sm:inline-flex"
          >
            Quero começar
          </Button>
        </a>
      </div>
    </header>
  );
}
