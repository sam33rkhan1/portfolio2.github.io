import { useState } from "react";

const allSkills = [
  // Cloud & Azure
  { name: "Microsoft Azure", icon: "☁️", color: "#0078D4", category: "Cloud" },
  { name: "Azure DevOps", icon: "🔧", color: "#0078D4", category: "Cloud" },
  { name: "Azure Functions", icon: "⚡", color: "#0078D4", category: "Cloud" },
  { name: "Cloud Security", icon: "🔒", color: "#107C10", category: "Cloud" },
  { name: "Microsoft Intune", icon: "📱", color: "#0078D4", category: "Cloud" },
  { name: "Office 365", icon: "📧", color: "#D83B01", category: "Cloud" },
  // Automation & DevOps
  { name: "PowerShell", icon: "💻", color: "#5391FE", category: "Automation" },
  { name: "Power Automate", icon: "🔄", color: "#742774", category: "Automation" },
  { name: "Group Policy", icon: "⚙️", color: "#5391FE", category: "Automation" },
  { name: "Git", icon: "🌿", color: "#F05032", category: "Automation" },
  // Security & Monitoring
  { name: "Microsoft Defender", icon: "🛡️", color: "#00BCF2", category: "Security" },
  { name: "Bitdefender", icon: "🛡️", color: "#ED1C24", category: "Security" },
  { name: "Grafana", icon: "📊", color: "#F46800", category: "Security" },
  { name: "Syslog", icon: "📋", color: "#F46800", category: "Security" },
  // Networking & Infrastructure
  { name: "LAN / WAN", icon: "🌐", color: "#107C10", category: "Networking" },
  { name: "DNS", icon: "🔗", color: "#107C10", category: "Networking" },
  { name: "VMware ESXi", icon: "🖥️", color: "#607078", category: "Networking" },
  { name: "VMware vSphere", icon: "🖥️", color: "#607078", category: "Networking" },
  { name: "Active Directory", icon: "👤", color: "#0078D4", category: "Networking" },
  { name: "NAS", icon: "💾", color: "#607078", category: "Networking" },
  { name: "Veeam", icon: "💾", color: "#00B336", category: "Networking" },
  { name: "RDS", icon: "🖥️", color: "#0078D4", category: "Networking" },
  // Tools
  { name: "Jira", icon: "📌", color: "#0052CC", category: "Tools" },
  { name: "Confluence", icon: "📝", color: "#0052CC", category: "Tools" },
  { name: "Microsoft Office", icon: "📄", color: "#D83B01", category: "Tools" },
  { name: "SQL", icon: "🗄️", color: "#CC2927", category: "Tools" },
  { name: "C# / .NET", icon: "💡", color: "#512BD4", category: "Tools" },
  { name: "Windows & Linux", icon: "🐧", color: "#FCC624", category: "Tools" },
];

