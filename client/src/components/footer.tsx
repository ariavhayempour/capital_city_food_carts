import { useLocation } from "wouter";
import { scrollToSectionId } from "@/lib/utils";

export default function SiteContactFooter() {
  const [location, setLocation] = useLocation();

  const scrollToSection = (sectionId: string) => {
    // If we're not on the homepage, navigate there first with hash
    if (location !== '/') {
      setLocation(`/#${sectionId}`);
      return;
    }

    // If we're on the homepage, scroll to the section
    scrollToSectionId(sectionId);
  };

  return (
    <footer className="footer-background">
      <div className="footer-container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              Capital City Food Carts
            </div>
            <p className="footer-description">
              The single source for food carts in and around Madison, Wisconsin. Real hours, real menus, real good food.
            </p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <button onClick={() => scrollToSection('home')}>Home</button>
            <button onClick={() => scrollToSection('carts')}>Food Carts</button>
            <button onClick={() => scrollToSection('about')}>About</button>
            <button onClick={() => scrollToSection('contact')}>Contact</button>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright-text">&copy; 2026 Capital City Food Carts. Madison, WI.</p>
          <p className="footer-made-with">Made with ❤️ and 🧀</p>
        </div>
      </div>
    </footer>
  );
}
