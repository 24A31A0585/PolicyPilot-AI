
import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  LanguageProvider,
  useLanguage
} from "./language/LanguageContext";

import Login from "./Login.jsx";
import Register from "./Register.jsx";
import { schemes } from "./data/schemes";
import "./App.css";

const navigation = [
  { path: "/overview", label: "Overview", icon: "◫" },
  { path: "/schemes", label: "Find Schemes", icon: "⌕" },
  { path: "/eligibility", label: "Eligibility Check", icon: "✓" },
  { path: "/assistant", label: "AI Assistant", icon: "✧" },
  { path: "/applications", label: "Applications", icon: "▣" }
];

function Sidebar() {
  const { t } = useLanguage();

  const [showProfile, setShowProfile] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("policyPilotSession") || "null"
  );

  function handlePasswordChange(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    const savedUser = JSON.parse(
      localStorage.getItem("policyPilotUser") || "null"
    );

    if (!savedUser || savedUser.password !== currentPassword) {
      setError("Current password is incorrect.");
      return;
    }

    if (newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setError("New passwords do not match.");
      return;
    }

    savedUser.password = newPassword;

    localStorage.setItem(
      "policyPilotUser",
      JSON.stringify(savedUser)
    );

    setCurrentPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
    setMessage("Password changed successfully!");
  }

  function handleLogout() {
    localStorage.removeItem("policyPilotSession");
    window.location.href = "/login";
  }

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">P</div>
        <div>
          <h2>
            PolicyPilot <span>AI</span>
          </h2>
          <small>{t("Government Benefits Hub")}</small>
        </div>
      </div>

      <p className="nav-heading">{t("WORKSPACE")}</p>

      <nav>
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/overview"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <span className="nav-icon">{item.icon}</span>
            {t(item.label)}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="profile-mini">
          <button
            className="profile-trigger"
            onClick={() => {
              setShowProfile(!showProfile);
              setError("");
              setMessage("");
            }}
          >
            <div className="avatar">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>

            <div className="profile-trigger-text">
              <strong>{user?.name || t("My Account")}</strong>
              <small>{t("View account details")}</small>
            </div>

            <span className="profile-arrow">
              {showProfile ? "⌄" : "›"}
            </span>
          </button>
        </div>

        {showProfile && (
          <div className="profile-panel">
            <h3>{t("My Account")}</h3>

            <div className="profile-detail">
              <small>{t("Full Name")}</small>
              <strong>{user?.name}</strong>
            </div>

            <div className="profile-detail">
              <small>{t("Email Address")}</small>
              <strong>{user?.email}</strong>
            </div>

            <div className="profile-divider"></div>

            <h4>{t("Change Password")}</h4>

            <form onSubmit={handlePasswordChange}>
              <input
                type="password"
                placeholder={t("Current password")}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder={t("New password")}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={8}
                required
              />

              <input
                type="password"
                placeholder={t("Confirm new password")}
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                minLength={8}
                required
              />

              {error && (
                <p className="profile-error">{t(error)}</p>
              )}

              {message && (
                <p className="profile-success">{t(message)}</p>
              )}

              <button type="submit" className="change-password-btn">
                {t("Update Password")}
              </button>
            </form>

            <button className="logout-btn" onClick={handleLogout}>
              {t("Logout")}
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

function Header() {
  const { language, changeLanguage, t } = useLanguage();

  return (
    <header className="topbar">
      <div>
        <span className="breadcrumb">{t("Workspace")} / </span>
        <strong>{t("PolicyPilot AI")}</strong>
      </div>

      <div className="language-selector">
        <span>{t("Select Language")}</span>

        <select
          value={language}
          onChange={(e) => changeLanguage(e.target.value)}
          aria-label="Select language"
        >
          <option value="en">English</option>
          <option value="te">తెలుగు</option>
          <option value="hi">हिन्दी</option>
        </select>
      </div>
    </header>
  );
}

function PageTitle({ eyebrow, title, description }) {
  const { t } = useLanguage();

  return (
    <div className="page-title">
      <div>
        {eyebrow && <span className="eyebrow">{t(eyebrow)}</span>}
        <h1>{t(title)}</h1>
        <p>{t(description)}</p>
      </div>
    </div>
  );
}

function Dashboard() {
  const { t } = useLanguage();

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            ✦ {t("YOUR SMART GOVERNMENT BENEFITS GUIDE")}
          </span>

          <h1>
            {t("Discover benefits.")}
            <br />
            {t("Unlock opportunities.")}
          </h1>

          <p>
            {t(
              "Find government schemes, understand your eligibility, and organize your applications — all in one intelligent platform."
            )}
          </p>
        </div>

        <div className="hero-art">
          <div className="art-circle">
            <div className="art-document">
              <span>✓</span>
              <strong>{t("Benefits")}</strong>
              <small>{t("Made simpler")}</small>
            </div>
          </div>

          <div className="floating-note">
            ✦ {t("AI Powered")}
          </div>

          <div className="floating-check">
            ✓ {t("Verified sources")}
          </div>
        </div>
      </section>

      <PageTitle
        title="Dashboard Overview"
        description="A quick look at the tools available to help you discover government benefits."
      />

      <section className="overview-features">
        <div className="overview-feature">
          <span className="overview-icon">▤</span>
          <div>
            <h3>{t("Find your Schemes")}</h3>
            <p>
              {t(
                "Explore available government schemes and discover benefits that match your needs."
              )}
            </p>
          </div>
        </div>

        <div className="overview-feature">
          <span className="overview-icon">✦</span>
          <div>
            <h3>{t("Smart AI Assistance")}</h3>
            <p>
              {t(
                "Get AI-powered guidance to understand schemes and find useful information."
              )}
            </p>
          </div>
        </div>

        <div className="overview-feature">
          <span className="overview-icon">✓</span>
          <div>
            <h3>{t("Easy Accessibility")}</h3>
            <p>
              {t(
                "Access platform features anytime and manage your information at your convenience."
              )}
            </p>
          </div>
        </div>

        <div className="overview-feature">
          <span className="overview-icon">◎</span>
          <div>
            <h3>{t("Privacy-focused Design")}</h3>
            <p>
              {t(
                "Your information is handled with a focus on privacy and responsible data management."
              )}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function StatCard({ icon, value, label }) {
  const { t } = useLanguage();

  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <h2>{value}</h2>
      <p>{t(label)}</p>
    </div>
  );
}

function FeatureCard({ icon, title, description, path, action }) {
  const { t } = useLanguage();

  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{t(title)}</h3>
      <p>{t(description)}</p>
      <NavLink to={path}>{t(action)} →</NavLink>
    </div>
  );
}

function Schemes() {
  const { t } = useLanguage();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const navigate = useNavigate();

  const categories = [
    "All",
    ...new Set(schemes.map((s) => s.category))
  ];

  const filteredSchemes = schemes.filter((scheme) => {
    const matchesSearch =
      scheme.name.toLowerCase().includes(search.toLowerCase()) ||
      scheme.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || scheme.category === category;

    return matchesSearch && matchesCategory;
  });

  function checkEligibility(scheme) {
    navigate("/eligibility", {
      state: { selectedScheme: scheme }
    });
  }

  return (
    <>
      <PageTitle
        eyebrow="SCHEME DISCOVERY"
        title="Explore Government Schemes"
        description="Discover sample central and state government benefit programs."
      />

      <div className="search-panel">
        <input
          type="text"
          placeholder={t("Search schemes by name or keyword...")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {t(item)}
            </option>
          ))}
        </select>
      </div>

      <p className="result-count">
        {t("Showing")} {filteredSchemes.length} {t("schemes")}
      </p>

      <section className="scheme-grid">
        {filteredSchemes.map((scheme) => (
          <article className="scheme-card" key={scheme.id}>
            <div className="scheme-card-top">
              <span className="category-tag">
                {t(scheme.category)}
              </span>

              <span className="level-tag">
                {t(scheme.level)}
              </span>
            </div>

            <h3>{t(scheme.name)}</h3>
            <p>{t(scheme.description)}</p>

            <div className="scheme-detail">
              <strong>{t("Potential benefit")}</strong>
              <span>{t(scheme.benefit)}</span>
            </div>

            <div className="scheme-detail">
              <strong>{t("Intended audience")}</strong>
              <span>{t(scheme.audience)}</span>
            </div>

            <div className="scheme-card-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => checkEligibility(scheme)}
              >
                {t("Check Eligibility")} →
              </button>

              <a
                href={scheme.officialUrl}
                target="_blank"
                rel="noreferrer"
              >
                {t("Visit official portal")} ↗
              </a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

function Eligibility() {
  const { t } = useLanguage();

  const location = useLocation();
  const selectedScheme = location.state?.selectedScheme;

  const [form, setForm] = useState({});
  const [documents, setDocuments] = useState([]);
  const [assessment, setAssessment] = useState(null);

  const commonQuestions = [
    {
      name: "age",
      label: "Your age",
      type: "number",
      placeholder: "Enter your age",
      required: true
    },
    {
      name: "state",
      label: "State",
      type: "select",
      options: [
        "Andhra Pradesh",
        "Telangana",
        "Karnataka",
        "Tamil Nadu",
        "Kerala",
        "Maharashtra",
        "Other"
      ],
      required: true
    },
    {
      name: "income",
      label: "Annual family income (₹)",
      type: "number",
      placeholder: "Enter annual family income",
      required: true
    },
    {
      name: "caste",
      label: "Category / Caste",
      type: "select",
      options: ["General", "OBC", "SC", "ST", "EWS", "Other"],
      required: true
    }
  ];

  const questionSets = {
    Education: [
      {
        name: "education",
        label: "Current education level",
        type: "select",
        options: [
          "School",
          "Intermediate",
          "Diploma",
          "Undergraduate",
          "Postgraduate",
          "Other"
        ],
        required: true
      },
      {
        name: "course",
        label: "Course you are studying",
        type: "text",
        placeholder: "Example: B.Tech CSE",
        required: true
      },
      {
        name: "studyYear",
        label: "Current study year",
        type: "select",
        options: ["1st Year", "2nd Year", "3rd Year", "4th Year", "Other"],
        required: true
      },
      {
        name: "parentEmployment",
        label: "Parent / Guardian employment",
        type: "select",
        options: [
          "Government employee",
          "Private employee",
          "Self-employed",
          "Farmer",
          "Daily wage worker",
          "Unemployed",
          "Other"
        ],
        required: true
      },
      {
        name: "parentIncome",
        label: "Annual parent / guardian income (₹)",
        type: "number",
        placeholder: "Enter annual income",
        required: true
      },
      {
        name: "institution",
        label: "College / Institution name",
        type: "text",
        placeholder: "Enter institution name",
        required: true
      }
    ],

    Agriculture: [
      {
        name: "farmerType",
        label: "Are you a farmer?",
        type: "select",
        options: ["Yes", "No"],
        required: true
      },
      {
        name: "land",
        label: "Do you own agricultural land?",
        type: "select",
        options: ["Yes", "No"],
        required: true
      },
      {
        name: "landSize",
        label: "Agricultural land holding (acres)",
        type: "number",
        placeholder: "Enter land size",
        required: true
      },
      {
        name: "farmingType",
        label: "Type of farming",
        type: "select",
        options: ["Crop farming", "Horticulture", "Other"],
        required: true
      }
    ],

    Housing: [
      {
        name: "house",
        label: "Do you own a permanent house?",
        type: "select",
        options: ["Yes", "No"],
        required: true
      },
      {
        name: "familyMembers",
        label: "Number of family members",
        type: "number",
        placeholder: "Enter family size",
        required: true
      },
      {
        name: "housingType",
        label: "Current housing condition",
        type: "select",
        options: [
          "No house",
          "Kutcha house",
          "Semi-pucca house",
          "Pucca house",
          "Other"
        ],
        required: true
      }
    ],

    Healthcare: [
      {
        name: "healthCard",
        label: "Do you already have a government health card?",
        type: "select",
        options: ["Yes", "No", "Not sure"],
        required: true
      },
      {
        name: "familyMembers",
        label: "Number of family members",
        type: "number",
        placeholder: "Enter family size",
        required: true
      },
      {
        name: "rationCard",
        label: "Do you have a ration card?",
        type: "select",
        options: ["Yes", "No"],
        required: true
      }
    ],

    Employment: [
      {
        name: "employmentStatus",
        label: "Current employment status",
        type: "select",
        options: [
          "Unemployed",
          "Student",
          "Private employee",
          "Government employee",
          "Self-employed",
          "Other"
        ],
        required: true
      },
      {
        name: "qualification",
        label: "Highest educational qualification",
        type: "select",
        options: [
          "10th",
          "Intermediate",
          "Diploma",
          "Undergraduate",
          "Postgraduate",
          "Other"
        ],
        required: true
      },
      {
        name: "skills",
        label: "Skills or training",
        type: "text",
        placeholder: "Enter your skills"
      }
    ],

    "Social Welfare": [
      {
        name: "maritalStatus",
        label: "Marital status",
        type: "select",
        options: ["Single", "Married", "Widowed", "Other"],
        required: true
      },
      {
        name: "familyMembers",
        label: "Number of family members",
        type: "number",
        placeholder: "Enter family size",
        required: true
      },
      {
        name: "support",
        label: "Are you receiving government assistance?",
        type: "select",
        options: ["Yes", "No", "Not sure"],
        required: true
      }
    ]
  };

  const categoryQuestions = selectedScheme
    ? questionSets[selectedScheme.category] || []
    : [];

  const questions = [
    ...commonQuestions,
    ...categoryQuestions.filter(
      (question) =>
        !commonQuestions.some(
          (common) => common.name === question.name
        )
    ),
    ...(!selectedScheme
      ? [
          {
            name: "occupation",
            label: "Occupation",
            type: "select",
            options: [
              "Student",
              "Farmer",
              "Self-employed",
              "Private employee",
              "Government employee",
              "Unemployed",
              "Other"
            ],
            required: true
          }
        ]
      : [])
  ];

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

    setAssessment(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!selectedScheme) {
      setAssessment({
        status: "incomplete",
        messageKey: "Please select a scheme from Find Schemes before checking eligibility.",
        checks: []
      });
      return;
    }

    const age = Number(form.age);
    const income = Number(form.income);

    const checks = [];

    function addCheck(condition, title, reason) {
      checks.push({
        title,
        passed: condition,
        reason
      });
    }

    if (selectedScheme.category === "Education") {
      const parentIncome = Number(form.parentIncome);

      addCheck(
        age >= 16 && age <= 35,
        "Age requirement",
        age >= 16 && age <= 35
          ? "Your age meets the sample requirement of 16–35 years."
          : "The sample age requirement is 16–35 years."
      );

      addCheck(
        income <= 250000 && parentIncome <= 250000,
        "Family income requirement",
        income <= 250000 && parentIncome <= 250000
          ? "Your entered family and parent income are within the sample limit."
          : "The sample annual income limit is ₹2,50,000."
      );

      addCheck(
        ["School", "Intermediate", "Diploma", "Undergraduate", "Postgraduate"].includes(form.education),
        "Education requirement",
        "You must be pursuing an eligible level of education."
      );

      addCheck(
        Boolean(form.course && form.studyYear && form.institution),
        "Study details",
        "Course, study year and institution details must be provided."
      );

      addCheck(
        ["OBC", "SC", "ST", "EWS"].includes(form.caste),
        "Category requirement",
        "The sample scholarship rule accepts OBC, SC, ST or EWS applicants."
      );

      addCheck(
        form.parentEmployment !== "Government employee",
        "Parent employment",
        "The sample rule requires parents not to be government employees."
      );
    } else if (selectedScheme.category === "Agriculture") {
      addCheck(
        form.farmerType === "Yes",
        "Farmer requirement",
        "The applicant must be a farmer."
      );

      addCheck(
        form.land === "Yes",
        "Land ownership",
        "The applicant must own agricultural land."
      );

      addCheck(
        Number(form.landSize) > 0 && Number(form.landSize) <= 5,
        "Land holding",
        "The sample land holding limit is up to 5 acres."
      );

      addCheck(
        age >= 18,
        "Age requirement",
        "The applicant must be at least 18 years old."
      );
    } else if (selectedScheme.category === "Housing") {
      addCheck(
        form.house === "No",
        "House ownership",
        "The applicant must not own a permanent house."
      );

      addCheck(
        income <= 300000,
        "Annual family income",
        "The sample annual family income limit is ₹3,00,000."
      );

      addCheck(
        Boolean(form.housingType),
        "Housing condition",
        "Current housing condition must be provided."
      );
    } else if (selectedScheme.category === "Healthcare") {
      addCheck(
        form.rationCard === "Yes",
        "Ration card requirement",
        "A ration card is required under this sample rule."
      );

      addCheck(
        income <= 500000,
        "Annual family income",
        "The sample annual family income limit is ₹5,00,000."
      );

      addCheck(
        form.healthCard !== "Yes",
        "Existing health coverage",
        "The sample rule requires that you do not already have a government health card."
      );
    } else if (selectedScheme.category === "Employment") {
      addCheck(
        age >= 18 && age <= 35,
        "Age requirement",
        "The sample age range is 18–35 years."
      );

      addCheck(
        ["Unemployed", "Student"].includes(form.employmentStatus),
        "Employment status",
        "The applicant must be unemployed or a student."
      );

      addCheck(
        Boolean(form.qualification),
        "Educational qualification",
        "Your educational qualification must be provided."
      );
    } else if (selectedScheme.category === "Social Welfare") {
      addCheck(
        age >= 60,
        "Age requirement",
        "The sample age requirement is 60 years or above."
      );

      addCheck(
        income <= 200000,
        "Annual family income",
        "The sample annual family income limit is ₹2,00,000."
      );

      addCheck(
        form.support === "No",
        "Government assistance",
        "The sample rule requires that you are not already receiving government assistance."
      );
    }

    const failedChecks = checks.filter((check) => !check.passed);
    const eligible = failedChecks.length === 0;

    setAssessment({
      status: eligible ? "eligible" : "not-eligible",
      checks,
      messageKey: eligible ? "eligibleMessage" : "notEligibleMessage"
    });
  }

  return (
    <>
      <PageTitle
        eyebrow="PERSONALIZED DISCOVERY"
        title="Eligibility Explorer"
        description={
          selectedScheme
            ? `Answer these questions to check your eligibility for ${selectedScheme.name}.`
            : "Select a scheme from Find Schemes to receive a personalized eligibility assessment."
        }
      />

      {selectedScheme && (
        <div className="selected-scheme-banner">
          <span>{t("SELECTED SCHEME")}</span>
          <h3>{t(selectedScheme.name)}</h3>
          <p>
            {t(selectedScheme.category)} · {t(selectedScheme.level)}
          </p>
        </div>
      )}

      <div className="form-layout">
        <form className="main-form" onSubmit={handleSubmit}>
          <h2>{t("Tell us about yourself")}</h2>
          <p>{t("Fields marked with * are required.")}</p>

          {questions.map((question) => (
            <div className="eligibility-field" key={question.name}>
              <label htmlFor={question.name}>
                {t(question.label)}
                {question.required && " *"}
              </label>

              {question.type === "select" ? (
                <select
                  id={question.name}
                  name={question.name}
                  value={form[question.name] || ""}
                  onChange={handleChange}
                  required={question.required}
                >
                  <option value="">
                    {t("Select an option")}
                  </option>

                  {question.options.map((option) => (
                    <option key={option} value={option}>
                      {t(option)}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={question.name}
                  type={question.type}
                  name={question.name}
                  value={form[question.name] || ""}
                  onChange={handleChange}
                  placeholder={t(question.placeholder || "")}
                  required={question.required}
                  min={question.type === "number" ? "0" : undefined}
                />
              )}
            </div>
          ))}

          <div className="document-upload">
            <h3>{t("Upload Supporting Documents")}</h3>

            <p>
              {t("Select documents to support your application. You can select multiple files.")}
            </p>

            <label htmlFor="eligibility-documents">
              {t("Choose documents")}
            </label>

            <input
              id="eligibility-documents"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              multiple
              onChange={(e) => {
                setDocuments(Array.from(e.target.files || []));
                setAssessment(null);
              }}
            />

            {documents.length > 0 && (
              <div className="uploaded-file-list">
                <strong>{t("Selected documents:")}</strong>

                {documents.map((file, index) => (
                  <p key={`${file.name}-${index}`}>
                    ✓ {file.name}
                  </p>
                ))}
              </div>
            )}

            <small>{t("Accepted formats: PDF, JPG and PNG.")}</small>
          </div>

          <button className="btn-primary submit-btn" type="submit">
            {t("Check My Eligibility")} →
          </button>

          {assessment && (
            <div
              className={`assessment-result ${
                assessment.status === "eligible"
                  ? "assessment-eligible"
                  : assessment.status === "not-eligible"
                  ? "assessment-not-eligible"
                  : "assessment-incomplete"
              }`}
            >
              <div className="assessment-heading">
                <span className="assessment-icon">
                  {assessment.status === "eligible"
                    ? "✓"
                    : assessment.status === "not-eligible"
                    ? "✕"
                    : "!"}
                </span>

                <div>
                  <h2>
                    {assessment.status === "eligible"
                      ? t("You may be eligible!")
                      : assessment.status === "not-eligible"
                      ? t("You do not meet all the requirements")
                      : t("Assessment incomplete")}
                  </h2>

                  <p>
                    {assessment.messageKey === "eligibleMessage"
                      ? t("Congratulations! Based on your answers, you meet all the sample eligibility conditions for") +
                        " " +
                        t(selectedScheme?.name || "") +
                        "."
                      : assessment.messageKey === "notEligibleMessage"
                      ? t("Based on your answers, you do not currently meet all the sample eligibility conditions for") +
                        " " +
                        t(selectedScheme?.name || "") +
                        ". " +
                        t("Please review the failed conditions below.")
                      : t(assessment.messageKey)}
                  </p>
                </div>
              </div>

              {assessment.checks.length > 0 && (
                <div className="assessment-checks">
                  <h3>{t("Eligibility condition details")}</h3>

                  {assessment.checks.map((check, index) => (
                    <div className="assessment-check" key={index}>
                      <span
                        className={
                          check.passed ? "check-pass" : "check-fail"
                        }
                      >
                        {check.passed ? "✓" : "✕"}
                      </span>

                      <div>
                        <strong>{t(check.title)}</strong>
                        <p>{t(check.reason)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="assessment-disclaimer">
                {t("This is a prototype assessment using sample eligibility rules. It is not an official government decision or approval. Uploaded documents are not verified.")}
              </div>
            </div>
          )}
        </form>

        <aside className="info-panel">
          <div className="info-symbol">✦</div>
          <h3>{t("How it works")}</h3>

          <p>
            {t("Answer scheme-related questions and provide supporting documents to prepare your eligibility assessment.")}
          </p>

          <ul>
            <li>{t("Scheme-specific questions")}</li>
            <li>{t("Automatic eligibility assessment")}</li>
            <li>{t("Clear reasons for failed conditions")}</li>
            <li>{t("Supporting document selection")}</li>
          </ul>

          <div className="privacy-note">
            {t("This prototype uses sample rules for demonstration purposes.")}
          </div>
        </aside>
      </div>
    </>
  );
}

function Assistant() {
  const { t } = useLanguage();

  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const greeting =
    "Hello! I'm PolicyPilot AI. Ask me anything about government schemes, eligibility, required documents or application procedures. I'm here to help!";

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: greeting
    }
  ]);

  async function sendMessage(e) {
    e.preventDefault();

    const userQuestion = question.trim();

    if (!userQuestion || isLoading) return;

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        role: "user",
        text: userQuestion
      }
    ]);

    setQuestion("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: userQuestion
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to get an AI response."
        );
      }

      if (!data.reply) {
        throw new Error("Gemini returned an empty response.");
      }

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "assistant",
          text: data.reply
        }
      ]);

    } catch (error) {
      console.error("AI Assistant Error:", error);

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "assistant",
          text:
            "Sorry, I couldn't connect to the AI service. " +
            (error.message ||
              "Please check whether the backend is running and try again.")
        }
      ]);

    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <PageTitle
        eyebrow="INTELLIGENT SUPPORT"
        title="AI Scheme Assistant"
        description="Your conversational guide to understanding government benefits."
      />

      <div className="chat-container">
        <div className="chat-header">
          <div className="chat-avatar">✧</div>

          <div>
            <strong>{t("PolicyPilot Assistant")}</strong>
            <small>
              {isLoading
                ? "AI is thinking..."
                : t("Online · Ready to help")}
            </small>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((message, index) => (
            <div
              className={`message ${message.role}`}
              key={index}
            >
              {message.text}
            </div>
          ))}

          {isLoading && (
            <div className="message assistant">
              Thinking... Please wait.
            </div>
          )}
        </div>

        <form
          className="chat-input"
          onSubmit={sendMessage}
        >
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t("Ask your question here...")}
            disabled={isLoading}
          />

          <button
            type="submit"
            disabled={isLoading || !question.trim()}
          >
            {isLoading ? "Sending..." : `${t("Send")} ↑`}
          </button>
        </form>
      </div>
    </>
  );
}