const experience = [
  {
    role: "Information Technology Support Engineer",
    company: "Zenz Technologies",
    type: "Full-time",
    period: "May 2025 – Present",
    duration: "11 mos",
    location: "Amsterdam Area · Hybrid",
    color: "#7c3aed",
    bullets: [
      "Manage and maintain IT infrastructure across Microsoft Azure, Azure DevOps, and Office 365 environments.",
      "Implement cloud security measures and automate workflows using Microsoft Power Automate and PowerShell.",
      "Ensure endpoint protection with Microsoft Defender and maintain secure, efficient systems.",
      "Monitor and analyze system performance and logs using Grafana.",
      "Support IT service management, project tracking, and collaboration using Azure DevOps and Git.",
      "Demonstrate strong communication skills for effective troubleshooting, end-user support, and team collaboration.",
    ],
  },
  {
    role: "Information Technology Support Engineer",
    company: "Dynamic Credit",
    type: "Full-time",
    period: "Apr 2022 – May 2025",
    duration: "3 yrs 2 mos",
    location: "Amsterdam, Netherlands · On-site",
    color: "#0ea5e9",
    bullets: [
      "Managed Windows and cloud environments using Microsoft Azure, Office 365, Active Directory, and Microsoft Intune.",
      "Administered VMware vSphere/ESXi virtualization, LAN/WAN networking, DNS management, and NAS solutions.",
      "Ensured endpoint security with Bitdefender and Microsoft Defender; backup solutions via Veeam; remote desktop via RDS.",
      "Used Jira and Confluence for IT service management; print management with MyQ.",
      "Monitored systems via Syslog and implemented effective group policies to maintain secure and efficient IT operations.",
    ],
  },
  {
    role: "Cloud Engineer Student",
    company: "TechGrounds",
    type: "Full-time",
    period: "Apr 2021 – Apr 2022",
    duration: "1 yr 1 mo",
    location: "Amsterdam Area",
    color: "#f97316",
    bullets: [
      "Completed intensive cloud engineering programme focused on Azure cloud infrastructure.",
      "Gained hands-on experience with cloud architecture, networking, and DevOps practices.",
    ],
  },
  {
    role: "Chef",
    company: "che Buono",
    type: "Full-time",
    period: "Nov 2019 – Nov 2020",
    duration: "1 yr 1 mo",
    location: "Amsterdam",
    color: "#ec4899",
    bullets: [
      "Managed kitchen operations and ensured high-quality food preparation and presentation.",
      "Demonstrated leadership and teamwork skills in a fast-paced environment.",
    ],
  },
  {
    role: "Sous Chef",
    company: "The Seafood Bar",
    type: "Full-time",
    period: "Nov 2017 – Nov 2019",
    duration: "2 yrs 1 mo",
    location: "Amsterdam, Netherlands",
    color: "#ec4899",
    bullets: [
      "Assisted head chef in managing kitchen staff and daily operations.",
      "Maintained high standards for food quality, hygiene, and team coordination.",
    ],
  },
  {
    role: "Team Leader",
    company: "Vapiano",
    type: "Full-time",
    period: "Dec 2014 – Nov 2017",
    duration: "3 yrs",
    location: "The Randstad, Netherlands",
    color: "#f59e0b",
    bullets: [
      "Led team operations and supervised staff performance in a high-volume restaurant environment.",
      "Applied strong leadership, planning, and communication skills.",
    ],
  },
  {
    role: "Logistics Coordinator",
    company: "Tanger Supermarkten Slotermeer B.V.",
    type: "Full-time",
    period: "Dec 2013 – Dec 2014",
    duration: "1 yr 1 mo",
    location: "The Randstad, Netherlands",
    color: "#22c55e",
    bullets: [
      "Established long-term customer relationships through prompt and courteous service.",
      "Drafted budgets, monitored warehouse costs and reduced expenses where possible.",
      "Led warehouse improvement initiatives to advance operational efficiencies.",
      "Coordinated quarterly business reviews alongside senior management.",
      "Forecasted manpower requirements based on daily workload and company targets.",
      "Reported carrier-performance metrics and monthly cost reports to executive team.",
    ],
  },
  {
    role: "Receptionist",
    company: "Hotel White Tulip",
    type: "Full-time",
    period: "Dec 2012 – Dec 2013",
    duration: "1 yr 1 mo",
    location: "The Randstad, Netherlands",
    color: "#14b8a6",
    bullets: [
      "Greeted customers and visitors in-person and via telephone; resolved or escalated issues to management.",
      "Managed office inventory, vendor coordination, and documentation for meetings and filing.",
      "Monitored premises security, screened visitors, updated logs and issued passes.",
      "Made travel arrangements for management and executive staff.",
    ],
  },
  {
    role: "Information Technology Specialist",
    company: "Telconet Services (Pvt) Limited",
    type: "Full-time",
    period: "Oct 2009 – Mar 2012",
    duration: "2 yrs 6 mos",
    location: "Pakistan",
    color: "#8b5cf6",
    bullets: [
      "Designed and implemented complete WAN/LAN networks using Routers, Switches, and Firewalls.",
      "Built Customer Premise Data IP Networks and VPN solutions; designed IP Addressing plans.",
      "Worked on AMR (Automatic Meter Reading) systems in C#, ASP.NET, SQL Server, and MDMS.",
      "Maintained databases; implemented and administered advanced Microsoft technologies.",
      "Monitored servers, network connections, firewalls, and corporate filters.",
      "Trained and supported end-users with software, hardware, and network standards.",
    ],
  },
  {
    role: "Junior Network Administrator",
    company: "Hazara University Manshera",
    type: "Full-time",
    period: "Mar 2008 – Aug 2009",
    duration: "1 yr 6 mos",
    location: "Pakistan",
    color: "#06b6d4",
    bullets: [
      "Designed a LAN network for university labs and developed two IT labs from scratch.",
      "Designed and implemented new IP Addressing plans.",
      "Monitored network performance and provided real-time and historical statistical reports.",
      "Identified and resolved issues with firewalls, routers, switches, and wireless access points.",
    ],
  },
];

