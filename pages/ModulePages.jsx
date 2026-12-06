import { useState } from "react";
import {
  Plus,
  Search,
  Check,
  Minus,
  FileText,
  Users,
  FolderOpen,
  ClipboardCheck,
  BarChart3,
  MessageSquare,
  Settings,
  Download,
  Upload,
} from "lucide-react";
import {
  PageHeading,
  Card,
  Status,
  ExportButton,
  EmptyHint,
} from "../components/UI";
import { outcomes, clos, attainment } from "../data/mockData";
function Table({ headers, rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Tabs({ items, active, onChange }) {
  return (
    <div className="tabs">
      {items.map((x) => (
        <button
          key={x}
          className={active === x ? "selected" : ""}
          onClick={() => onChange(x)}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
export function ProgramSetup() {
  const [tab, setTab] = useState("PLOs");
  const [items, setItems] = useState(outcomes);
  const [show, setShow] = useState(false);
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  function add() {
    if (code.trim() && title.trim()) {
      setItems([...items, { code, title, status: "Active" }]);
      setCode("");
      setTitle("");
      setShow(false);
    }
  }
  return (
    <>
      <PageHeading
        title="Program & OBE Setup"
        description="Configure PEOs, PLOs, KPIs and program-level mappings."
      />
      <Card title="Program Outcome Configuration">
        <Tabs
          items={["PEOs", "PLOs", "KPIs", "Mappings"]}
          active={tab}
          onChange={setTab}
        />
        <div className="section-title-row">
          <div>
            <h3>
              {tab === "PLOs"
                ? "Program Learning Outcomes (PLOs)"
                : tab === "PEOs"
                  ? "Program Educational Objectives (PEOs)"
                  : tab === "KPIs"
                    ? "Key Performance Indicators (KPIs)"
                    : "Program-level Mappings"}
            </h3>
            <p className="muted">
              Manage approved {tab} for the selected program.
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => setShow(!show)}>
            <Plus size={16} /> Add {tab.slice(0, -1)}
          </button>
        </div>
        {show && (
          <div className="inline-form">
            <input
              placeholder="Code (e.g. PLO-05)"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <input
              placeholder="Outcome title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button className="btn btn-primary" onClick={add}>
              Save
            </button>
          </div>
        )}
        {tab === "PLOs" ? (
          <div className="outcome-list">
            {items.map((o) => (
              <div className="outcome-row" key={o.code}>
                <b>{o.code}</b>
                <span>{o.title}</span>
                <Status>{o.status}</Status>
              </div>
            ))}
          </div>
        ) : (
          <EmptyHint>
            {tab} configuration interface placeholder. Add approved department
            data when available.
          </EmptyHint>
        )}
      </Card>
    </>
  );
}
export function Courses() {
  return (
    <>
      <PageHeading
        title="Course & CLO Management"
        description="Manage theory/lab courses, CLOs, Bloom levels and mapping status."
        action="Add Course"
        onAction={() =>
          alert(
            "Course form will be connected in the next implementation step.",
          )
        }
      />
      <Card title="Course: Software Engineering">
        <div className="course-meta">
          <span>
            <b>Instructor:</b> Dr. XYZ
          </span>
          <span>
            <b>Semester:</b> 5
          </span>
          <span>
            <b>Credit Hours:</b> 3
          </span>
          <Status tone="teal">Theory Course</Status>
        </div>
        <div className="section-title-row">
          <h3>Course Learning Outcomes</h3>
          <button
            className="btn btn-primary"
            onClick={() => alert("CLO creation form will be added next.")}
          >
            <Plus size={16} /> Add CLO
          </button>
        </div>
        <div className="clo-list">
          {clos.map((c) => (
            <div className="clo-row" key={c.code}>
              <b>{c.code}</b>
              <span>{c.title}</span>
              <Status tone="navy">{c.bloom}</Status>
              <Status tone="teal">{c.plo}</Status>
            </div>
          ))}
        </div>
      </Card>
      <Card title="Course Catalogue">
        <Table
          headers={[
            "Course Code",
            "Course Title",
            "Type",
            "Credit Hours",
            "Status",
          ]}
          rows={[
            [
              "SE-301",
              "Software Engineering",
              "Theory",
              3,
              <Status>Active</Status>,
            ],
            [
              "SE-302",
              "Software Engineering Lab",
              "Lab",
              1,
              <Status>Active</Status>,
            ],
            [
              "SE-305",
              "Database Systems",
              "Theory",
              3,
              <Status>Active</Status>,
            ],
          ]}
        />
      </Card>
    </>
  );
}
export function Mapping() {
  const [cells, setCells] = useState({
    "0-0": true,
    "1-1": true,
    "1-2": true,
    "2-2": true,
    "2-3": true,
  });
  const plos = ["PLO-1", "PLO-2", "PLO-3", "PLO-4", "PLO-5"];
  return (
    <>
      <PageHeading
        title="CLO - PLO Mapping Matrix"
        description="Map each course CLO to relevant program learning outcomes."
      />
      <Card title="Software Engineering - Mapping Matrix">
        <div className="mapping-wrap">
          <table className="mapping-table">
            <thead>
              <tr>
                <th>CLO</th>
                {plos.map((p) => (
                  <th key={p}>{p}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {clos.map((c, i) => (
                <tr key={c.code}>
                  <td>
                    <b>{c.code}</b>
                  </td>
                  {plos.map((p, j) => {
                    const key = `${i}-${j}`;
                    return (
                      <td key={p}>
                        <button
                          className={`map-cell ${cells[key] ? "mapped" : ""}`}
                          onClick={() =>
                            setCells({ ...cells, [key]: !cells[key] })
                          }
                        >
                          {cells[key] ? (
                            <Check size={15} />
                          ) : (
                            <Minus size={15} />
                          )}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="card-footnote">
          Select a cell to toggle a mapping in this frontend demonstration.
          Final mapping rules require departmental approval.
        </p>
      </Card>
    </>
  );
}
export function Assessments() {
  return (
    <>
      <PageHeading
        title="Assessment & Rubrics"
        description="Configure direct assessments and rubric-based scoring."
        action="Add Assessment"
        onAction={() =>
          alert(
            "Assessment form will be implemented with the approved assessment rules.",
          )
        }
      />
      <div className="two-column">
        <Card title="Direct Assessment">
          <div className="assessment-list">
            {[
              ["Quiz 1", "10%", "CLO-1"],
              ["Assignment 1", "10%", "CLO-1, CLO-2"],
              ["Midterm", "30%", "CLO-1, CLO-2"],
              ["Final", "50%", "CLO-2, CLO-3"],
            ].map((a) => (
              <div className="assessment-row" key={a[0]}>
                <b>{a[0]}</b>
                <span>{a[1]}</span>
                <Status tone="teal">{a[2]}</Status>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Rubric: Lab Performance">
          <Table
            headers={["Criterion", "4", "3", "2", "1"]}
            rows={["Implementation", "Understanding", "Results"].map((x) => [
              x,
              4,
              3,
              2,
              1,
            ])}
          />
          <div className="card-actions">
            <button
              className="btn btn-primary"
              onClick={() =>
                alert(
                  "Rubric editor will be connected to approved rubric rules.",
                )
              }
            >
              Save Rubric
            </button>
          </div>
        </Card>
      </div>
    </>
  );
}
export function Rubrics() {
  return (
    <>
      <PageHeading
        title="Rubric Management"
        description="Create and manage assessment rubrics and performance criteria."
        action="Create Rubric"
        onAction={() => alert("Rubric editor coming in the next module.")}
      />
      <Card title="Available Rubrics">
        <Table
          headers={[
            "Rubric",
            "Course / Activity",
            "Criteria",
            "Scale",
            "Status",
          ]}
          rows={[
            [
              "Lab Performance",
              "Software Engineering Lab",
              3,
              "1–4",
              <Status>Draft</Status>,
            ],
            [
              "Project Evaluation",
              "Final Year Project",
              5,
              "Pending approval",
              <Status tone="warning">Needs review</Status>,
            ],
          ]}
        />
      </Card>
    </>
  );
}
export function Attainment() {
  return (
    <>
      <PageHeading
        title="CLO / PLO / KPI Attainment"
        description="Review individual and cohort attainment against configured targets."
      />
      <Card title="Cohort Attainment - BSSE 2026">
        <div className="attainment-list">
          {attainment.map((a) => (
            <div className="attainment-row" key={a.name}>
              <b>{a.name}</b>
              <div className="progress-track">
                <div
                  className={`progress-fill ${a.status === "CQI" ? "red" : "green"}`}
                  style={{ width: `${a.value}%` }}
                />
              </div>
              <strong>{a.value}%</strong>
              <Status tone={a.status === "CQI" ? "danger" : "success"}>
                {a.status}
              </Status>
            </div>
          ))}
        </div>
        <p className="card-footnote">
          Illustrative values from the wireframe only. Actual attainment must be
          calculated using supervisor/department-approved formulas.
        </p>
      </Card>
      <Card title="Individual Attainment">
        <div className="filter-row">
          <select>
            <option>Select program</option>
            <option>BS Software Engineering</option>
          </select>
          <select>
            <option>Select cohort</option>
            <option>BSSE 2026</option>
          </select>
          <input placeholder="Search student" />
        </div>
        <EmptyHint>
          Select a student after connecting the student records API.
        </EmptyHint>
      </Card>
    </>
  );
}
export function Indirect() {
  return (
    <>
      <PageHeading
        title="Indirect Assessment & Surveys"
        description="Capture stakeholder feedback and internship evidence for OBE analysis."
      />
      <div className="three-column">
        {[
          ["Graduating Survey", "Department survey form"],
          ["Alumni Survey", "Graduate feedback"],
          ["Employer Survey", "Employer feedback"],
        ].map((x, i) => (
          <Card title={x[0]} key={x[0]}>
            <div className="survey-icon">
              <MessageSquare />
            </div>
            <p className="muted">{x[1]}</p>
            <button
              className="btn btn-primary"
              onClick={() =>
                alert(
                  "Survey questions must be supplied/approved by the department.",
                )
              }
            >
              Open Form
            </button>
          </Card>
        ))}
      </div>
      <Card title="Internship Assessment">
        <p className="muted">
          Import or enter approved internship evaluation data and map relevant
          items to PLO/KPI evidence.
        </p>
        <Status>Evidence Ready</Status>
      </Card>
      <p className="card-footnote">
        Survey questions, response weights and contribution rules are not
        assumed; use approved department forms.
      </p>
    </>
  );
}
export function EFolders() {
  const docs = [
    "Course Outline",
    "CLO-PLO Mapping",
    "Assessments",
    "Rubrics",
    "Sample Scripts",
    "Result / Attainment",
    "CQI Evidence",
    "Lab Evidence",
  ];
  return (
    <>
      <PageHeading
        title="Electronic Course Folder"
        description="Maintain semester/course evidence in a structured digital folder."
      />
      <Card title="Software Engineering / Fall 2026">
        <div className="folder-head">
          <b>Evidence checklist</b>
          <Status tone="warning">75% Complete</Status>
        </div>
        <div className="folder-grid">
          {docs.map((d, i) => (
            <div
              className={`folder-item ${i < 6 ? "complete" : "pending"}`}
              key={d}
            >
              <FolderOpen size={19} />
              <b>{d}</b>
              <Status tone={i < 6 ? "success" : "warning"}>
                {i < 6 ? "Complete" : "Pending"}
              </Status>
            </div>
          ))}
        </div>
        <div className="card-actions">
          <button
            className="btn btn-light"
            onClick={() =>
              alert("File upload requires backend storage configuration.")
            }
          >
            <Upload size={16} /> Upload Evidence
          </button>
        </div>
      </Card>
    </>
  );
}
export function CQI() {
  return (
    <>
      <PageHeading
        title="E-SAR & Continuous Quality Improvement"
        description="Organize self-assessment evidence and close the improvement loop."
      />
      <div className="two-column">
        <Card title="E-SAR Sections">
          <div className="esar-list">
            {["Criterion 1", "Criterion 2", "Criterion 3", "Criterion 4"].map(
              (x, i) => (
                <div key={x}>
                  <span>{x}</span>
                  <Status
                    tone={i < 2 ? "success" : i === 2 ? "warning" : "danger"}
                  >
                    {i < 2 ? "Ready" : i === 2 ? "In Progress" : "Pending"}
                  </Status>
                </div>
              ),
            )}
          </div>
        </Card>
        <Card title="CQI Action">
          <div className="cqi-details">
            <small>Issue</small>
            <b>CLO-3 below target (56% vs 60%)</b>
            <small>Action</small>
            <p>Revise lab activity and assessment rubric.</p>
            <small>Owner / Term</small>
            <p>Course Instructor / Next Offering</p>
          </div>
          <div className="card-actions">
            <button
              className="btn btn-warning"
              onClick={() =>
                alert("CQI workflow form will be implemented next.")
              }
            >
              Open Action
            </button>
            <button
              className="btn btn-primary"
              onClick={() => alert("Evidence upload requires backend storage.")}
            >
              Attach Evidence
            </button>
          </div>
        </Card>
      </div>
      <p className="card-footnote">
        Example only. E-SAR criteria and CQI thresholds must be replaced with
        approved department requirements.
      </p>
    </>
  );
}
export function Reports() {
  const cards = [
    ["CLO Attainment Report", "Course / cohort"],
    ["PLO & KPI Report", "Program / cohort"],
    ["CQI Report", "Actions & closure"],
    ["E-Folder Completeness", "Evidence checklist"],
    ["Indirect Assessment", "Survey summaries"],
    ["E-SAR Evidence Index", "Accreditation support"],
  ];
  return (
    <>
      <PageHeading
        title="Reports & Evidence Export"
        description="Generate accreditation-ready summaries and supporting evidence."
      />
      <div className="report-grid">
        {cards.map((x) => (
          <Card title={x[0]} key={x[0]}>
            <p className="muted">{x[1]}</p>
            <button
              className="btn btn-primary"
              onClick={() =>
                alert(
                  "Report export will be enabled after backend/report definitions are approved.",
                )
              }
            >
              <Download size={15} /> Export
            </button>
          </Card>
        ))}
      </div>
    </>
  );
}
export function UsersPage() {
  return (
    <>
      <PageHeading
        title="User Management"
        description="Manage portal users, roles and access permissions."
        action="Add User"
        onAction={() =>
          alert(
            "User creation requires backend authentication and role permissions.",
          )
        }
      />
      <Card title="System Users">
        <Table
          headers={["Name", "Email", "Role", "Status"]}
          rows={[
            [
              "Department Admin",
              "admin@university.edu",
              "Department Admin",
              <Status>Active</Status>,
            ],
            [
              "Course Instructor",
              "faculty@university.edu",
              "Faculty",
              <Status>Active</Status>,
            ],
            [
              "OBE Coordinator",
              "obe@university.edu",
              "OBE Coordinator",
              <Status>Active</Status>,
            ],
          ]}
        />
      </Card>
    </>
  );
}
