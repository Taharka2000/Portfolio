/* eslint-disable @next/next/no-img-element -- export statique (output: "export") : next/image n'optimise pas ici */
import { Icon } from "@/components/Icon";
import { SiteHeader } from "@/components/SiteHeader";
import {
  aboutFacts,
  education,
  experience,
  featuredProject,
  heroFacts,
  profile,
  projects,
  skills,
} from "@/lib/content";

const year = new Date().getFullYear();

export default function Home() {
  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      <SiteHeader />

      <main id="contenu">
        {/* Hero : split asymétrique 7/5 */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="container">
            <div className="hero__grid">
              <div className="hero__text">
                <p className="kicker">
                  {profile.role}, {profile.location}
                </p>
                <h1 id="hero-title" className="hero__title">
                  {profile.name}
                </h1>
                <p className="hero__lead">{profile.lead}</p>
                <div className="hero__actions">
                  <a href={profile.cv} className="button button--primary" download>
                    <Icon name="download" />
                    Télécharger le CV
                  </a>
                  <a href="#contact" className="button button--secondary">
                    Me contacter
                  </a>
                </div>
                <ul className="social-list" aria-label="Profils en ligne">
                  <li>
                    <a href={profile.github} className="icon-button" target="_blank" rel="noopener noreferrer" aria-label="GitHub (nouvel onglet)">
                      <Icon name="github" />
                    </a>
                  </li>
                  <li>
                    <a href={profile.linkedin} className="icon-button" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (nouvel onglet)">
                      <Icon name="linkedin" />
                    </a>
                  </li>
                </ul>
              </div>

              <figure className="hero__figure">
                <img src="/images/sammba.JPG" alt={`Portrait de ${profile.name}`} width={1213} height={2000} />
              </figure>
            </div>

            <dl className="hero__facts">
              {heroFacts.map((fact) => (
                <div key={fact.label} className="hero__fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* À propos : split titre / prose */}
        <section className="section" id="a-propos" aria-labelledby="a-propos-title">
          <div className="container split">
            <h2 id="a-propos-title" className="section__title">
              À propos
            </h2>
            <div className="split__body">
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="prose">
                  {paragraph}
                </p>
              ))}
              <dl className="meta-grid">
                {aboutFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Expérience : liste datée */}
        <section className="section" id="experience" aria-labelledby="experience-title">
          <div className="container">
            <h2 id="experience-title" className="section__title section__title--spaced">
              Expérience
            </h2>
            <ol className="dated-list">
              {experience.map((job) => (
                <li key={job.role + job.company} className="dated-list__item">
                  <div className="dated-list__date">
                    <span>{job.period}</span>
                    {job.current && <span className="badge">En cours</span>}
                  </div>
                  <div className="dated-list__body">
                    <h3 className="item-title">{job.role}</h3>
                    <p className="item-subtitle">
                      {job.company}, {job.type}
                    </p>
                    <p className="item-text">{job.description}</p>
                    {job.links && (
                      <ul className="link-row">
                        {job.links.map((link) => (
                          <li key={link.href}>
                            <a href={link.href} className="text-link" target="_blank" rel="noopener noreferrer">
                              {link.label}
                              <Icon name="arrow-up-right" className="icon icon--sm" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Projets : bento, un projet phare */}
        <section className="section" id="projets" aria-labelledby="projets-title">
          <div className="container">
            <h2 id="projets-title" className="section__title section__title--spaced">
              Projets
            </h2>
            <div className="bento">
              <article className="card card--featured">
                <p className="card__kind">{featuredProject.kind}</p>
                <h3 className="card__title card__title--lg">{featuredProject.title}</h3>
                <p className="card__text">{featuredProject.description}</p>
                {featuredProject.highlights && (
                  <ul className="feature-list">
                    {featuredProject.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
                <div className="card__footer">
                  {featuredProject.tags && (
                    <ul className="tag-list" aria-label="Technologies">
                      {featuredProject.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}
                  <div className="card__actions">
                    <a href={featuredProject.link.href} className="button button--primary" target="_blank" rel="noopener noreferrer">
                      {featuredProject.link.label}
                      <Icon name="arrow-up-right" />
                    </a>
                    {featuredProject.secondaryLink && (
                      <a href={featuredProject.secondaryLink.href} className="button button--secondary" target="_blank" rel="noopener noreferrer">
                        {featuredProject.secondaryLink.label}
                        <Icon name="arrow-up-right" />
                      </a>
                    )}
                  </div>
                </div>
              </article>

              {projects.map((project) => (
                <article key={project.title} className="card">
                  <p className="card__kind">{project.kind}</p>
                  <h3 className="card__title">{project.title}</h3>
                  <p className="card__text">{project.description}</p>
                  <div className="card__footer">
                    {project.tags && (
                      <ul className="tag-list" aria-label="Technologies">
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    )}
                    <a href={project.link.href} className="text-link" target="_blank" rel="noopener noreferrer">
                      {project.link.label}
                      <Icon name="arrow-up-right" className="icon icon--sm" />
                      <span className="visually-hidden"> : {project.title}</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Compétences : index tabulaire */}
        <section className="section" id="competences" aria-labelledby="competences-title">
          <div className="container">
            <h2 id="competences-title" className="section__title section__title--spaced">
              Compétences
            </h2>
            <dl className="index-table">
              {skills.map((row) => (
                <div key={row.group} className="index-table__row">
                  <dt>{row.group}</dt>
                  <dd>
                    <ul className="chip-list">
                      {row.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Formation : formation en cours en tête, puis grille 2 x 2 */}
        <section className="section" id="formation" aria-labelledby="formation-title">
          <div className="container">
            <h2 id="formation-title" className="section__title section__title--spaced">
              Formation
            </h2>
            <ol className="edu-grid">
              {education.map((item) => (
                <li key={item.school + item.program} className={item.current ? "edu edu--current" : "edu"}>
                  <div className="edu__period">
                    <span>{item.period}</span>
                    {item.current && <span className="badge">En cours</span>}
                  </div>
                  <h3 className="item-title">{item.program}</h3>
                  <p className="item-subtitle">{item.school}</p>
                  {item.detail && <p className="item-text">{item.detail}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact : bandeau inversé pleine largeur */}
        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="container contact__grid">
            <div>
              <h2 id="contact-title" className="contact__title">
                Un projet, une mission ou une question&nbsp;?
              </h2>
              <p className="contact__text">
                Écrivez-moi par email, ou retrouvez-moi sur LinkedIn et GitHub.
              </p>
              <a href={`mailto:${profile.email}`} className="button button--inverse">
                <Icon name="mail" />
                Écrire un email
              </a>
            </div>
            <ul className="contact-list">
              <li>
                <a href={`mailto:${profile.email}`} className="contact-list__link">
                  <Icon name="mail" />
                  <span>{profile.email}</span>
                </a>
              </li>
              <li>
                <a href={profile.phoneHref} className="contact-list__link">
                  <Icon name="phone" />
                  <span>{profile.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={profile.linkedin} className="contact-list__link" target="_blank" rel="noopener noreferrer">
                  <Icon name="linkedin" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a href={profile.github} className="contact-list__link" target="_blank" rel="noopener noreferrer">
                  <Icon name="github" />
                  <span>GitHub</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <p>
            © {year} {profile.name}
          </p>
          <a href="#top" className="text-link">
            Retour en haut
            <Icon name="arrow-up" className="icon icon--sm" />
          </a>
        </div>
      </footer>
    </>
  );
}
