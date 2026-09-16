import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import WorkCard from "@/components/WorkCard";
import MediaFrame from "@/components/MediaFrame";
import { projects, type MediaItem } from "@/data/projects";
import { disciplines, site, toolkit } from "@/data/site";

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const shortForm = projects.find((p) => p.id === "short-form-edits");
  const heroMedia: MediaItem | undefined =
    shortForm?.media.find((m) => m.ratio === "landscape") ?? shortForm?.cover;
  const grid = projects
    .filter((p) => p.id !== "zara-fragrance-film" && p.id !== "short-form-edits")
    .slice(0, 12);

  const marqueeItems = [...disciplines, ...disciplines];


  return (
    <div className="grain min-h-screen bg-background page-transition">
      <SiteHeader />

      {/* Hero */}
      <section className="px-5 pt-28 md:px-8 md:pt-36">
        <p className="eyebrow">
          {site.role} — {site.location}
        </p>

        <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
          <h1 className="display-xl md:col-span-8">
            Ishaan
            <br />
            <span className="text-accent">Sharma</span>
          </h1>

          {shortForm && heroMedia && (
            <Link
              to={`/project/${shortForm.id}`}
              className="group block hover-media md:col-span-4 md:justify-self-end md:w-[80%]"
            >
              <MediaFrame item={heroMedia} alt={shortForm.title} eager />
              <div className="flex items-baseline justify-between gap-3 pt-3">
                <p className="text-xs uppercase tracking-[0.2em] group-hover:text-accent">
                  {shortForm.title}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {shortForm.year}
                </p>
              </div>
            </Link>
          )}
        </div>

        <div className="mt-10 grid gap-8 border-t border-border pt-6 md:grid-cols-12">
          <p className="font-serif text-2xl leading-[1.25] md:col-span-7 md:text-4xl">
            Design, motion and image-making held to one standard: every frame has to earn its
            place.
          </p>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-sm leading-relaxed text-muted-foreground">
              A portfolio spanning posters and key art, brand identity systems, editorial and print
              layout, photo retouching, logo animation and video editing — {projects.length} selected
              projects built across the Adobe suite.
            </p>
            <Link
              to="/work"
              className="group mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em]"
            >
              View all work
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </div>
      </section>


      {/* Selected work */}
      <section className="px-5 pt-24 md:px-8 md:pt-32">
        <div className="flex items-end justify-between border-b border-border pb-5">
          <h2 className="display-md">Selected work</h2>
          <Link to="/work" className="link-underline text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground">
            All {projects.length}
          </Link>
        </div>

        <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {grid.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 90}>
              <WorkCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Disciplines */}
      <section className="px-5 pt-24 md:px-8 md:pt-32">
        <div className="border-b border-border pb-5">
          <p className="eyebrow">What I do</p>
          <h2 className="display-md mt-4">Six disciplines, one eye</h2>
        </div>

        <ul>
          {disciplines.map((discipline, index) => (
            <Reveal as="li" key={discipline.title} delay={index * 40}>
              <div className="grid gap-4 border-b border-border py-8 md:grid-cols-12 md:gap-8">
                <p className="eyebrow md:col-span-1">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="font-display text-xl uppercase leading-[1.05] tracking-[-0.02em] md:col-span-4 md:text-3xl">
                  {discipline.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:col-span-4">
                  {discipline.blurb}
                </p>
                <ul className="flex flex-wrap gap-2 md:col-span-3">
                  {discipline.services.map((service) => (
                    <li
                      key={service}
                      className="border border-border px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Marquee */}
      <section className="marquee mt-20 overflow-hidden border-y border-border py-6">
        <div className="marquee-track">
          {marqueeItems.map((item, index) => (
            <span
              key={`${item.title}-${index}`}
              className="font-display whitespace-nowrap px-6 text-lg uppercase tracking-[-0.01em] text-muted-foreground md:text-2xl"
            >
              {item.title}
              <span className="px-6 text-accent">/</span>
            </span>
          ))}
        </div>
      </section>

      {/* Toolkit */}
      <section className="px-5 pt-24 md:px-8 md:pt-32">
        <Reveal>
          <p className="eyebrow">Toolkit</p>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {toolkit.map((group) => (
              <div key={group.group} className="border-t border-border pt-5">
                <h3 className="font-display text-lg uppercase tracking-[-0.01em]">{group.group}</h3>
                <ul className="mt-4 space-y-1.5">
                  {group.tools.map((tool) => (
                    <li key={tool} className="text-sm text-muted-foreground">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <div className="pt-24 md:pt-32">
        <SiteFooter />
      </div>
    </div>
  );
};

export default Home;
