const steps = [
  { code: "01", title: "Understand", copy: "Clarify the user problem, requirements, data, and expected outcome." },
  { code: "02", title: "Design", copy: "Plan the component structure, API contract, database model, and application flow." },
  { code: "03", title: "Build", copy: "Implement the interface, business logic, authentication, and integrations." },
  { code: "04", title: "Verify", copy: "Test responsive behaviour, API responses, edge cases, and production readiness." },
];

export default function ArchitectureFlow() {
  return (
    <div className="architecture-flow">
      {steps.map((step) => (
        <article key={step.code}>
          <span>{step.code}</span><h3>{step.title}</h3><p>{step.copy}</p>
        </article>
      ))}
    </div>
  );
}
