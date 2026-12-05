import { useState } from "react";
import { profile, socials } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const EMPTY_FORM = { name: "", phone: "", email: "", message: "" };
const FORM_ENDPOINT =
  "https://formsubmit.co/ajax/emmanuelzzz123@gmail.com";

function buildMailto(form) {
  const subject = encodeURIComponent(
    `Contacto desde el portfolio — ${form.name || "Nuevo mensaje"}`,
  );
  const body = encodeURIComponent(
    `${form.message}\n\n---\nNombre: ${form.name}\nTeléfono: ${form.phone}\nEmail: ${form.email}`,
  );

  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          message: form.message,
          _subject: `Contacto desde el portfolio — ${form.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || `HTTP ${response.status}`);
      }

      if (data.success === "false") {
        if (/activat/i.test(data.message || "")) {
          setStatus("activation");
          return;
        }

        throw new Error(data.message || "No se pudo enviar");
      }

      setForm(EMPTY_FORM);
      setStatus("success");
    } catch {
      setStatus("error");
    }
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
            <p className="contact__honeypot" hidden>
              <label htmlFor="contact-honey">No completar este campo</label>
              <input
                id="contact-honey"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
              />
            </p>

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

            <button
              className="btn btn--primary"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Enviando..." : "Enviar mensaje"}
              <i className="fa-solid fa-paper-plane" aria-hidden="true" />
            </button>

            <p className="contact__status" role="status" aria-live="polite">
              {status === "success" && (
                <span>
                  ¡Mensaje enviado! Te responderé lo antes posible.
                </span>
              )}
              {status === "activation" && (
                <span>
                  El formulario se está activando. Si necesitas respuesta
                  inmediata,{" "}
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    escríbeme por WhatsApp
                  </a>
                  .
                </span>
              )}
              {status === "error" && (
                <span>
                  No se pudo enviar desde aquí.{" "}
                  <a href={buildMailto(form)}>
                    Abre tu correo con el mensaje listo
                  </a>{" "}
                  o escríbeme por{" "}
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                  .
                </span>
              )}
            </p>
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

            <div className="contact__availability">
              <span className="contact__dot" aria-hidden="true" />
              <div>
                <strong>{profile.availability.label}</strong>
                <p>{profile.availability.detail}</p>
              </div>
            </div>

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
