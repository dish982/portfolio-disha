import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Code2, BarChart2, Database, Wrench } from "lucide-react";
import Tilt from "./components/Tilt";

export const skillsData = [
  {
    category: "Development",
    description: "Frontend, backend and styling technologies I use to build web applications.",
    icon: "code",
    skills: [
      { name: "HTML", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", proficiency: 90 },
      { name: "CSS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", proficiency: 85 },
      { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", proficiency: 70 },
      { name: "Node.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", proficiency: 55 },
      { name: "Express", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", proficiency: 55 },
      { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", proficiency: 20 },
      { name: "Tailwind", img: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg", proficiency: 45 },
      { name: "Next.js", img: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/nextdotjs.svg", proficiency: 45 },
    ]
  },
  {
    category: "Data & Analysis",
    description: "Data analysis and visualization using Python ecosystem.",
    icon: "chart",
    skills: [
      { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", proficiency: 40 },
      { name: "Pandas", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg", proficiency: 75 },
      { name: "NumPy", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg", proficiency: 50 },
      { name: "EDA", img: "https://img.icons8.com/color/48/analytics.png", proficiency: 75 },
    ]
  },
  {
    category: "Database",
    description: "Databases I work with to store and manage data.",
    icon: "db",
    skills: [
      { name: "MongoDB", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", proficiency: 55 },
      { name: "MySQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", proficiency: 50 },
    ]
  },
  {
    category: "Tools",
    description: "Tools and platforms that help me build and ship efficiently.",
    icon: "tool",
    skills: [
      { name: "Git", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", proficiency: 65 },
      { name: "GitHub", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", proficiency: 65 },
      { name: "Postman", img: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg", proficiency: 60 },
      { name: "Shopify", img: "https://www.vectorlogo.zone/logos/shopify/shopify-icon.svg", proficiency: 80 },
    ]
  }
];

// look of each stacked card (uses your existing theme classes)
const cardStyles = [
  { Icon: Code2, bg: "bg-surface", text: "text-red-wine", muted: "text-red-wine/60", border: "border-line" },
  { Icon: BarChart2, bg: "bg-sage-soft", text: "text-sage-ink", muted: "text-sage-ink/70", border: "border-line" },
  { Icon: Database, bg: "bg-blush", text: "text-red-wine", muted: "text-red-wine/60", border: "border-line" },
  { Icon: Wrench, bg: "bg-feature", text: "text-on-feature", muted: "text-on-feature/70", border: "border-transparent" },
];

function StackCard({ data, style, index, total, progress }) {
  // as later cards slide over this one, it shrinks a little
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const { Icon } = style;

  return (
    <div
      className="sticky mb-10 md:mb-16"
      style={{ top: `${96 + index * 20}px` }}
    >
      <motion.div
        style={{ scale, transformOrigin: "top center" }}
        className={`${style.bg} ${style.text} ${style.border} border rounded-3xl shadow-xl p-6 md:p-10 grid md:grid-cols-[1fr_1.5fr] gap-8 md:gap-12`}
      >
        {/* left: big number + title */}
        <div className="flex flex-col justify-start gap-4 md:gap-6">
          <div className="flex items-center justify-between">
            <span className={`text-6xl md:text-8xl font-black tracking-tighter leading-none ${style.muted}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <Icon size={32} strokeWidth={2} className={style.muted} />
          </div>
          <div>
            <h3 className="text-3xl md:text-5xl font-black tracking-tight leading-none">{data.category}</h3>
            <p className={`mt-2 text-sm md:text-base ${style.muted}`}>{data.description}</p>
          </div>
        </div>

        {/* right: skill tiles */}
        <div className="grid grid-cols-3 md:grid-cols-4 gap-3 md:gap-4 content-center">
          {data.skills.map((skill) => (
            <div key={skill.name} className="flex flex-col items-center gap-2">
              <Tilt className="w-full aspect-square bg-white border border-red-wine/5 rounded-2xl p-3 flex items-center justify-center shadow-sm select-none">
                <img src={skill.img} alt={skill.name} className="w-9 h-9 md:w-10 md:h-10 object-contain" />
              </Tilt>
              <span className="text-[11px] font-bold">{skill.name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function Skills() {
  const stack = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stack,
    offset: ["start start", "end end"],
  });

  return (
    <div id="skills" className="pt-16 pb-10">
      {/* heading */}
      <div className="max-w-6xl mx-auto px-5">
        <span className="font-bold text-xs uppercase tracking-widest text-sage-ink">My Skills</span>
        {/* parent triggers (it never moves); child slides up inside the clip */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="overflow-hidden pb-2"
        >
          <motion.h2
            variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-heading font-black tracking-tighter leading-[0.95] text-6xl md:text-8xl mt-2"
          >
            What I build with.
          </motion.h2>
        </motion.div>
        <p className="text-red-wine mt-3 mb-10">
          Technologies and tools I use to build, analyze, and solve real-world problems.
        </p>
      </div>

      {/* stacking cards: do NOT put overflow-hidden on this or any parent */}
      <div ref={stack} className="max-w-6xl mx-auto px-5">
        {skillsData.map((cat, i) => (
          <StackCard
            key={cat.category}
            data={cat}
            style={cardStyles[i]}
            index={i}
            total={skillsData.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </div>
  );
}

export default Skills;