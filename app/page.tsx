import Image from 'next/image'
import Link from 'next/link'
import SiteFooter from '@/components/site/SiteFooter'
import MobileMenu from '@/components/site/MobileMenu'
import TestimonialCarousel from '@/components/site/TestimonialCarousel'
import { DEMO_LINK, NAV_LINKS } from '@/components/site/nav-links'
import { getHomeContent } from '@/lib/calico-api'

export default async function HomePage() {
  const content = await getHomeContent()

  return (
    <>
      <div className="home-hero">
        <header className="home-header-bar">
          <div className="container home-header">
            <Link className="logo logo--light" href="/">
              <span className="logo-mark" aria-hidden="true" />
              Calico
            </Link>
            <nav aria-label="Main" className="site-nav">
              <ul>
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
                <li>
                  <Link className="btn" href={DEMO_LINK.href}>
                    {DEMO_LINK.label}
                  </Link>
                </li>
              </ul>
            </nav>
            <MobileMenu />
          </div>
        </header>

        <section className="container home-hero__inner">
          <div>
            <span className="eyebrow">{content.eyebrow}</span>
            <h1>{content.headline}</h1>
            <p className="lead">{content.lead}</p>
            <div className="home-hero__actions">
              <Link className="btn" href="/contact">
                Book a demo
              </Link>
              <Link className="btn btn--ghost" href="/features">
                See how it works
              </Link>
            </div>
          </div>
          <div className="home-hero__media">
            <Image
              className="home-hero__image"
              src={content.heroImage.src}
              alt={content.heroImage.alt}
              width={content.heroImage.width}
              height={content.heroImage.height}
              sizes="(max-width: 900px) 100vw, 50vw"
              priority
            />
          </div>
        </section>
      </div>

      <section className="trust">
        <div className="container">
          <p>{content.trust.text}</p>
          <ul className="trust-list">
            {content.trust.names.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro">
            <span className="eyebrow">Inside Calico</span>
            <h2>Everything you need to grow on purpose</h2>
          </div>
          {content.featureRows.map((row, index) => (
            <div className={`feature-row ${index % 2 === 1 ? 'feature-row--reverse' : ''}`} key={row.title}>
              <div className="feature-media">
                <Image
                  src={row.image.src}
                  alt={row.image.alt}
                  width={row.image.width}
                  height={row.image.height}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div>
                <h3>{row.title}</h3>
                <p>{row.text}</p>
                <Link href="/features">{row.linkText}</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="section-intro">
            <span className="eyebrow">Growth Playbook</span>
            <h2>{content.playbook.heading}</h2>
            <p className="lead">{content.playbook.lead}</p>
          </div>
          <div className="playbook-grid">
            {content.playbook.cards.map((card) => (
              <Link className="card" href={card.href} key={card.title}>
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  width={card.image.width}
                  height={card.image.height}
                  sizes="(max-width: 900px) 100vw, 33vw"
                />
                <div className="card-body">
                  <span className="card-tag">{card.tag}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">From our customers</span>
          <h2>What owners say after twelve weeks</h2>
          <TestimonialCarousel testimonials={content.testimonials} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <Image
              src={content.cta.image.src}
              alt={content.cta.image.alt}
              width={content.cta.image.width}
              height={content.cta.image.height}
              sizes="100vw"
            />
            <div className="cta-body">
              <h2>{content.cta.heading}</h2>
              <Link className="btn" href="/contact">
                Book a demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
