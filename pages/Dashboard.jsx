import {
  BookOpen,
  Target,
  GraduationCap,
  AlertTriangle,
  FolderCheck,
  ClipboardList,
  GitBranch,
} from "lucide-react";
import {
  PageHeading,
  Card,
  StatCard,
  ProgressRow,
  Status,
} from "../components/UI";
export default function Dashboard() {
  return (
    <>
      <PageHeading
        title="OBE Dashboard"
        description="At-a-glance program, attainment and evidence status."
      />
      <div className="stats-grid">
        <StatCard
          label="Courses"
          value="42"
          detail="Across active program"
          icon={BookOpen}
        />
        <StatCard
          label="CLOs"
          value="126"
          tone="teal"
          detail="Course outcomes"
          icon={Target}
        />
        <StatCard
          label="PLOs"
          value="12"
          tone="navy"
          detail="Program outcomes"
          icon={GraduationCap}
        />
        <StatCard
          label="Below Target"
          value="3"
          tone="red"
          detail="Require attention"
          icon={AlertTriangle}
        />
      </div>
      <div className="dashboard-grid">
        <Card title="Attainment Overview">
          <div className="overview-list">
            <ProgressRow label="CLO Attainment" value={78} />
            <ProgressRow label="PLO Attainment" value={72} color="teal" />
            <ProgressRow label="KPI Attainment" value={75} color="blue" />
          </div>
          <div className="card-footnote">
            Attainment figures shown here are sample UI data, not calculated
            academic results.
          </div>
        </Card>
        <Card title="Evidence Readiness">
          <div className="readiness-list">
            <div>
              <span>
                <FolderCheck size={17} />
                Course E-Folders
              </span>
              <Status>38 / 42 complete</Status>
            </div>
            <div>
              <span>
                <ClipboardList size={17} />
                E-SAR Sections
              </span>
              <Status tone="warning">8 / 10 ready</Status>
            </div>
            <div>
              <span>
                <GitBranch size={17} />
                CQI Actions
              </span>
              <Status tone="warning">6 open</Status>
            </div>
          </div>
        </Card>
      </div>
      <Card
        title="Recent OBE Activity"
        action={<span className="muted small">Sample activity</span>}
      >
        <div className="activity-list">
          <div>
            <span className="activity-dot blue-dot" />
            <div>
              <b>Course CLOs updated</b>
              <small>Software Engineering · Today</small>
            </div>
            <Status>Completed</Status>
          </div>
          <div>
            <span className="activity-dot amber-dot" />
            <div>
              <b>CQI action requires review</b>
              <small>Lab Performance · Yesterday</small>
            </div>
            <Status tone="warning">In progress</Status>
          </div>
        </div>
      </Card>
    </>
  );
}
