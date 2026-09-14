import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import Reveal from "./Reveal";

const SiteFooter = () => (
  <footer id="contact" className="border-t border-border px-5 pb-10 pt-20 md:px-8 md:pt-28">
    <Reveal>
      <p className="eyebrow">Contact</p>
      <h2 className="display-lg mt-5 max-w-4xl">
        Have something
        <br />
        worth making?
      </h2>

      <div className="mt-12 grid gap-10 md:grid-cols-3">
        <div>
          <p className="eyebrow mb-3">Email</p>
          <a href={`mailto:${site.email}`} className="link-underline text-lg">
            {site.email}
          </a>
        </div>

        <div>
          <p className="eyebrow mb-3">Elsewhere</p>
          <ul className="space-y-1.5">
            {site.socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {social.name}
                  <ArrowUpRight size={13} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-3">Based in</p>
          <p className="text-sm text-muted-foreground">{site.location}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Available for freelance and collaborations.
          </p>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All work shown is by {site.name}.
        </p>
        <div className="flex gap-6">
          <Link to="/work" className="hover:text-foreground">
            Work
          </Link>
          <Link to="/about" className="hover:text-foreground">
            About
          </Link>
        </div>
      </div>
    </Reveal>
  </footer>
);

export default SiteFooter;
