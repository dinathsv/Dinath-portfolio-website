import { ArrowUp } from "lucide-react";
import { config } from "@/config";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <small>© {new Date().getFullYear()} {config.developer.name}</small>
        <nav aria-label="Footer">
          <a href={`https://github.com/${config.social.github}`}>GitHub</a>
          <a href={config.social.linkedin}>LinkedIn</a>
          <a href={config.contactInfo.find(item => item.label === "Email").link}>Email</a>
          <a className="to-top" href="#top" aria-label="Back to top"><ArrowUp size={16} /></a>
        </nav>
      </div>
    </footer>
  );
}
