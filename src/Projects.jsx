import { motion } from 'framer-motion'
import { SiGithub } from "@icons-pack/react-simple-icons";
import { ArrowUpRight } from "lucide-react";
import projectImg2 from "./assets/projectImg2.png";
import projectImg3 from "./assets/uber_choropleth.png";
import projectImg4 from "./assets/wordweave-preview.png";
import projectImg6 from "./assets/stitchbydisha.png";
import projectImg7 from "./assets/plant-disease.png";
import projectImg8 from "./assets/projectImg8.png";
import StickyHorizontal from "./components/StickyHorizontal";

// Order matters: strongest / most role-relevant first. The first item is shown as the featured card.
// links: first link is the primary button, the rest are secondary. Use label "GitHub" to get the GitHub icon.
const projectDetails = [
  {
    title: "WordWeave",
    description:
      "A full-stack MERN blogging platform: sign up, write, edit and delete posts, mark them public or private (enforced on the server), and search across blogs. React frontend, Express/Mongoose REST API, session-based auth and 21 automated API tests, deployed on Render with MongoDB Atlas.",
    date: "May 2026 - Nov 2026",
    tools: ["React", "Node.js", "Express", "MongoDB", "Tailwind", "Jest"],
    links: [
      { label: "Live demo", href: "https://wordweave-2yk8.onrender.com" },
      { label: "GitHub", href: "https://github.com/dish982/WordWeave" },
    ],
    image: projectImg4,
  },
  {
    title: "Multi-Crop Plant Disease Detection",
    description:
      "A deep learning model that detects plant diseases across multiple crops from leaf images, using the PlantifyDR dataset. Supports early detection and smarter crop health management.",
    date: "September 2026",
    tools: ["Python", "TensorFlow", "Keras", "MobileNetV3Small", "TensorFlow.js", "Next.js"],
    links: [
      {
        label: "Notebook",
        href: "https://colab.research.google.com/drive/1TiE25TFcegYhvkbvIyET8W_eqVGwEDHg?usp=sharing",
      },
    ],
    image: projectImg7,
  },
  {
    title: "Uber Dataset Analysis",
    description:
      "Exploratory data analysis and distance-based fare prediction on about 200,000 ride records.",
    date: "December 2025",
    tools: ["Python", "Pandas", "NumPy"],
    links: [
      {
        label: "Notebook",
        href: "https://colab.research.google.com/drive/1nMXuyyEzMh1r_Pfhlprxe2taUxX7YGqQ?usp=sharing",
      },
    ],
    image: projectImg3,
  },
  {
    title: "Cross-Stitch Business Database",
    description:
      "A normalized 14-table MySQL schema for a cross-stitch shop, with keys and constraints, joins, group by/having, subqueries, a view and a trigger that updates stock automatically.",
    date: "2025",
    tools: ["MySQL", "SQL"],
    links: [{ label: "GitHub", href: "https://github.com/dish982/cross-stitch-dbms" }],
    image: projectImg8,
  },
  {
    title: "Scentivia Perfumes",
    description:
      "Built during my internship: Shopify theme customization and UI/UX improvements for a luxury perfume brand, including exact brand hex codes and faster development with Shopify Sidekick.",
    date: "May 2026",
    tools: ["Shopify", "Liquid", "Shopify Sidekick"],
    links: [{ label: "Visit site", href: "https://scentivia.shop/" }],
    image: projectImg2,
  },
  {
    title: "StitchByDisha",
    description:
      "A Shopify store for my cross-stitch work, where I explored product management, inventory tracking and Liquid theme structure. The store is still in development mode and password protected, so message me in the Contact section for the access key.",
    date: "May 2026",
    tools: ["Shopify", "Liquid"],
    links: [{ label: "Visit store", href: "https://stitchbydisha.myshopify.com" }],
    image: projectImg6,
  },
];

function LinkButtons({ links }) {
  return (
    <div className="flex flex-wrap gap-3 mt-auto pt-2">
      {links.map((link, i) => {
        const isPrimary = i === 0;
        const isGithub = link.label === "GitHub";
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              "inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-colors " +
              (isPrimary
                ? "bg-feature text-on-feature hover:opacity-90"
                : "border border-line text-heading hover:bg-blush")
            }
          >
            {isGithub && <SiGithub size={16} />}
            {link.label}
            {!isGithub && <ArrowUpRight size={16} />}
          </a>
        );
      })}
    </div>
  );
}

function ToolPills({ tools }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tools.map((tech) => (
        <span
          key={tech}
          className="px-3 py-1 bg-sage-soft text-sage-ink rounded-full text-xs font-semibold"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function Projects() {
  return (
    <div id="projects">
      <div className="max-w-6xl mx-auto px-5 pt-16 pb-6">
        <span className="font-bold text-xs uppercase tracking-widest text-sage-ink">My Projects</span>
        {/* parent triggers (it never moves, so it can be seen); child slides up inside the clip */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="overflow-hidden pb-3"
        >
          <motion.h2
            variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-heading font-black tracking-tighter leading-[1.05] text-4xl sm:text-6xl md:text-8xl mt-2"
          >
            Things I've built.
          </motion.h2>
        </motion.div>
        <p className="text-ink-muted mt-3">Full-stack apps, data work and client projects.</p>
      </div>

      <StickyHorizontal>
        {projectDetails.map((project) => (
          <article
            key={project.title}
            className="w-[300px] md:w-[420px] shrink-0 flex flex-col bg-cream border border-line rounded-3xl overflow-hidden shadow-sm"
          >
            <div className="h-44 md:h-52 bg-oat-milk">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top" />
            </div>
            <div className="p-5 flex flex-col gap-3 flex-1">
              <div>
                <h3 className="text-xl md:text-2xl text-heading">{project.title}</h3>
                <span className="text-ink-muted text-sm">{project.date}</span>
              </div>
              <p className="text-ink text-sm leading-relaxed">{project.description}</p>
              <ToolPills tools={project.tools} />
              <LinkButtons links={project.links} />
            </div>
          </article>
        ))}
      </StickyHorizontal>
    </div>
  );
}

export default Projects; 