function Applications() {
  const { t } = useLanguage();

  return (
    <>
      <PageTitle
        eyebrow="APPLICATION MANAGEMENT"
        title="Application Tracker"
        description="Keep track of the government benefit applications you choose to manage."
      />

      <div className="empty-state">
        <div className="empty-icon">▣</div>

        <h2>{t("Your application workspace")}</h2>

        <p>
          {t("No applications have been added. In a later phase, you can create application records, track progress and manage reminders.")}
        </p>

        <span className="coming-soon">
          {t("Application workflow coming soon")}
        </span>
      </div>
    </>
  );
}

function EntryRedirect() {
  return <Navigate to="/register" replace />;
}

function ProtectedLayout() {
  const session = JSON.parse(
    localStorage.getItem("policyPilotSession") || "null"
  );

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return <Layout />;
}

function Layout() {
  const { t } = useLanguage();

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-area">
        <Header />

        <main className="content">
          <Routes>
            <Route path="/overview" element={<Dashboard />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/eligibility" element={<Eligibility />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/applications" element={<Applications />} />
          </Routes>
        </main>

        <footer className="footer">
          {t("PolicyPilot AI · Hackathon Prototype · Verify scheme details with official sources.")}
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EntryRedirect />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/*" element={<ProtectedLayout />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
