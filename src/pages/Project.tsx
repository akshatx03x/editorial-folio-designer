import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import MediaFrame from "@/components/MediaFrame";
import { getProjectById, projects } from "@/data/projects";

const Project = () => {
  const { id } = useParams<{ id: string }>();
  const project = getProjectById(id || "");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="grain min-h-screen bg-background">
        <SiteHeader />
        <div className="px-5 pt-40 md:px-8">
          <h1 className="display-lg">Project not found</h1>
          <Link to="/work" className="link-underline mt-6 inline-block text-sm text-muted-foreground">
            Back to work
          </Link>
        </div>
      </div>
    );
  }

  const index = projects.findIndex((p) => p.id === project.id);
  const prev = index > 0 ? projects[index - 1] : projects[projects.length - 1];
  const next = index < projects.length - 1 ? projects[index + 1] : projects[0];

  return (
    <div className="grain min-h-screen bg-background page-transition">
      <SiteHeader />

      <article>
        {/* Title block */}
        <header className="px-5 pt-28 md:px-8 md:pt-36">
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
            Work
          </Link>

          <p className="eyebrow mt-8">{project.discipline}</p>
          <h1 className="display-lg mt-4 max-w-5xl">{project.title}</h1>
          <p className="mt-6 max-w-2xl font-serif text-xl leading-[1.3] md:text-2xl">
            {project.summary}
          </p>
        </header>

        {/* Cover */}
        <div className="mt-10 px-5 md:px-8">
          <MediaFrame item={project.cover} alt={project.title} eager />
        </div>

        {/* Meta + write-up */}
        <section className="grid gap-10 px-5 pt-14 md:grid-cols-12 md:px-8">
          <dl className="grid grid-cols-2 gap-6 border-t border-border pt-5 md:col-span-4 md:grid-cols-1">
            <div>
              <dt className="eyebrow">Year</dt>
              <dd className="mt-1.5 text-sm">{project.year}</dd>
            </div>
            {project.client && (
              <div>
                <dt className="eyebrow">Client</dt>
                <dd className="mt-1.5 text-sm">{project.client}</dd>
              </div>
            )}
            <div>
              <dt className="eyebrow">Tools</dt>
              <dd className="mt-1.5 text-sm">{project.tools.join(", ")}</dd>
            </div>
            <div className="col-span-2 md:col-span-1">
              <dt className="eyebrow">Tags</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="border-t border-border pt-5 md:col-span-7 md:col-start-6">
            <p className="text-base leading-relaxed text-foreground/90 md:text-lg">
              {project.description}
            </p>
            {project.rationale && (
              <>
                <p className="eyebrow mt-10">Approach</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.rationale}
                </p>
              </>
            )}
          </div>
        </section>

        {/* Gallery */}
        <section className="px-5 pt-20 md:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            {project.media.map((item, i) => (
              <Reveal
                key={`${item.src}-${i}`}
                delay={(i % 2) * 80}
                className={item.ratio === "landscape" ? "md:col-span-2" : ""}
              >
                <MediaFrame item={item} alt={item.caption ?? project.title} fixedRatio={false} />
                {item.caption && (
                  <p className="pt-3 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {item.caption}
                  </p>
                )}
              </Reveal>
            ))}
          </div>
        </section>

        {/* Prev / next */}
        <nav className="mt-24 grid grid-cols-2 border-t border-border">
          <Link
            to={`/project/${prev.id}`}
            className="group border-r border-border px-5 py-10 md:px-8"
          >
            <p className="eyebrow flex items-center gap-2">
              <ArrowLeft size={12} className="transition-transform duration-300 group-hover:-translate-x-1" />
              Previous
            </p>
            <p className="font-display mt-3 text-base uppercase leading-tight group-hover:text-accent md:text-2xl">
              {prev.title}
            </p>
          </Link>
          <Link to={`/project/${next.id}`} className="group px-5 py-10 text-right md:px-8">
            <p className="eyebrow flex items-center justify-end gap-2">
              Next
              <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
            </p>
            <p className="font-display mt-3 text-base uppercase leading-tight group-hover:text-accent md:text-2xl">
              {next.title}
            </p>
          </Link>
        </nav>
      </article>

      <SiteFooter />
    </div>
  );
};

export default Project;
