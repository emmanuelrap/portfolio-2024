import { useState } from "react";
import { profile, socials } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const EMPTY_FORM = { name: "", phone: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setSent(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Contacto desde el portfolio — ${form.name}`,
    );
    const body = encodeURIComponent(
      `${form.message}\n\n---\nNombre: ${form.name}\nTeléfono: ${form.phone}\nEmail: ${form.email}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contacto" className="section">
      <div className="container">
        <SectionHeading
          kicker="Contacto"
          title="¿Trabajamos juntos?"
          description="Cuéntame qué necesitas y te responderé lo antes posible."
        />

        <div className="contact">
          <form className="contact__form reveal" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="contact-name">Nombre</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Tu nombre"
                autoComplete="name"
                required
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="contact-phone">Teléfono</label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                placeholder="Tu número telefónico"
                autoComplete="tel"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="tu@email.com"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Mensaje</label>
              <textarea
                id="contact-message"
                name="message"
                rows="6"
                placeholder="Cuéntame sobre tu proyecto..."
                required
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button className="btn btn--primary" type="submit">
              Enviar mensaje
              <i className="fa-solid fa-paper-plane" aria-hidden="true" />
            </button>

            {sent && (
              <p className="contact__status" role="status">
                Se abrió tu cliente de correo con el mensaje listo para enviar.
              </p>
            )}
          </form>

          <aside className="contact__info reveal">
            <h3>Información de contacto</h3>
            <ul className="contact__list">
              <li>
                <span className="contact__icon">
                  <i className="fa-solid fa-location-dot" aria-hidden="true" />
                </span>
                <div>
                  <strong>Ubicación</strong>
                  <p>{profile.location}</p>
                </div>
              </li>
              <li>
                <span className="contact__icon">
                  <i className="fa-solid fa-mobile-screen" aria-hidden="true" />
                </span>
                <div>
                  <strong>Teléfono</strong>
                  <p>
                    <a href={profile.phoneHref}>{profile.phone}</a>
                  </p>
                </div>
              </li>
              <li>
                <span className="contact__icon">
                  <i className="fa-solid fa-envelope" aria-hidden="true" />
                </span>
                <div>
                  <strong>Email</strong>
                  <p>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </p>
                </div>
              </li>
            </ul>

            <ul className="socials socials--left" aria-label="Redes sociales">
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
          </aside>
        </div>
      </div>
    </section>
  );
}
