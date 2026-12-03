// @ts-nocheck
import { Link } from '@tanstack/react-router';
import { prototypeUrl, campusPrototypeUrl } from '@/data/caseStudies';
import campusTransitImageAsset from '@/assets/transit-screen-1.png.asset.json';
const campusTransitImage = campusTransitImageAsset.url;
import h2goImageAsset from '@/assets/h2go-cover-final.png.asset.json';
const h2goImage = h2goImageAsset.url;

const projects = [
  {
    visual: 'hydration',
    image: h2goImage,
    imageAlt:
      'H2Go Today screen showing daily hydration progress, Log water button, streak and points.',
    layout: 'lead',
    type: 'UX/UI case study',
    status: 'Prototype',
    year: '2025',
    title: 'H2Go',
    description:
      'A reminder-to-reward hydration system shaped through peer research, usability testing, and interface iteration.',
    role: 'UI design + prototyping',
    tags: ['Figma', 'User Testing', 'Interaction Design'],
    slug: 'h2go',
    actions: [
      { label: 'View case study', slug: 'h2go' },
      { label: 'Open prototype', href: prototypeUrl, external: true },
    ],
  },
  {
    visual: 'transit',
    image: campusTransitImage,
    imageAlt:
      'Campus Transit mobile app showing favorite bus routes and arrival times.',
    layout: 'secondary',
    type: 'UX/UI case study',
    status: 'Prototype',
    year: '2025',
    title: 'Campus Transit',
    description:
      'A focused route-planning concept refined around arrival accuracy, capacity, favorites, and fast rider decisions.',
    role: 'UI design + prototyping',
    tags: ['Research', 'Usability Testing', 'Mobile UI'],
    slug: 'campus-transit',
    actions: [
      { label: 'View case study', slug: 'campus-transit' },
      { label: 'Open prototype', href: campusPrototypeUrl, external: true },
    ],
  },
  // Upcoming project drafts - uncomment when ready to publish:
  // {
  //   visual: 'comics',
  //   layout: 'upcoming',
  //   type: 'Front-end project',
  //   year: 'In progress',
  //   title: 'Comic Book Collection',
  //   description:
  //     'A visual collection interface for browsing, organizing, and displaying a personal comic book library.',
  //   role: 'Front-end design + development',
  //   tags: ['Front-end', 'Collection Design', 'Visual UI'],
  //   status: 'Details coming soon',
  // },
];

function ProjectVisual({ project }) {
  return (
    <div
      className={`project-image-panel visual-${project.visual}`}
      aria-hidden={project.image ? undefined : true}
    >
      {project.image ? (
        <div className="project-phone-crop">
          <img
            className="project-card-image"
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : (
        <>
          <div className="visual-shape visual-shape-one" />
          <div className="visual-shape visual-shape-two" />
        </>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-shell content-section">
        <div className="section-heading projects-heading" data-reveal>
          <h2>My work</h2>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article
              className={`project-card project-card-${project.layout}`}
              key={project.title}
              style={{ '--stagger': `${index * 90}ms` }}
              data-reveal
            >
              {project.slug ? (
                <Link
                  className="project-visual-link"
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  aria-label={`View ${project.title} case study`}
                >
                  <ProjectVisual project={project} />
                </Link>
              ) : (
                <ProjectVisual project={project} />
              )}
              <div className="project-card-body">
                <h3>
                  {project.slug ? (
                    <Link to="/projects/$slug" params={{ slug: project.slug }}>{project.title}</Link>
                  ) : (
                    project.title
                  )}
                </h3>
                <p>{project.description}</p>
              </div>
              {project.slug && (
                <div className="card-actions">
                  <Link to="/projects/$slug" params={{ slug: project.slug }}>
                    View case study
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
