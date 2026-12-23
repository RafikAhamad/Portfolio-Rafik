import { ArrowUp } from "lucide-react";
import { profile } from "./../../data/portfolio";
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; CSS.
        </p>
        <a href="#top" className="footer__top" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
