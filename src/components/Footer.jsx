import { profile, socials } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand">{profile.brand}</p>

        <ul className="socials" aria-label="Redes sociales">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <i className={social.icon} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <p className="footer__copy">
          © {year} {profile.name}. Todos los derechos reservados.
        </p>

        <a
          className="footer__top"
          href="#inicio"
          aria-label="Volver arriba"
        >
          <i className="fa-solid fa-angles-up" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
