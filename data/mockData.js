export const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: "LayoutDashboard" },
  { label: "Program Setup", path: "/program-setup", icon: "Settings2" },
  { label: "Courses & Labs", path: "/courses", icon: "BookOpen" },
  { label: "CLO-PLO Mapping", path: "/mapping", icon: "GitBranch" },
  { label: "Assessments", path: "/assessments", icon: "ClipboardCheck" },
  { label: "Rubrics", path: "/rubrics", icon: "ListChecks" },
  { label: "Attainment", path: "/attainment", icon: "ChartNoAxesCombined" },
  {
    label: "Indirect Assessment",
    path: "/indirect-assessment",
    icon: "MessageSquareText",
  },
  { label: "E-Folders", path: "/e-folders", icon: "FolderOpen" },
  { label: "E-SAR / CQI", path: "/esar-cqi", icon: "ClipboardList" },
  { label: "Reports", path: "/reports", icon: "FileBarChart" },
  { label: "User Management", path: "/users", icon: "Users" },
];
export const outcomes = [
  { code: "PLO-01", title: "Engineering Knowledge", status: "Active" },
  { code: "PLO-02", title: "Problem Analysis", status: "Active" },
  { code: "PLO-03", title: "Design / Development", status: "Active" },
  { code: "PLO-04", title: "Investigation", status: "Active" },
];
export const clos = [
  {
    code: "CLO-1",
    title: "Explain software engineering processes",
    bloom: "C2",
    plo: "PLO-1",
  },
  {
    code: "CLO-2",
    title: "Apply requirements engineering techniques",
    bloom: "C3",
    plo: "PLO-2",
  },
  {
    code: "CLO-3",
    title: "Evaluate software design alternatives",
    bloom: "C5",
    plo: "PLO-3",
  },
];
export const attainment = [
  { name: "CLO-1", value: 82, status: "Achieved" },
  { name: "CLO-2", value: 74, status: "Achieved" },
  { name: "CLO-3", value: 56, status: "CQI" },
  { name: "PLO-3", value: 68, status: "Achieved" },
];
