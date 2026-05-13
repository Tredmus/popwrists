import { Instagram } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="px-5 sm:px-8 py-12 border-t border-foreground/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="font-display font-extrabold text-xl">
          Pop<span className="text-primary">Wrists</span>
          <span className="text-primary">.</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-foreground/60">
          <a
            href="https://instagram.com/popwrists"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
          >
            <Instagram className="size-4" /> @popwrists
          </a>
          <span>popwrists.com</span>
        </div>
        <p className="text-xs text-foreground/40 text-center sm:text-right max-w-xs">
          Not affiliated with Audemars Piguet or Swatch. Royal Pop is their thing — this is just an
          accessory.
        </p>
      </div>
    </footer>
  );
}