import { Plus, Download, ArrowUpRight } from "lucide-react";
export function PageHeading({ title, description, action, onAction }) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">OBE MANAGEMENT</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action && (
        <button className="btn btn-primary" onClick={onAction}>
          <Plus size={16} />
          {action}
        </button>
      )}
    </div>
  );
}
export function Card({ title, children, action }) {
  return (
    <section className="card">
      <div className="card-heading">
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
export function Status({ children, tone = "success" }) {
  return <span className={`status status-${tone}`}>{children}</span>;
}
export function StatCard({ label, value, detail, tone = "blue", icon: Icon }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>{Icon && <Icon size={19} />}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {detail && (
        <div className="stat-detail">
          {detail} <ArrowUpRight size={13} />
        </div>
      )}
    </div>
  );
}
export function ProgressRow({ label, value, color = "green", status }) {
  return (
    <div className="progress-row">
      <b>{label}</b>
      <div className="progress-track">
        <div
          className={`progress-fill ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <strong className="progress-value">{value}%</strong>
      {status && (
        <Status tone={status === "CQI" ? "danger" : "success"}>{status}</Status>
      )}
    </div>
  );
}
export function ExportButton() {
  return (
    <button className="btn btn-light">
      <Download size={15} /> Export
    </button>
  );
}
export function EmptyHint({ children }) {
  return <div className="empty-hint">{children}</div>;
}
