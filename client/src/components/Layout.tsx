import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Overview" },
    { href: "/experience", label: "Experience" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-primary selection:text-primary-foreground">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-2xl tracking-tighter hover:text-primary transition-colors">
              <div className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center text-lg">
                D
              </div>
              <span>Dhruba.</span>
            </a>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary uppercase tracking-widest",
                    location === item.href
                      ? "text-primary border-b-2 border-primary pb-1"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button Placeholder - can be expanded later */}
          <div className="md:hidden">
            <span className="text-2xl">☰</span>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t py-12 bg-muted/30">
        <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-bold mb-4 tracking-tight">Dhruba Chakraborty</h3>
            <p className="text-muted-foreground max-w-xs">
              Senior Software Engineer specializing in distributed systems, Java ecosystem, and cloud architecture.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-muted-foreground">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com/dhrubacb" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href="mailto:dhrubachakraborty1995@gmail.com" className="hover:text-primary transition-colors">
                  Email
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-muted-foreground">Location</h4>
            <p className="text-sm text-muted-foreground">
              Kuala Lumpur, Malaysia
            </p>
          </div>
        </div>
        <div className="container mt-12 pt-8 border-t text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Dhruba Chakraborty. Designed with Swiss Precision.
        </div>
      </footer>
    </div>
  );
}
