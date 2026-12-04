import { projects } from "@/constants/projects";

export default function PortafolioPage() {
  return (
    <main className="min-h-screen bg-[var(--cream-100)] pt-28 pb-20">
      <section className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="border-b border-[var(--cream-300)] pb-8 mb-14">
          <p className="text-xs uppercase tracking-[0.15em] text-[var(--ink-faint)] mb-3 font-light">
            Trabajo realizado
          </p>

          <h1
            className="text-4xl md:text-6xl tracking-[-0.04em] text-[var(--ink)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Portafolio
          </h1>

          <p className="mt-3 text-base md:text-lg font-light text-[var(--ink-muted)] max-w-2xl leading-relaxed">
            Proyectos desarrollados para fortalecer la presencia digital, con foco en diseño, contenido y usabilidad.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-20">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group border-b border-[var(--cream-300)] pb-10"
            >
              {/* Imagen */}
              <a
                href={project.link}
                target={project.link.startsWith("http") ? "_blank" : undefined}
                rel={project.link.startsWith("http") ? "noopener noreferrer" : undefined}
                className="block overflow-hidden rounded-lg border border-[var(--cream-300)]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>

              {/* Info */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs uppercase tracking-[0.1em] text-[var(--ink-faint)] font-light">
                    {project.client}
                  </p>

                  <span className="text-xs text-[var(--ink-faint)] font-light">
                    {project.year}
                  </span>
                </div>

                <h2
                  className="text-2xl md:text-3xl tracking-[-0.02em] text-[var(--ink)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {project.title}
                </h2>

                <p className="mt-4 text-sm md:text-base font-light text-[var(--ink-muted)] leading-relaxed">
                  {project.description}
                </p>

                {/* Link */}
                <div className="mt-6">
                  <a
                    href={project.link}
                    target={project.link.startsWith("http") ? "_blank" : undefined}
                    rel={project.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-xs uppercase tracking-[0.15em] font-medium text-[var(--ink-faint)] hover:text-[var(--ink)] transition-colors duration-200 underline underline-offset-4 decoration-[var(--cream-300)] hover:decoration-[var(--ink)]"
                  >
                    Ver proyecto →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}