const highlights = [
  { title: "Cloud Infrastructure", desc: "Manage and maintain IT infrastructure across Microsoft Azure environments at scale.", icon: "☁️", colors: "#3b82f6, #06b6d4" },
  { title: "Security & Compliance", desc: "Implement cloud security measures and ensure endpoint protection with Microsoft Defender and Bitdefender.", icon: "🛡️", colors: "#8b5cf6, #ec4899" },
  { title: "Automation & DevOps", desc: "Automate workflows using Power Automate and PowerShell; manage CI/CD pipelines via Azure DevOps.", icon: "⚡", colors: "#f97316, #eab308" },
  { title: "Monitoring & Analytics", desc: "Monitor system performance and analyze logs with Grafana and Syslog for proactive issue resolution.", icon: "📊", colors: "#22c55e, #14b8a6" },
];

const skillCategories = ["All", "Cloud", "Automation", "Security", "Networking", "Tools"];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("about");
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [expandedJob, setExpandedJob] = useState(0);
  const [skillFilter, setSkillFilter] = useState("All");

  const navItems = ["about", "experience", "expertise", "skills", "contact"];

  const filteredSkills = skillFilter === "All"
    ? allSkills
    : allSkills.filter((s) => s.category === skillFilter);

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }} className="min-h-screen bg-gray-950 text-white">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div style={{ position: "absolute", top: "-10%", left: "-10%", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(120,80,255,0.18) 0%, transparent 70%)", animation: "pulse 8s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "0", right: "-5%", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(0,188,242,0.13) 0%, transparent 70%)", animation: "pulse 10s ease-in-out infinite 2s" }} />
        <div style={{ position: "absolute", top: "40%", left: "40%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(244,104,0,0.1) 0%, transparent 70%)", animation: "pulse 12s ease-in-out infinite 4s" }} />
      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { transform: scale(1); opacity: 0.8; } 50% { transform: scale(1.15); opacity: 1; } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
        @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .nav-link { position: relative; transition: color 0.2s; }
        .nav-link::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 2px; background: linear-gradient(90deg, #7c3aed, #06b6d4); transition: width 0.3s ease; }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }
        .skill-chip { transition: transform 0.2s, box-shadow 0.2s; }
        .skill-chip:hover { transform: translateY(-3px) scale(1.05); }
        .card-hover { transition: transform 0.25s, box-shadow 0.25s; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
        .gradient-text { background: linear-gradient(135deg, #a78bfa, #38bdf8, #f472b6, #fb923c); background-size: 300% 300%; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: gradientShift 5s ease infinite; }
        .section-fade { animation: fadeUp 0.4s ease forwards; }
        .job-card { transition: all 0.25s ease; }
        .filter-btn { transition: all 0.2s ease; }
      `}</style>

      {/* Navbar */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(3,7,18,0.85)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-0.02em" }} className="gradient-text">SK</span>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            {navItems.map((item) => (
              <button key={item} onClick={() => setActiveSection(item)}
                className={`nav-link ${activeSection === item ? "active" : ""}`}
                style={{ background: "none", border: "none", cursor: "pointer", color: activeSection === item ? "#a78bfa" : "#9ca3af", fontWeight: activeSection === item ? 600 : 400, fontSize: "0.9rem", textTransform: "capitalize", padding: "4px 0" }}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto", padding: "80px 24px 64px", textAlign: "center" }}>
        <div style={{ width: "96px", height: "96px", borderRadius: "50%", margin: "0 auto 24px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", fontWeight: 700, background: "linear-gradient(135deg, #7c3aed, #06b6d4)", boxShadow: "0 0 40px rgba(124,58,237,0.5)", animation: "float 4s ease-in-out infinite" }}>SK</div>
        <div style={{ display: "inline-block", borderRadius: "999px", padding: "6px 20px", fontSize: "0.8rem", fontWeight: 500, color: "#c4b5fd", marginBottom: "16px", letterSpacing: "0.05em", textTransform: "uppercase", background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.3))", border: "1px solid rgba(124,58,237,0.4)" }}>
          Open to opportunities
        </div>
        <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: "12px", letterSpacing: "-0.03em", color: "#f8fafc" }}>Sameer Khan</h1>
        <h2 className="gradient-text" style={{ fontSize: "clamp(1rem, 3vw, 1.4rem)", fontWeight: 600, marginBottom: "20px" }}>IT Support Engineer III · Cloud Engineer</h2>
        <p style={{ color: "#9ca3af", fontSize: "1rem", maxWidth: "580px", margin: "0 auto 16px", lineHeight: 1.7 }}>
          5 years of IT experience across cloud infrastructure, security, networking, and automation — based in Amsterdam 🇳🇱.
        </p>
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap", marginBottom: "36px" }}>
          {["Azure", "PowerShell", "DevOps", "Cloud Security", "Grafana"].map(tag => (
            <span key={tag} style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)", borderRadius: "999px", padding: "4px 14px", fontSize: "0.8rem", color: "#c4b5fd" }}>{tag}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => setActiveSection("contact")} style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)", color: "white", border: "none", borderRadius: "12px", padding: "13px 28px", fontWeight: 600, fontSize: "0.95rem", cursor: "pointer", boxShadow: "0 8px 24px rgba(124,58,237,0.35)", transition: "opacity 0.2s" }}
            onMouseOver={e => e.target.style.opacity = "0.85"} onMouseOut={e => e.target.style.opacity = "1"}>Get in Touch</button>
          <button onClick={() => setActiveSection("experience")} style={{ background: "rgba(255,255,255,0.05)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "12px", padding: "13px 28px", fontWeight: 600, fontSize: "0.95rem", cursor: "pointer", transition: "background 0.2s" }}
            onMouseOver={e => e.target.style.background = "rgba(255,255,255,0.1)"} onMouseOut={e => e.target.style.background = "rgba(255,255,255,0.05)"}>View Experience</button>
        </div>
      </header>

      {/* Main */}
      <main style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto", padding: "0 24px 96px" }}>

        {/* ABOUT */}
        {activeSection === "about" && (
          <div className="section-fade">
            <div style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(6,182,212,0.1))", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "24px", padding: "40px", marginBottom: "24px" }}>
              <h2 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "16px", color: "#f1f5f9" }}>About Me</h2>
              <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "1rem", maxWidth: "700px" }}>
                Results-driven IT professional with 5 years ofyears of experience spanning cloud engineering, network administration, IT support, and infrastructure management. Based in Amsterdam, I specialise in Microsoft Azure ecosystems and bring a hands-on, detail-oriented approach to every challenge.
              </p>
              <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "1rem", maxWidth: "700px", marginTop: "14px" }}>
                From designing LAN networks in Pakistan to managing hybrid cloud environments for financial firms in Amsterdam — I've built a diverse and deep technical foundation. Outside of work, you'll find me following sports. ⚽🏀
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "16px", marginTop: "36px" }}>
                {[
                  { label: "Years Experience", value: "5+", color: "#a78bfa" },
                  { label: "Jobs Held", value: "10", color: "#38bdf8" },
                  { label: "Skills", value: "30+", color: "#fb923c" },
                  { label: "Based In", value: "Amsterdam", color: "#34d399" },
                ].map(stat => (
                  <div key={stat.label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: "14px", padding: "20px 14px", textAlign: "center", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ fontSize: "1.75rem", fontWeight: 800, color: stat.color, marginBottom: "4px" }}>{stat.value}</div>
                    <div style={{ color: "#64748b", fontSize: "0.8rem" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* EXPERIENCE */}
        {activeSection === "experience" && (
          <div className="section-fade">
            <h2 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "6px", color: "#f1f5f9" }}>Work Experience</h2>
            <p style={{ color: "#64748b", marginBottom: "32px" }}>5 years ofyears across IT, cloud, networking, and operations.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {experience.map((job, i) => (
                <div key={i} className="job-card" style={{ background: expandedJob === i ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)", border: `1px solid ${expandedJob === i ? job.color + "55" : "rgba(255,255,255,0.07)"}`, borderRadius: "16px", overflow: "hidden", cursor: "pointer" }}
                  onClick={() => setExpandedJob(expandedJob === i ? null : i)}>
                  {/* Header row */}
                  <div style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: "16px" }}>
                    <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: job.color + "22", border: `1px solid ${job.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", fontWeight: 700, color: job.color, flexShrink: 0 }}>
                      {job.company[0]}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, color: "#f1f5f9", fontSize: "0.97rem" }}>{job.role}</div>
                      <div style={{ color: "#64748b", fontSize: "0.85rem", marginTop: "2px" }}>{job.company} · {job.type}</div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{ fontSize: "0.8rem", color: job.color, fontWeight: 500 }}>{job.period}</div>
                      <div style={{ fontSize: "0.75rem", color: "#475569", marginTop: "2px" }}>{job.duration}</div>
                    </div>
                    <div style={{ color: "#475569", fontSize: "1.1rem", marginLeft: "8px", transition: "transform 0.2s", transform: expandedJob === i ? "rotate(180deg)" : "rotate(0deg)" }}>▾</div>
                  </div>
                  {/* Location tag */}
                  {expandedJob === i && (
                    <div style={{ padding: "0 24px 16px" }}>
                      <span style={{ fontSize: "0.78rem", color: "#64748b", background: "rgba(255,255,255,0.05)", padding: "3px 10px", borderRadius: "999px" }}>📍 {job.location}</span>
                    </div>
                  )}
                  {/* Bullets */}
                  {expandedJob === i && (
                    <div style={{ padding: "0 24px 24px", display: "flex", flexDirection: "column", gap: "10px" }}>
                      {job.bullets.map((b, j) => (
                        <div key={j} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                          <span style={{ color: job.color, marginTop: "3px", flexShrink: 0 }}>▸</span>
                          <span style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: 1.65 }}>{b}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERTISE */}
        {activeSection === "expertise" && (
          <div className="section-fade">
            <h2 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "6px", color: "#f1f5f9" }}>Areas of Expertise</h2>
            <p style={{ color: "#64748b", marginBottom: "32px" }}>What I do best — day in, day out.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
              {highlights.map(h => (
                <div key={h.title} className="card-hover" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "28px" }}>
                  <div style={{ width: "50px", height: "50px", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", marginBottom: "18px", backgroundImage: `linear-gradient(135deg, ${h.colors})`, boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>{h.icon}</div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" }}>{h.title}</h3>
                  <p style={{ color: "#64748b", lineHeight: 1.65, fontSize: "0.9rem" }}>{h.desc}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "28px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "28px" }}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "16px" }}>Full Capabilities</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  "🔵 Azure infrastructure design, deployment, and ongoing management",
                  "🟣 Workflow automation with Microsoft Power Automate and PowerShell scripting",
                  "🟠 Endpoint security and compliance via Microsoft Defender and Bitdefender",
                  "🟢 Log analysis & performance monitoring through Grafana and Syslog",
                  "⚪ VMware vSphere/ESXi virtualization and LAN/WAN networking",
                  "🔴 IT service management with Jira, Confluence, Azure DevOps & Git",
                  "🟡 Active Directory, Microsoft Intune, Group Policy, and RDS administration",
                  "🔵 Database design, SQL, C#/.NET development and network architecture",
                ].map(item => (
                  <div key={item} style={{ color: "#94a3b8", fontSize: "0.92rem", lineHeight: 1.6 }}>{item}</div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SKILLS */}
        {activeSection === "skills" && (
          <div className="section-fade">
            <h2 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "6px", color: "#f1f5f9" }}>Tech Stack & Skills</h2>
            <p style={{ color: "#64748b", marginBottom: "24px" }}>30+ skills across cloud, networking, security, and beyond.</p>
            {/* Category filter */}
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "28px" }}>
              {skillCategories.map(cat => (
                <button key={cat} className="filter-btn" onClick={() => setSkillFilter(cat)}
                  style={{ padding: "7px 18px", borderRadius: "999px", border: `1px solid ${skillFilter === cat ? "#7c3aed" : "rgba(255,255,255,0.1)"}`, background: skillFilter === cat ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.04)", color: skillFilter === cat ? "#c4b5fd" : "#64748b", fontSize: "0.85rem", fontWeight: skillFilter === cat ? 600 : 400, cursor: "pointer" }}>
                  {cat}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              {filteredSkills.map(skill => (
                <div key={skill.name} className="skill-chip"
                  onMouseEnter={() => setHoveredSkill(skill.name)} onMouseLeave={() => setHoveredSkill(null)}
                  style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 18px", borderRadius: "12px", border: `1px solid ${hoveredSkill === skill.name ? skill.color + "88" : "rgba(255,255,255,0.08)"}`, background: hoveredSkill === skill.name ? skill.color + "22" : "rgba(255,255,255,0.04)", cursor: "default", boxShadow: hoveredSkill === skill.name ? `0 4px 20px ${skill.color}33` : "none", transition: "all 0.25s ease" }}>
                  <span style={{ fontSize: "1.1rem" }}>{skill.icon}</span>
                  <span style={{ color: hoveredSkill === skill.name ? "#f1f5f9" : "#94a3b8", fontWeight: 500, fontSize: "0.88rem", transition: "color 0.2s" }}>{skill.name}</span>
                </div>
              ))}
            </div>

            {/* Top proficiency bars */}
            <div style={{ marginTop: "40px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "28px" }}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "24px" }}>Top Proficiencies</h3>
              {[
                { name: "Microsoft Azure", pct: 93, color: "#0078D4" },
                { name: "PowerShell Automation", pct: 90, color: "#5391FE" },
                { name: "Cloud Security", pct: 88, color: "#107C10" },
                { name: "Azure DevOps / Git", pct: 88, color: "#0078D4" },
                { name: "VMware / Virtualization", pct: 82, color: "#607078" },
                { name: "Grafana / Syslog", pct: 83, color: "#F46800" },
                { name: "Networking (LAN/WAN/DNS)", pct: 86, color: "#22c55e" },
              ].map(item => (
                <div key={item.name} style={{ marginBottom: "18px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                    <span style={{ color: "#cbd5e1", fontSize: "0.9rem", fontWeight: 500 }}>{item.name}</span>
                    <span style={{ color: "#64748b", fontSize: "0.85rem" }}>{item.pct}%</span>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "999px", height: "7px", overflow: "hidden" }}>
                    <div style={{ width: `${item.pct}%`, height: "100%", borderRadius: "999px", background: `linear-gradient(90deg, ${item.color}, ${item.color}aa)`, boxShadow: `0 0 10px ${item.color}66` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACT */}
        {activeSection === "contact" && (
          <div className="section-fade">
            <div style={{ maxWidth: "580px", margin: "0 auto", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "14px" }}>👋</div>
              <h2 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "10px", color: "#f1f5f9" }}>Let's Connect</h2>
              <p style={{ color: "#64748b", lineHeight: 1.7, marginBottom: "36px" }}>
                Based in Amsterdam 🇳🇱, I'm always open to new challenges, collaborations, or a good conversation about cloud infrastructure and automation.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {[
                  { icon: "✉️", label: "Email", value: "sam33r.khan1@gmail.com", href: "mailto:sam33r.khan1@gmail.com", color: "#a78bfa" },
                  { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/sameer-khan", href: "#", color: "#38bdf8" },
                  { icon: "🐙", label: "GitHub", value: "github.com/skhan", href: "#", color: "#fb923c" },
                ].map(contact => (
                  <a key={contact.label} href={contact.href} className="card-hover"
                    style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 24px", borderRadius: "14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", textDecoration: "none", color: "inherit" }}>
                    <span style={{ fontSize: "1.4rem" }}>{contact.icon}</span>
                    <div style={{ textAlign: "left" }}>
                      <div style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "2px" }}>{contact.label}</div>
                      <div style={{ color: contact.color, fontWeight: 500, fontSize: "0.93rem" }}>{contact.value}</div>
                    </div>
                    <span style={{ marginLeft: "auto", color: "#334155" }}>→</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{ position: "relative", zIndex: 1, borderTop: "1px solid rgba(255,255,255,0.06)", padding: "20px 24px", textAlign: "center", color: "#334155", fontSize: "0.82rem" }}>
        © 2026 Sameer Khan · IT Support Engineer III / Cloud Engineer · Amsterdam 🇳🇱
      </footer>
    </div>
  );
}