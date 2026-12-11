import type { Project } from "@/constants/projects";

export function WorkflowPreview({ project }: { project: Project }) {
  const stages = project.study.architecture;
  const accent = project.kind === "Professional" ? "#d6c39c" : project.kind === "Academic" ? "#99d2bf" : "#acbde8";
  return (
    <div className="workflow-preview" style={{ "--ink": accent } as React.CSSProperties}>
      <span className="workflow-label">Workflow illustration</span>
      {project.slug === "ai-workforce-scheduler" && <div className="roster-demo" aria-label="Illustrative roster for three shifts over seven days">
        {["Morning", "Evening", "Night"].map((shift, row) => <div key={shift}><small>{shift}</small>
          {Array.from({ length: 7 }, (_, day) => <i key={day} style={{ opacity: (day + row) % 3 ? .8 : .3 }} />)}
        </div>)}
      </div>}
      {project.slug === "skin-care-assistant" && <div className="preview-readout"><strong>94.52%</strong><span>Peak validation accuracy<br />23 skin-condition categories</span></div>}
      {project.slug === "enterprise-ai-assistant" && <div className="preview-readout"><strong>Q → A</strong><span>Company knowledge<br />Session-aware retrieval</span></div>}
      <div className="workflow-stages">
        {stages.map(({ step }, index) => (
          <div className="workflow-step" key={step} style={{ "--delay": `${index * 230}ms` } as React.CSSProperties}>
            <span className="workflow-node" aria-hidden="true"><i /></span>
            <span>{step}</span>
          </div>
        ))}
      </div>
      <span className="workflow-tool">{project.stack.slice(0, 2).join("  /  ")}</span>
    </div>
  );
}
