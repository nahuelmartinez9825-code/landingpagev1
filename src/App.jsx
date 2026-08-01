import { useEffect, useState } from 'react'

/* ------------------------------------------------------------------ */
/* DATOS DEL NEGOCIO — modificá acá nombres, textos y links            */
/* ------------------------------------------------------------------ */

const WHATSAPP_NUMBER = '543865468239'
const DEFAULT_WA_MESSAGE = 'Hola DINAX TECH, vi su página y quisiera consultar por un producto.'

const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/dinaxtech',
  tiktok: 'https://tiktok.com/@dinaxtech',
  youtube: 'https://youtube.com',
  email: 'mailto:palitokapimix@gmail.com',
  phone: 'tel:+543865468239',
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Italia 610, San Miguel de Tucumán, Tucumán, Argentina'),
}

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Categorías', href: '#categorias' },
  { label: 'Productos', href: '#productos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

const CATEGORIES = [
  {
    id: 'auriculares',
    name: 'Auriculares',
    desc: 'Auriculares con y sin cable para música, llamadas y gaming.',
    icon: 'headphones',
  },
  {
    id: 'microfonos',
    name: 'Micrófonos',
    desc: 'Micrófonos portátiles para streaming, contenido y videollamadas.',
    icon: 'mic',
  },
  {
    id: 'cargadores',
    name: 'Cargadores',
    desc: 'Cargadores rápidos de pared, auto y power banks.',
    icon: 'bolt',
  },
  {
    id: 'cables',
    name: 'Cables y adaptadores',
    desc: 'Cables reforzados y adaptadores para todo tipo de dispositivos.',
    icon: 'cable',
  },
  {
    id: 'soportes',
    name: 'Soportes para celulares',
    desc: 'Soportes de mesa, auto y para trípode.',
    icon: 'stand',
  },
  {
    id: 'accesorios',
    name: 'Accesorios tecnológicos',
    desc: 'Fundas, protectores y accesorios variados para tu equipo.',
    icon: 'spark',
  },
]

const PRODUCTS = [
  { id: 'p1', name: 'Auriculares inalámbricos', desc: 'Sonido libre de cables, ideales para el día a día.', cta: 'Consultar precio' },
  { id: 'p2', name: 'Micrófono portátil', desc: 'Calidad de audio para tus contenidos y streams.', cta: 'Consultar disponibilidad' },
  { id: 'p3', name: 'Cargador rápido', desc: 'Cargá tu celular en minutos, sin esperas.', cta: 'Pedilo por WhatsApp' },
  { id: 'p4', name: 'Cable reforzado', desc: 'Mayor duración y resistencia al uso diario.', cta: 'Consultar precio' },
  { id: 'p5', name: 'Soporte para celular', desc: 'Comodidad para mirar contenido o hacer videollamadas.', cta: 'Consultar disponibilidad' },
  { id: 'p6', name: 'Accesorios para streaming', desc: 'Todo lo que necesitás para empezar a crear contenido.', cta: 'Pedilo por WhatsApp' },
]

const BENEFITS = [
  { title: 'Variedad de productos', desc: 'Amplio catálogo de accesorios tecnológicos.' },
  { title: 'Atención personalizada', desc: 'Te asesoramos antes de que compres.' },
  { title: 'Contacto rápido', desc: 'Respuestas ágiles por WhatsApp.' },
  { title: 'Atención local', desc: 'Ubicados en San Miguel de Tucumán.' },
]

/* ------------------------------------------------------------------ */
/* HELPERS                                                              */
/* ------------------------------------------------------------------ */

function buildWaLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message || DEFAULT_WA_MESSAGE)}`
}

/* ------------------------------------------------------------------ */
/* ICONOS SVG (embebidos, sin dependencias externas)                   */
/* ------------------------------------------------------------------ */

function Icon({ name, size = 22 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }

  switch (name) {
    case 'headphones':
      return (
        <svg {...common}>
          <path d="M3 13a9 9 0 0 1 18 0" />
          <rect x="3" y="13" width="4" height="7" rx="1.5" />
          <rect x="17" y="13" width="4" height="7" rx="1.5" />
        </svg>
      )
    case 'mic':
      return (
        <svg {...common}>
          <rect x="9" y="2" width="6" height="12" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0" />
          <line x1="12" y1="18" x2="12" y2="22" />
          <line x1="8" y1="22" x2="16" y2="22" />
        </svg>
      )
    case 'bolt':
      return (
        <svg {...common}>
          <polygon points="13 2 3 14 11 14 10 22 21 10 13 10 13 2" />
        </svg>
      )
    case 'cable':
      return (
        <svg {...common}>
          <path d="M4 4v4a4 4 0 0 0 4 4h8a4 4 0 0 1 4 4v4" />
          <circle cx="4" cy="4" r="2" />
          <circle cx="20" cy="20" r="2" />
        </svg>
      )
    case 'stand':
      return (
        <svg {...common}>
          <rect x="7" y="3" width="10" height="15" rx="2" />
          <line x1="4" y1="21" x2="20" y2="21" />
          <line x1="12" y1="18" x2="12" y2="21" />
        </svg>
      )
    case 'spark':
      return (
        <svg {...common}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...common} strokeWidth={2}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      )
    case 'whatsapp':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.72.45 3.39 1.3 4.86L2 22l5.36-1.4a9.9 9.9 0 0 0 4.68 1.19h.01c5.46 0 9.9-4.45 9.9-9.9C22 6.45 17.5 2 12.04 2zm5.8 14.13c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.12.11-1.8-.11-.42-.13-.95-.3-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.56-1.17-2.98s.73-2.11 1-2.4c.24-.27.54-.34.72-.34h.5c.16 0 .38-.02.58.45.24.56.8 1.94.87 2.08.07.14.11.3.02.49-.09.19-.14.3-.28.46-.14.16-.28.36-.4.48-.14.14-.28.29-.12.56.16.27.7 1.16 1.51 1.88 1.04.93 1.92 1.22 2.19 1.36.27.14.43.12.58-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.08 1.53.72 1.79.85.27.14.44.2.51.32.07.13.07.72-.17 1.4z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.6 5.82a4.6 4.6 0 0 1-3.77-4.42h-3.2v14.1a2.6 2.6 0 1 1-1.85-2.49V9.7a5.9 5.9 0 1 0 5.05 5.83V9.4a7.8 7.8 0 0 0 3.9 1.05V7.1a4.6 4.6 0 0 1-.13-1.28z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg {...common}>
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <polyline points="3 7 12 13 21 7" />
        </svg>
      )
    case 'phone':
      return (
        <svg {...common}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z" />
        </svg>
      )
    case 'pin':
      return (
        <svg {...common}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      )
    case 'menu':
      return (
        <svg {...common} strokeWidth={2}>
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      )
    case 'close':
      return (
        <svg {...common} strokeWidth={2}>
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      )
    default:
      return null
  }
}

/* ------------------------------------------------------------------ */
/* BOTÓN CON ANIMACIÓN "TEXT ROLL" (igual al de la referencia)         */
/* ------------------------------------------------------------------ */

function RollButton({ href, text, variant = 'dark', external = false, target }) {
  const className = `roll-btn roll-btn--${variant}`
  const props = external
    ? { href, target: target || '_blank', rel: 'noopener noreferrer' }
    : { href }

  return (
    <a className={className} {...props}>
      <span className="roll-btn__label">
        <span className="roll-btn__text">
          <span>{text}</span>
          <span>{text}</span>
        </span>
      </span>
      <span className="roll-btn__circle">
        <Icon name="arrow" size={15} />
      </span>
    </a>
  )
}

/* ------------------------------------------------------------------ */
/* HEADER                                                               */
/* ------------------------------------------------------------------ */

function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <header className="navbar-wrap">
        <div className="navbar">
          <div className="navbar__left">
            <a href="#inicio" className="logo">
              <span className="logo__badge">DX</span>
              <span className="logo__text">DINAX TECH</span>
            </a>
            <nav className="navbar__links">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href}>{l.label}</a>
              ))}
            </nav>
          </div>

          <div className="navbar__right">
            <RollButton
              href={buildWaLink()}
              text="Hablar por WhatsApp"
              variant="orange"
              external
            />
          </div>

          <button
            className="navbar__toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            <Icon name={open ? 'close' : 'menu'} size={18} />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`}>
        <div className="mobile-menu__backdrop" onClick={() => setOpen(false)} />
        <div className="mobile-menu__sheet">
          <nav className="mobile-menu__links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </nav>
          <RollButton
            href={buildWaLink()}
            text="Consultar por WhatsApp"
            variant="orange"
            external
          />
        </div>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* HERO                                                                 */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />
      <div className="hero__grain" />

      <div className="hero__content container">
        <p className="eyebrow">DINAX TECH</p>
        <h1 className="hero__title">
          Tecnología que conecta con vos.
        </h1>
        <p className="hero__subtitle">
          Encontrá auriculares, micrófonos, cargadores y accesorios tecnológicos
          para acompañarte todos los días.
        </p>
        <div className="hero__cta">
          <RollButton href="#productos" text="Ver productos" variant="orange" />
          <RollButton
            href={buildWaLink()}
            text="Consultar por WhatsApp"
            variant="dark"
            external
          />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* SOBRE DINAX TECH                                                     */
