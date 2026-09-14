import { useEffect, useMemo, useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import WorkCard from "@/components/WorkCard";
import { DISCIPLINE_FILTERS, projects } from "@/data/projects";

const Work = () => {
  const [filter, setFilter] = useState("everything");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { everything: projects.length };
    projects.forEach((project) => {
      map[project.discipline] = (map[project.discipline] ?? 0) + 1;
    });
    return map;
  }, []);

  const visible = useMemo(
    () => (filter === "everything" ? projects : projects.filter((p) => p.discipline === filter)),
    [filter]
  );

  const filters = DISCIPLINE_FILTERS.filter((f) => (counts[f] ?? 0) > 0);

  return (
    <div className="grain min-h-screen bg-background page-transition">
      <SiteHeader />

      <section className="px-5 pt-28 md:px-8 md:pt-36">
        <p className="eyebrow">Portfolio</p>
        <h1 className="display-lg mt-5">Work</h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
          {projects.length} projects across motion, video, graphic design, retouching, identity,
          print and digital. Filter by discipline.
        </p>
      </section>

      {/* Filters */}
      <div className="sticky top-16 z-40 mt-10 border-y border-border bg-background/90 backdrop-blur-md">
        <div className="scrollbar-hide overflow-x-auto">
          <div className="flex w-max gap-2 px-5 py-3 md:px-8">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={`whitespace-nowrap border px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  filter === item
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
              >
                {item}
                <span className="ml-1.5 opacity-60">{counts[item]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="px-5 pt-10 md:px-8 md:pt-14">
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 80}>
              <WorkCard project={project} index={index} eager={index < 3} />
            </Reveal>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="py-20 text-center text-sm text-muted-foreground">
            Nothing in this discipline yet.
          </p>
        )}
      </section>

      <div className="pt-24 md:pt-32">
        <SiteFooter />
      </div>
    </div>
  );
};

export default Work;
