const nav = [
  { href: "#problem", label: "Why" },
  { href: "#products", label: "Products" },
  { href: "#colorways", label: "Colorways" },
  { href: "#waitlist", label: "Waitlist" },
];

export function Nav() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-black/5 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#top" className="font-display text-xl font-extrabold tracking-tight">
          Pop<span className="text-primary">Wrists</span>
          <span className="text-primary">.</span>
        </a>
        <nav className="hidden flex-1 justify-center md:flex">
          <ul className="flex items-center gap-8 text-sm font-semibold text-muted-foreground">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#waitlist"
          className="shrink-0 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition-colors hover:bg-primary sm:px-5"
        >
          Join Waitlist
        </a>
      </div>
    </header>
  );
}
