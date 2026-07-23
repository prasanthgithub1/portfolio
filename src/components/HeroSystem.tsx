export default function HeroSystem() {
  return (
    <div className="hero-system" aria-label="Java full stack developer illustration">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="code-window">
        <div className="window-top"><i /><i /><i /><span>Portfolio.java</span></div>
        <pre><code><span className="syntax-purple">public class</span> <span className="syntax-blue">Developer</span> {`{`}\n  <span className="syntax-purple">String</span> name = <span className="syntax-green">&quot;Hari Prasanth&quot;</span>;\n  <span className="syntax-purple">String</span>[] stack = {`{`}\n    <span className="syntax-green">&quot;Java&quot;</span>, <span className="syntax-green">&quot;Spring Boot&quot;</span>,\n    <span className="syntax-green">&quot;React.js&quot;</span>, <span className="syntax-green">&quot;MySQL&quot;</span>\n  {`}`};\n\n  <span className="syntax-purple">void</span> <span className="syntax-blue">build</span>() {`{`}\n    ship(<span className="syntax-green">&quot;Scalable solutions&quot;</span>);\n  {`}`}\n{`}`}</code></pre>
      </div>
      <span className="floating-chip chip-java">Java</span>
      <span className="floating-chip chip-react">React</span>
      <span className="floating-chip chip-spring">Spring Boot</span>
      <div className="hero-stat stat-one"><strong>8.1</strong><span>CGPA</span></div>
      <div className="hero-stat stat-two"><strong>Top 100</strong><span>Hack4Purpose</span></div>
    </div>
  );
}
