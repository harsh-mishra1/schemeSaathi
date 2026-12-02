import { useDeferredValue, useMemo, useState } from "react";
import { Search, ArrowRight, ExternalLink, Building2, MessageCircle, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CATEGORIES, SCHEMES, type Scheme } from "@/data/schemes";
import { Link, navigate, usePathname } from "@/lib/router";
import { cn } from "@/lib/utils";

const BY_SLUG = new Map(SCHEMES.map((s) => [s.slug, s]));

function Tag({ children }: { children: string }) {
  return (
    <span className="px-2.5 py-1 rounded-md bg-secondary/20 text-[10px] font-bold uppercase tracking-wide text-foreground/80">
      {children}
    </span>
  );
}

function SchemeCard({ scheme }: { scheme: Scheme }) {
  const shown = scheme.tags.slice(0, 4);
  const extra = scheme.tags.length - shown.length;
  return (
    <Link
      href={`/schemes/${scheme.slug}`}
      scroll={false}
      className="group flex flex-col h-full rounded-3xl p-6 bg-gradient-to-br from-white to-secondary/10 border border-border/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-primary/40 transition-all"
    >
      <div className="flex flex-wrap gap-1.5 mb-4">
        {shown.map((t) => <Tag key={t}>{t}</Tag>)}
        {extra > 0 && <Tag>{`+${extra}`}</Tag>}
      </div>
      <h3 className="text-lg font-black uppercase leading-snug text-foreground line-clamp-2">{scheme.name}</h3>
      <p className="mt-2 text-xs font-bold uppercase tracking-wide text-primary line-clamp-3">{scheme.tagline}</p>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">{scheme.description}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
        View details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </span>
    </Link>
  );
}

function Section({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <h4 className="text-sm font-black uppercase tracking-wide text-foreground mb-2">{title}</h4>
      <ul className="space-y-1.5">
        {items.map((i) => (
          <li key={i} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SchemeDetail({ scheme, onClose }: { scheme: Scheme | undefined; onClose: () => void }) {
  return (
    <Dialog open={!!scheme} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-0">
        {scheme && (
          <>
            <div className="p-6 sm:p-8 bg-gradient-to-br from-secondary/20 to-white border-b border-border/60">
              <div className="flex flex-wrap gap-1.5 mb-4 pr-6">
                {scheme.tags.map((t) => <Tag key={t}>{t}</Tag>)}
              </div>
              <DialogTitle className="text-2xl font-black uppercase leading-tight">{scheme.name}</DialogTitle>
              <DialogDescription className="mt-2 text-sm font-bold uppercase tracking-wide text-primary">
                {scheme.tagline}
              </DialogDescription>
              <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <Building2 className="w-4 h-4" /> {scheme.ministry}
              </p>
            </div>
            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-sm text-foreground/80 leading-relaxed">{scheme.description}</p>
              <Section title="Benefits" items={scheme.benefits} />
              <Section title="Eligibility" items={scheme.eligibility} />
              <Section title="How to apply" items={scheme.howToApply} />
              <Section title="Documents required" items={scheme.documents} />
              <p className="text-xs text-muted-foreground border-t border-border pt-4">
                Rules and amounts are revised from time to time. Always confirm on the official portal before applying.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={scheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-bold hover:bg-primary/90 transition-colors"
                >
                  Official website <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={`https://wa.me/14155238886?text=${encodeURIComponent(`Am I eligible for ${scheme.name}?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3 font-bold text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> Check eligibility on WhatsApp
                </a>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default function Schemes() {
  const path = usePathname();
  const slug = path.startsWith("/schemes/") ? path.slice("/schemes/".length) : undefined;
  const selected = slug ? BY_SLUG.get(slug) : undefined;

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All Schemes");
  const q = useDeferredValue(query.trim().toLowerCase());

  const results = useMemo(
    () =>
      SCHEMES.filter(
        (s) =>
          (category === "All Schemes" || s.categories.includes(category as Scheme["categories"][number])) &&
          (!q ||
            s.name.toLowerCase().includes(q) ||
            s.tagline.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            s.ministry.toLowerCase().includes(q) ||
            s.tags.some((t) => t.toLowerCase().includes(q))),
      ),
    [q, category],
  );

  const chips = ["All Schemes", ...CATEGORIES];

  return (
    <div className="min-h-screen bg-warm-mesh pt-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-6xl font-display font-black text-foreground">Scheme Directory</h1>
          <p className="mt-4 text-lg text-muted-foreground font-medium max-w-2xl mx-auto">
            Browse {SCHEMES.length} major Central Government schemes. Tap any card for benefits, eligibility and how to apply.
          </p>
        </div>

        {/* Search + filters */}
        <div className="sticky top-20 z-30 rounded-3xl bg-white/90 backdrop-blur-lg border border-border/60 shadow-[0_8px_30px_rgb(0,0,0,0.05)] p-3 flex flex-col md:flex-row gap-3 md:items-center">
          <label className="relative flex items-center md:w-72 shrink-0">
            <Search className="absolute left-4 w-4 h-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search schemes, ministry, tags…"
              className="w-full rounded-2xl bg-muted/60 pl-10 pr-9 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/40"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-3 text-muted-foreground hover:text-foreground" aria-label="Clear search">
                <X className="w-4 h-4" />
              </button>
            )}
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1 -mb-1 [scrollbar-width:thin]">
            {chips.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  "shrink-0 rounded-2xl px-4 py-2.5 text-sm font-bold transition-colors",
                  category === c ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-muted/60 text-foreground/70 hover:bg-muted",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 mb-4 text-sm font-semibold text-muted-foreground">
          Showing {results.length} of {SCHEMES.length} schemes
        </p>

        {results.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((s) => <SchemeCard key={s.slug} scheme={s} />)}
          </div>
        ) : (
          <div className="text-center py-20 text-muted-foreground font-medium">
            No schemes match your search.{" "}
            <button className="text-primary font-bold" onClick={() => { setQuery(""); setCategory("All Schemes"); }}>
              Reset filters
            </button>
          </div>
        )}
      </section>

      <SchemeDetail scheme={selected} onClose={() => navigate("/schemes", { scroll: false })} />
    </div>
  );
}
