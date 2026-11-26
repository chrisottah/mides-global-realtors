import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
};

/** Dark title band shared by the inner pages. Pair it with <Navbar variant="transparent" />. */
export default function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-20 pt-36 text-white md:pb-28 md:pt-44">
      <div
        className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
        aria-hidden
      />
      <div className="wrap">
        <p className="eyebrow animate-fade-up text-accent-light">{eyebrow}</p>
        <h1
          className="animate-fade-up mt-4 max-w-3xl font-serif text-5xl font-semibold leading-[1.05] md:text-7xl"
          style={{ animationDelay: "100ms" }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
