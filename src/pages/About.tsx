import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import ScrollRevealText from "@/components/ScrollRevealText";
import { disciplines, site, toolkit } from "@/data/site";
import { projects } from "@/data/projects";

const About = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#contact") {
      const el = document.getElementById("contact");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 120);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location]);

  const disciplineCounts = disciplines.map((d) => d.title);

  return (
    <div className="grain min-h-screen bg-background page-transition">
      <SiteHeader />

      <section className="px-5 pt-28 md:px-8 md:pt-36">
        <p className="eyebrow">About</p>
        <h1 className="display-lg mt-5">{site.name}</h1>
        <div className="mt-10 max-w-5xl">
          <ScrollRevealText
            text={`I am a ${site.role.toLowerCase()} working across graphic design, brand identity, editorial layout, photo manipulation, motion graphics and video editing — one practice, built so an idea can be carried from a still frame to a moving one without losing its shape.`}
            className="font-serif text-2xl leading-[1.25] md:text-4xl lg:text-5xl"
          />
        </div>
      </section>

      <section className="grid gap-10 px-5 pt-20 md:grid-cols-12 md:px-8">
        <div className="border-t border-border pt-5 md:col-span-6">
          <p className="eyebrow">How I work</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Every project starts with the same question: what is the one thing this piece has to do?
            From there the craft is decided — a grid for a magazine, a light source for a retouch, a
            timing curve for a logo reveal. The tools change, the standard does not.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            The portfolio currently holds {projects.length} projects: poster and key art, campaign
            creatives, identity systems with full construction documentation, print menus and
            newspaper layouts, jewellery and interior retouching, colourisation studies, logo
            animations, short-form edits, colour grades and long-form conversation editing.
          </p>
        </div>

        <div className="border-t border-border pt-5 md:col-span-5 md:col-start-8">
          <p className="eyebrow">Disciplines</p>
          <ul className="mt-4 space-y-2">
            {disciplineCounts.map((title) => (
              <li key={title} className="text-sm">
                {title}
              </li>
            ))}
          </ul>

          <p className="eyebrow mt-10">Based in</p>
          <p className="mt-3 text-sm">{site.location}</p>
        </div>
      </section>

      <section className="px-5 pt-20 md:px-8">
        <Reveal>
          <div className="border-t border-border pt-5">
            <p className="eyebrow">Software</p>
            <div className="mt-6 grid gap-10 md:grid-cols-2">
              {toolkit.map((group) => (
                <div key={group.group}>
                  <h2 className="font-display text-lg uppercase tracking-[-0.01em]">
                    {group.group}
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool}
                        className="border border-border px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <div className="pt-24 md:pt-32">
        <SiteFooter />
      </div>
    </div>
  );
};

export default About;
