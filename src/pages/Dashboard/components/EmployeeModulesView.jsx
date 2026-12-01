import React from "react";
import { Row, Col, Card, Badge, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import {
  LuFingerprint,
  LuCalendar,
  LuWallet,
  LuShieldCheck,
  LuUsers,
  LuTrendingUp,
  LuGraduationCap,
  LuReceipt,
  LuBadgeCheck,
  LuStethoscope,
  LuLogOut,
  LuArrowRight,
  LuFileCheck,
  LuAward,
  LuClock,
  LuBriefcase,
  LuUserCheck,
  LuPartyPopper,
  LuNetwork,
  LuCalendarCheck,
  LuArrowLeftRight,
  LuLayers,
  LuLandmark,
  LuFileSpreadsheet,
  LuShieldAlert,
  LuTableProperties,
  LuBrainCircuit,
  LuFileText,
  LuRotateCcw,
} from "react-icons/lu";
import { FaListCheck } from "react-icons/fa6";

export default function EmployeeModulesView({ employee = {} }) {
  const navigate = useNavigate();

  const employeeCode = employee?.employeeCode || localStorage.getItem("employeeCode") || "";

  const quickActions = [
    {
      id: 1,
      title: "Attendance Tracker",
      desc: "Track daily shift times, logs, and check-in history.",
      btnText: "Open Roster",
      icon: <LuFingerprint size={24} />,
      iconBg: "rgba(2, 132, 199, 0.08)",
      iconColor: "#0284c7",
      onClick: () => navigate("/attendance"),
    },
    {
      id: 2,
      title: "Leave Requests",
      desc: "Apply for leaves, view balances, and check status.",
      btnText: "Apply Leave",
      icon: <LuCalendar size={24} />,
      iconBg: "rgba(22, 163, 74, 0.08)",
      iconColor: "#16a34a",
      isLink: true,
      linkTo: "/leave",
    },
    {
      id: 3,
      title: "Payroll & Salary",
      desc: "Review monthly salary slips, tax records, and allowances.",
      btnText: "View Payroll",
      icon: <LuWallet size={24} />,
      iconBg: "rgba(234, 88, 12, 0.08)",
      iconColor: "#ea580c",
      onClick: () => navigate("/payroll"),
    },
    {
      id: 4,
      title: "Profile & Documents",
      desc: "Update personal records and upload files for HR review.",
      btnText: "Manage Profile",
      icon: <LuShieldCheck size={24} />,
      iconBg: "rgba(109, 40, 217, 0.08)",
      iconColor: "#6d28d9",
      isLink: true,
      linkTo: `/profile/${employeeCode}`,
    },
    {
      id: 5,
      title: "Candidate Evaluation",
      desc: "Manage candidate interview evaluations, question bank, and feedback scorecards.",
      btnText: "Open Evaluations",
      icon: <LuUsers size={24} />,
      iconBg: "rgba(219, 39, 119, 0.08)",
      iconColor: "#db2777",
      isLink: true,
      linkTo: "/interview",
      onClick: () => navigate("/interview"),
    },
    {
      id: 6,
      title: "Performance Appraisal",
      desc: "Review appraisals, feedback loops, and rating scorecards.",
      btnText: "Appraisals",
      icon: <LuTrendingUp size={24} />,
      iconBg: "rgba(79, 70, 229, 0.08)",
      iconColor: "#4f46e5",
      onClick: () => navigate("/appraisal"),
    },
    {
      id: 7,
      title: "Training & Development",
      desc: "Attend programs, complete assessments, submit feedback, and manage certifications.",
      btnText: "Open Training",
      icon: <LuGraduationCap size={24} />,
      iconBg: "rgba(8, 145, 178, 0.08)",
      iconColor: "#0891b2",
      isLink: true,
      linkTo: "/training",
      onClick: () => navigate("/training"),
    },
    {
      id: 8,
      title: "IT Declaration",
      desc: "Declare tax investments, 80C/80D deductions, and choose tax regime.",
      btnText: "Declare Taxes",
      icon: <LuReceipt size={24} />,
      iconBg: "rgba(37, 99, 235, 0.08)",
      iconColor: "#2563eb",
      isLink: true,
      linkTo: "/it-declaration",
    },
    {
      id: 9,
      title: "ID-Card & Documents",
      desc: "Preview official corporate badge, upload ID proofs, and download digital ID.",
      btnText: "Open ID Card",
      icon: <LuBadgeCheck size={24} />,
      iconBg: "rgba(6, 182, 212, 0.08)",
      iconColor: "#0891b2",
      isLink: true,
      linkTo: "/id-card",
    },
    {
      id: 10,
      title: "Mediclaim & Health Insurance",
      desc: "Access digital health E-card, manage covered dependents, and submit medical claims.",
      btnText: "Open Mediclaim",
      icon: <LuStethoscope size={24} />,
      iconBg: "rgba(225, 29, 72, 0.08)",
      iconColor: "#e11d48",
      isLink: true,
      linkTo: "/mediclaim",
    },
    {
      id: 11,
      title: "Holiday Calendar",
      desc: "View company holiday list, festival breaks, and official days off.",
      btnText: "View Holidays",
      icon: <LuCalendar size={24} />,
      iconBg: "rgba(244, 63, 94, 0.08)",
      iconColor: "#f43f5e",
      isLink: true,
      linkTo: "/holidays",
    },
    {
      id: 12,
      title: "Company Policies",
      desc: "Access company policies, code of conduct, and employee handbook.",
      btnText: "Read Policies",
      icon: <LuShieldCheck size={24} />,
      iconBg: "rgba(37, 99, 235, 0.08)",
      iconColor: "#2563eb",
      isLink: true,
      linkTo: "/policies",
    },
    {
      id: 13,
      title: "Separation & Clearance",
      desc: "Submit formal resignation notice, track department clearances, and exit tasks.",
      btnText: "Open Separation",
      icon: <LuLogOut size={24} />,
      iconBg: "rgba(239, 68, 68, 0.08)",
      iconColor: "#ef4444",
      isLink: true,
      linkTo: "/resignation",
    },
    {
      id: 14,
      title: "Salary Slips",
      desc: "Download and view official monthly salary payslips and earnings.",
      btnText: "View Payslips",
      icon: <LuFileCheck size={24} />,
      iconBg: "rgba(147, 51, 234, 0.08)",
      iconColor: "#9333ea",
      isLink: true,
      linkTo: "/payslip",
    },
    {
      id: 15,
      title: "KPI & Goal Tracker",
      desc: "Set performance goals, track KPI achievements, and review PMS scorecards.",
      btnText: "Open KPI Hub",
      icon: <LuAward size={24} />,
      iconBg: "rgba(217, 119, 6, 0.08)",
      iconColor: "#d97706",
      isLink: true,
      linkTo: "/kpi",
    },
    {
      id: 16,
      title: "Work Schedule & Roster",
      desc: "View weekly shift schedules, roster duties, and timing allocations.",
      btnText: "View Schedule",
      icon: <LuClock size={24} />,
      iconBg: "rgba(249, 115, 22, 0.08)",
      iconColor: "#f97316",
      isLink: true,
      linkTo: "/schedule",
    },
    {
      id: 17,
      title: "Requisition Desk",
      desc: "Raise workforce requisitions, job vacancies, and review candidate applications.",
      btnText: "Open Requisition",
      icon: <LuBriefcase size={24} />,
      iconBg: "rgba(8, 145, 178, 0.08)",
      iconColor: "#0891b2",
      isLink: true,
      linkTo: "/requisition",
    },
    {
      id: 18,
      title: "Employee Onboarding",
      desc: "Complete employee onboarding checklists, doc verification, and asset allocation.",
      btnText: "Open Onboarding",
      icon: <LuUserCheck size={24} />,
      iconBg: "rgba(124, 58, 237, 0.08)",
      iconColor: "#7c3aed",
      isLink: true,
      linkTo: "/onboarding",
    },
    {
      id: 19,
      title: "HR Events & Townhalls",
      desc: "View corporate gatherings, celebrations, meetings, and official event announcements.",
      btnText: "Open Events",
      icon: <LuPartyPopper size={24} />,
      iconBg: "rgba(236, 72, 153, 0.08)",
      iconColor: "#ec4899",
      isLink: true,
      linkTo: "/hr-events",
    },
    {
      id: 20,
      title: "Admin Tasks & Facilities",
      desc: "Oversee office supplies, facilities maintenance, logistics, and admin requests.",
      btnText: "Open Tasks Desk",
      icon: <FaListCheck size={24} />,
      iconBg: "rgba(71, 85, 105, 0.08)",
      iconColor: "#475569",
      isLink: true,
      linkTo: "/admin/tasks",
      onClick: () => navigate("/admin/tasks"),
    },
    {
      id: 21,
      title: "Claims & Reimbursement",
      desc: "Submit travel & expense claims, upload receipts, and track manager & finance approval.",
      btnText: "Open Claims",
      icon: <LuReceipt size={24} />,
      iconBg: "rgba(16, 185, 129, 0.08)",
      iconColor: "#10b981",
      isLink: true,
      linkTo: "/claims",
      onClick: () => navigate("/claims"),
    },
    {
      id: 22,
      title: "Interactive Org Chart & Analytics",
      desc: "Explore visual company reporting tree, department hierarchy, and HR analytics.",
      btnText: "Open Org Chart",
      icon: <LuNetwork size={24} />,
      iconBg: "rgba(99, 102, 241, 0.08)",
      iconColor: "#6366f1",
      isLink: true,
      linkTo: "/org-chart",
      onClick: () => navigate("/org-chart"),
    },
    {
      id: 23,
      title: "Holiday Calendar & Manager",
      desc: "Manage company holidays, gazetted calendar, and assign working days.",
      btnText: "Open Manager",
      icon: <LuCalendarCheck size={24} />,
      iconBg: "rgba(16, 185, 129, 0.08)",
      iconColor: "#10b981",
      isLink: true,
      linkTo: "/holidaymanager",
      onClick: () => navigate("/holidaymanager"),
    },
    {
      id: 24,
      title: "Employee Directory & Staff",
      desc: "Browse full employee directory, designations, and corporate profiles.",
      btnText: "Open Directory",
      icon: <LuUsers size={24} />,
      iconBg: "rgba(37, 99, 235, 0.08)",
      iconColor: "#2563eb",
      isLink: true,
      linkTo: "/hr/manage-employees",
      onClick: () => navigate("/hr/manage-employees"),
    },
    {
      id: 25,
      title: "Accounts & Finance Dashboard",
      desc: "Financial billing ledger, payroll expenses, and account analytics.",
      btnText: "Open Accounts",
      icon: <LuTrendingUp size={24} />,
      iconBg: "rgba(16, 185, 129, 0.08)",
      iconColor: "#10b981",
      isLink: true,
      linkTo: "/accounts/dashboard",
      onClick: () => navigate("/accounts/dashboard"),
    },
    {
      id: 26,
      title: "Transfers & Deputation",
      desc: "Manage inter-departmental transfers, branch deputation, and transfer letters.",
      btnText: "Open Transfers",
      icon: <LuArrowLeftRight size={24} />,
      iconBg: "rgba(37, 99, 235, 0.08)",
      iconColor: "#2563eb",
      isLink: true,
      linkTo: "/transfers",
      onClick: () => navigate("/transfers"),
    },
    {
      id: 27,
      title: "Promotions & Progression",
      desc: "Automate promotion workflows, grade progression, and promotion letters.",
      btnText: "Open Promotions",
      icon: <LuTrendingUp size={24} />,
      iconBg: "rgba(99, 102, 241, 0.08)",
      iconColor: "#6366f1",
      isLink: true,
      linkTo: "/promotions",
      onClick: () => navigate("/promotions"),
    },
    {
      id: 28,
      title: "Overtime (OT) Engine",
      desc: "Automatic overtime tracking beyond shift hours, approval tickets, and payroll sync.",
      btnText: "Open Overtime",
      icon: <LuClock size={24} />,
      iconBg: "rgba(245, 158, 11, 0.08)",
      iconColor: "#f59e0b",
      isLink: true,
      linkTo: "/overtime",
      onClick: () => navigate("/overtime"),
    },
    {
      id: 29,
      title: "Multi-Level Approvals Hub",
      desc: "Manage sequential manager, HOD, and HR multi-tier approval workflows.",
      btnText: "Open Approvals",
      icon: <LuLayers size={24} />,
      iconBg: "rgba(37, 99, 235, 0.08)",
      iconColor: "#2563eb",
      isLink: true,
      linkTo: "/approvals",
      onClick: () => navigate("/approvals"),
    },
    {
      id: 30,
      title: "Loans & Salary Advance",
      desc: "Apply for personal emergency loans and salary advance with EMI repayment schedules.",
      btnText: "Open Loans",
      icon: <LuLandmark size={24} />,
      iconBg: "rgba(16, 185, 129, 0.08)",
      iconColor: "#10b981",
      isLink: true,
      linkTo: "/loans",
      onClick: () => navigate("/loans"),
    },
    {
      id: 31,
      title: "Statutory Compliance & Returns",
      desc: "EPFO ECR electronic challans, ESIC monthly returns, Form 16 Part A/B, and Form 24Q.",
      btnText: "Open Statutory",
      icon: <LuFileSpreadsheet size={24} />,
      iconBg: "rgba(99, 102, 241, 0.08)",
      iconColor: "#6366f1",
      isLink: true,
      linkTo: "/statutory-reports",
      onClick: () => navigate("/statutory-reports"),
    },
    {
      id: 32,
      title: "InfoSec Awareness & Compliance",
      desc: "Mandatory InfoSec awareness training, phishing simulation tests, and compliance sign-offs.",
      btnText: "Open InfoSec",
      icon: <LuShieldAlert size={24} />,
      iconBg: "rgba(2, 132, 199, 0.08)",
      iconColor: "#0284c7",
      isLink: true,
      linkTo: "/infosec",
      onClick: () => navigate("/infosec"),
    },
    {
      id: 33,
      title: "Custom Report Builder",
      desc: "Drag-and-drop ad-hoc cross-module report builder with Excel, CSV, and PDF export.",
      btnText: "Open Reports",
      icon: <LuTableProperties size={24} />,
      iconBg: "rgba(37, 99, 235, 0.08)",
      iconColor: "#2563eb",
      isLink: true,
      linkTo: "/custom-reports",
      onClick: () => navigate("/custom-reports"),
    },
    {
      id: 34,
      title: "Predictive & Advanced Analytics",
      desc: "AI flight risk attrition scoring, predictive absenteeism modeling, and recruitment bottleneck diagnostics.",
      btnText: "Open Analytics",
      icon: <LuBrainCircuit size={24} />,
      iconBg: "rgba(147, 51, 234, 0.08)",
      iconColor: "#9333ea",
      isLink: true,
      linkTo: "/predictive-analytics",
      onClick: () => navigate("/predictive-analytics"),
    },
    {
      id: 35,
      title: "360° Feedback System",
      desc: "Multi-rater peer-to-peer, upward manager, and cross-departmental stakeholder reviews.",
      btnText: "Open 360 Feedback",
      icon: <LuUsers size={24} />,
      iconBg: "rgba(147, 51, 234, 0.08)",
      iconColor: "#9333ea",
      isLink: true,
      linkTo: "/feedback360",
      onClick: () => navigate("/feedback360"),
    },
    {
      id: 36,
      title: "Leave Administration Desk",
      desc: "Company-wide leave balances, team absence calendar, and leave approvals.",
      btnText: "Open Leave Desk",
      icon: <LuFileText size={24} />,
      iconBg: "rgba(13, 148, 136, 0.08)",
      iconColor: "#0d9488",
      isLink: true,
      linkTo: "/hr/leaves",
      onClick: () => navigate("/hr/leaves"),
    },
    {
      id: 37,
      title: "Pre-Joining Candidate Portal",
      desc: "Issue 7-day secure links for newly hired candidates to self-upload KYC, relieving letters, and bank details.",
      btnText: "Open Pre-Joining",
      icon: <LuUserCheck size={24} />,
      iconBg: "rgba(16, 185, 129, 0.08)",
      iconColor: "#10b981",
      isLink: true,
      linkTo: "/pre-joining",
      onClick: () => navigate("/pre-joining"),
    },
    {
      id: 38,
      title: "Attendance Regularization & Reversal",
      desc: "Request missed punch corrections, client on-duty hours, or discrepancy reversals with HR approval.",
      btnText: "Open Regularization",
      icon: <LuRotateCcw size={24} />,
      iconBg: "rgba(37, 99, 235, 0.08)",
      iconColor: "#2563eb",
      isLink: true,
      linkTo: "/attendance-regularization",
      onClick: () => navigate("/attendance-regularization"),
    },
  ];

  const enabledTabIds = (() => {
    // 1. Strictly check employee.enabled_tabs or localStorage first (configured by HR)
    const rawTabs =
      employee && employee.enabled_tabs !== undefined && employee.enabled_tabs !== null
        ? employee.enabled_tabs
        : localStorage.getItem("enabled_tabs");

    if (rawTabs !== undefined && rawTabs !== null) {
      if (typeof rawTabs === "string") {
        const trimmed = rawTabs.trim();
        if (trimmed === "") return []; // Explicitly cleared by HR
        return trimmed
          .split(",")
          .map((id) => parseInt(id.trim(), 10))
          .filter((id) => !isNaN(id));
      } else if (Array.isArray(rawTabs)) {
        return rawTabs.map(Number).filter((id) => !isNaN(id));
      }
    }

    // 2. If no explicit enabled_tabs list is set and tabs_enabled is true, all modules are granted
    if (employee?.tabs_enabled || localStorage.getItem("tabs_enabled") === "true") {
      return quickActions.map((a) => a.id);
    }

    // 3. Standard default modules
    return [1, 2, 3, 4, 8, 9, 10, 11, 12, 14, 16, 21, 22];
  })();

  const visibleActions = quickActions.filter((action) =>
    enabledTabIds.includes(action.id)
  );

  return (
    <div className="employee-workspace-section">
      <div className="mb-4 d-flex justify-content-between align-items-center">
        <div>
          <h4 className="fw-bold text-dark m-0">My Workspace Modules</h4>
          <p className="text-dark mb-0 mt-1 text-[14px] font-medium">
            Select a section below to manage your operations
          </p>
        </div>
        <Badge
          bg="primary-subtle"
          className="text-primary px-3 py-2 rounded-pill fw-semibold"
          style={{ fontSize: "11px" }}
        >
          {visibleActions.length} Modules Available
        </Badge>
      </div>

      {visibleActions.length === 0 ? (
        <Card className="border-0 shadow-sm rounded-4 p-5 text-center bg-white">
          <div className="text-muted mb-2" style={{ fontSize: "36px" }}>
            🔒
          </div>
          <h5 className="fw-bold text-dark mb-1">No Modules Configured</h5>
          <p className="text-muted small mb-0">
            No dashboard modules have been enabled by HR / Admin for your profile.
          </p>
        </Card>
      ) : (
        <Row className="g-3">
        {visibleActions.map((action, index) => (
          <Col xs={12} sm={6} lg={4} key={action.id}>
            <Card
              className="h-100 shadow-sm border-0 rounded-4 hover-card bg-white"
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                if (e.target.closest("a, button")) return;
                if (action.isLink && action.linkTo) navigate(action.linkTo);
                else if (action.onClick) action.onClick(e);
              }}
            >
              <Card.Body className="d-flex flex-column p-4 justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div
                      className="p-2.5 rounded-3 d-flex align-items-center justify-content-center"
                      style={{
                        background: action.iconBg,
                        color: action.iconColor,
                      }}
                    >
                      {action.icon}
                    </div>
                    <span
                      className="text-slate-800 fw-bold font-monospace small"
                      style={{ fontSize: "18px" }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h5 className="fw-bold text-dark mb-1">{action.title}</h5>
                  <p
                    className="text-muted font-semibold small mb-4"
                    style={{ lineHeight: "1.4" }}
                  >
                    {action.desc}
                  </p>
                </div>

                {action.isLink ? (
                  <Link
                    to={action.linkTo}
                    className="btn btn-outline-primary rounded-3 w-100 fw-semibold py-2 d-flex align-items-center justify-content-center gap-1.5"
                    style={{ fontSize: "13px" }}
                  >
                    <span>{action.btnText}</span>
                    <LuArrowRight size={14} />
                  </Link>
                ) : (
                  <Button
                    variant="outline-primary"
                    className="rounded-3 w-100 fw-semibold py-2 d-flex align-items-center justify-content-center gap-1.5"
                    style={{ fontSize: "13px" }}
                    onClick={action.onClick}
                  >
                    <span>{action.btnText}</span>
                    <LuArrowRight size={14} />
                  </Button>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      )}
    </div>
  );
}