/* ------------------------------------------------------------------ */

function About() {
  return (
    <section id="nosotros" className="section section--white">
      <div className="container">
        <div className="badge-row">
          <span className="badge-num">1</span>
          <span className="badge-pill">Sobre DINAX TECH</span>
        </div>

        <h2 className="section-title">
          Accesorios tecnológicos pensados
          <br className="only-desktop" /> para tu día a día.
        </h2>

        <div className="about__grid">
          <p className="about__text">
            En DINAX TECH buscamos acercarte accesorios tecnológicos prácticos,
            modernos y funcionales. Te ayudamos a encontrar el producto adecuado
            para tu celular, tus contenidos, tu trabajo o tu entretenimiento.
          </p>
          <div className="about__visual">
            <div className="about__panel about__panel--sm">
              <Icon name="headphones" size={40} />
            </div>
            <div className="about__panel about__panel--lg">
              <Icon name="bolt" size={48} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* CATEGORÍAS                                                           */
/* ------------------------------------------------------------------ */

function Categories() {
  return (
    <section id="categorias" className="section section--gray">
      <div className="container">
        <div className="badge-row">
          <span className="badge-num">2</span>
          <span className="badge-pill">Nuestras categorías</span>
        </div>
        <h2 className="section-title">Encontrá lo que necesitás</h2>

        <div className="grid grid--3">
          {CATEGORIES.map((cat) => (
            <div className="card" key={cat.id}>
              <div className="card__icon">
                <Icon name={cat.icon} size={30} />
              </div>
              <h3 className="card__title">{cat.name}</h3>
              <p className="card__desc">{cat.desc}</p>
              <a
                className="card__link"
                href={buildWaLink(`Hola DINAX TECH, quisiera consultar por ${cat.name.toLowerCase()}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar por WhatsApp
                <Icon name="arrow" size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* PRODUCTOS DESTACADOS                                                 */
/* ------------------------------------------------------------------ */

function Products() {
  return (
    <section id="productos" className="section section--white">
      <div className="container">
        <div className="badge-row">
          <span className="badge-num">3</span>
          <span className="badge-pill">Productos destacados</span>
        </div>
        <h2 className="section-title">Nuestros productos</h2>

        <div className="grid grid--3">
          {PRODUCTS.map((p) => (
            <div className="product-card" key={p.id}>
              <div className="product-card__media">
                <Icon name="spark" size={34} />
              </div>
              <h3 className="card__title">{p.name}</h3>
              <p className="card__desc">{p.desc}</p>
              <a
                className="product-card__btn"
                href={buildWaLink(`Hola DINAX TECH, quisiera consultar por ${p.name.toLowerCase()}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={16} />
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* BENEFICIOS                                                           */
/* ------------------------------------------------------------------ */

function Benefits() {
  return (
    <section className="section section--dark">
      <div className="container">
        <div className="badge-row">
          <span className="badge-num badge-num--light">4</span>
          <span className="badge-pill badge-pill--light">Por qué elegirnos</span>
        </div>
        <h2 className="section-title section-title--light">Beneficios DINAX TECH</h2>

        <div className="grid grid--4">
          {BENEFITS.map((b) => (
            <div className="benefit" key={b.title}>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* CTA                                                                  */
/* ------------------------------------------------------------------ */

function CtaBanner() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <h2>¿Buscás algún accesorio en particular?</h2>
        <p>Contanos qué necesitás y te asesoramos antes de que compres.</p>
        <RollButton
          href={buildWaLink()}
          text="Iniciar consulta por WhatsApp"
          variant="orange"
          external
        />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* CONTACTO                                                             */
/* ------------------------------------------------------------------ */

function Contact() {
  return (
    <section id="contacto" className="section section--white">
      <div className="container">
        <div className="badge-row">
          <span className="badge-num">5</span>
          <span className="badge-pill">Contacto</span>
        </div>
        <h2 className="section-title">Hablemos</h2>

        <div className="contact__grid">
          <ul className="contact__list">
            <li>
              <Icon name="whatsapp" size={18} />
              <a href={buildWaLink()} target="_blank" rel="noopener noreferrer">
                +54 3865 468239
              </a>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <a href={SOCIAL_LINKS.email}>palitokapimix@gmail.com</a>
            </li>
            <li>
              <Icon name="pin" size={18} />
              <a href={SOCIAL_LINKS.maps} target="_blank" rel="noopener noreferrer">
                Italia 610, San Miguel de Tucumán
              </a>
            </li>
          </ul>

          <div className="contact__socials">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Icon name="instagram" size={20} />
            </a>
            <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <Icon name="tiktok" size={20} />
            </a>
            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <Icon name="youtube" size={20} />
            </a>
            <a href={SOCIAL_LINKS.maps} target="_blank" rel="noopener noreferrer" className="contact__maps-btn">
              <Icon name="pin" size={16} />
              Ver en Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* FOOTER                                                               */
/* ------------------------------------------------------------------ */

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__brand">DINAX TECH</p>
          <p className="footer__slogan">"Tecnología que conecta con vos."</p>
        </div>

        <div className="footer__socials">
          <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Icon name="instagram" size={18} />
          </a>
          <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
            <Icon name="tiktok" size={18} />
          </a>
          <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <Icon name="youtube" size={18} />
          </a>
          <a href={SOCIAL_LINKS.phone} aria-label="Teléfono">
            <Icon name="phone" size={18} />
          </a>
          <a href={SOCIAL_LINKS.email} aria-label="Correo">
            <Icon name="mail" size={18} />
          </a>
        </div>

        <div className="footer__legal">
          <p>Italia 610, San Miguel de Tucumán, Tucumán, Argentina</p>
          <p>© {year} DINAX TECH. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/* APP                                                                  */
/* ------------------------------------------------------------------ */

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Categories />
        <Products />
        <Benefits />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
