import Reveal from "@/components/Reveal";
import { skills } from "@/data/portfolio";

export default function SkillsUniverse() {
  return (
    <div className="skills-grid">
      {skills.map((group, index) => (
        <Reveal className="skill-card" key={group.name} style={{ transitionDelay: `${index * 55}ms` }}>
          <div className="skill-card-top"><span className="skill-icon">{group.code}</span><span className="skill-index">0{index + 1}</span></div>
          <h3>{group.name}</h3>
          <p>{group.description}</p>
          <div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
        </Reveal>
      ))}
    </div>
  );
}
