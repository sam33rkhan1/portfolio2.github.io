import { useState, useEffect, useRef, useCallback } from "react";

// ── THEME ─────────────────────────────────────────────────────────────────────
const T = {
  bg:"#07080f", win:"rgba(10,12,28,0.92)", winBorder:"rgba(168,85,247,0.35)",
  titleBar:"linear-gradient(135deg,rgba(168,85,247,0.18),rgba(34,211,238,0.12))",
  taskbar:"rgba(5,7,20,0.97)", text:"#f0e8ff", muted:"#7c6f9a", dim:"#2e2548",
  neon1:"#c084fc", neon2:"#22d3ee", neon3:"#f472b6", neon4:"#fb923c", neon5:"#4ade80",
  glow1:"rgba(192,132,252,0.45)", glow2:"rgba(34,211,238,0.35)", glow3:"rgba(244,114,182,0.35)",
};
function hexToRgb(hex){const r=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);return r?`${parseInt(r[1],16)},${parseInt(r[2],16)},${parseInt(r[3],16)}`:"168,85,247";}

// ── ANIMATED WALLPAPER ────────────────────────────────────────────────────────
function Wallpaper() {
  const canvasRef = useRef(null);
  const frameRef  = useRef(null);
  const stateRef  = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    // ── particles ──
    const NUM_STARS   = 120;
    const NUM_FLOATS  = 18;
    const NUM_METEORS = 3;

    const rand = (a, b) => Math.random() * (b - a) + a;

    const stars = Array.from({ length: NUM_STARS }, () => ({
      x: rand(0, window.innerWidth),
      y: rand(0, window.innerHeight),
      r: rand(0.3, 1.6),
      alpha: rand(0.2, 0.9),
      speed: rand(0.0003, 0.002),
      phase: rand(0, Math.PI * 2),
    }));

    const floats = Array.from({ length: NUM_FLOATS }, () => ({
      x: rand(0, window.innerWidth),
      y: rand(0, window.innerHeight),
      r: rand(2, 5),
      alpha: rand(0.3, 0.8),
      vx: rand(-0.2, 0.2),
      vy: rand(-0.15, 0.15),
      color: [T.neon1, T.neon2, T.neon3, T.neon4, T.neon5][Math.floor(rand(0, 5))],
      pulse: rand(0, Math.PI * 2),
      pulseSpeed: rand(0.01, 0.03),
    }));

    const meteors = Array.from({ length: NUM_METEORS }, () => ({
      x: rand(0, window.innerWidth),
      y: rand(-100, 0),
      len: rand(60, 140),
      speed: rand(4, 9),
      alpha: 0,
      active: false,
      delay: rand(0, 300),
      timer: 0,
    }));

    // aurora blobs (slow CSS-like animation via canvas)
    const blobs = [
      { cx:0.15, cy:0.4,  rx:0.28, ry:0.35, color:"rgba(168,85,247,", baseA:0.12, dA:0.04, phase:0,   speed:0.004 },
      { cx:0.85, cy:0.15, rx:0.3,  ry:0.32, color:"rgba(34,211,238,",  baseA:0.10, dA:0.04, phase:1.5, speed:0.003 },
      { cx:0.70, cy:0.85, rx:0.3,  ry:0.28, color:"rgba(244,114,182,", baseA:0.09, dA:0.03, phase:3.0, speed:0.005 },
      { cx:0.40, cy:0.70, rx:0.22, ry:0.22, color:"rgba(251,146,60,",  baseA:0.07, dA:0.03, phase:4.5, speed:0.006 },
    ];

    stateRef.current = { stars, floats, meteors, blobs, t: 0 };

    const draw = () => {
      const W = canvas.width, H = canvas.height;
      const { stars, floats, meteors, blobs } = stateRef.current;
      stateRef.current.t += 1;
      const t = stateRef.current.t;

      // clear
      ctx.fillStyle = T.bg;
      ctx.fillRect(0, 0, W, H);

      // ── aurora blobs ──
      blobs.forEach(b => {
        const alpha = b.baseA + Math.sin(t * b.speed + b.phase) * b.dA;
        const grd = ctx.createRadialGradient(b.cx * W, b.cy * H, 0, b.cx * W, b.cy * H, Math.max(b.rx * W, b.ry * H));
        grd.addColorStop(0, `${b.color}${(alpha * 2).toFixed(3)})`);
        grd.addColorStop(0.5, `${b.color}${alpha.toFixed(3)})`);
        grd.addColorStop(1, `${b.color}0)`);
        ctx.save();
        ctx.scale(1, b.ry / b.rx);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(b.cx * W, (b.cy * H) / (b.ry / b.rx), b.rx * W, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // ── grid ──
      ctx.strokeStyle = "rgba(168,85,247,0.04)";
      ctx.lineWidth = 1;
      const gs = 44;
      for (let x = 0; x < W; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      // ── twinkling stars ──
      stars.forEach(s => {
        const a = s.alpha * (0.5 + 0.5 * Math.sin(t * s.speed * 60 + s.phase));
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // ── floating neon particles ──
      floats.forEach(f => {
        f.x += f.vx; f.y += f.vy; f.pulse += f.pulseSpeed;
        if (f.x < -10) f.x = W + 10; if (f.x > W + 10) f.x = -10;
        if (f.y < -10) f.y = H + 10; if (f.y > H + 10) f.y = -10;
        const pAlpha = f.alpha * (0.6 + 0.4 * Math.sin(f.pulse));
        ctx.save();
        ctx.globalAlpha = pAlpha;
        ctx.shadowBlur = 12;
        ctx.shadowColor = f.color;
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // ── shooting meteors ──
      meteors.forEach(m => {
        if (!m.active) {
          m.timer++;
          if (m.timer >= m.delay) {
            m.active = true; m.timer = 0;
            m.x = rand(W * 0.3, W); m.y = rand(-80, -20);
            m.alpha = 1; m.speed = rand(5, 10); m.len = rand(60, 150);
            m.delay = rand(200, 600);
          }
          return;
        }
        m.x -= m.speed * 0.6; m.y += m.speed;
        m.alpha -= 0.018;
        if (m.alpha <= 0 || m.y > H + 50) { m.active = false; m.timer = 0; return; }
        const angle = Math.atan2(m.speed, -m.speed * 0.6);
        const x2 = m.x - Math.cos(angle) * m.len;
        const y2 = m.y - Math.sin(angle) * m.len;
        const grd = ctx.createLinearGradient(m.x, m.y, x2, y2);
        grd.addColorStop(0, `rgba(255,255,255,${m.alpha})`);
        grd.addColorStop(0.3, `rgba(192,132,252,${m.alpha * 0.6})`);
        grd.addColorStop(1, "rgba(192,132,252,0)");
        ctx.save();
        ctx.strokeStyle = grd;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 8;
        ctx.shadowColor = T.neon1;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        // head dot
        ctx.globalAlpha = m.alpha;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // ── scanlines ──
      ctx.fillStyle = "rgba(0,0,0,0.06)";
      for (let y = 0; y < H; y += 4) { ctx.fillRect(0, y, W, 2); }

      frameRef.current = requestAnimationFrame(draw);
    };

    frameRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position:"absolute", inset:0, zIndex:0, display:"block" }} />;
}

// ── DATA ──────────────────────────────────────────────────────────────────────
const EXPERIENCE = [
  { role:"IT Support Engineer",   company:"Zenz Technologies",  period:"May 2025 – Present",  duration:"11 mos",     location:"Amsterdam · Hybrid",  color:T.neon1, bullets:["Manage and maintain IT infrastructure across Microsoft Azure, Azure DevOps, and Office 365.","Implement cloud security measures and automate workflows using Power Automate and PowerShell.","Ensure endpoint protection with Microsoft Defender.","Monitor system performance and logs using Grafana.","Support IT service management via Azure DevOps and Git."] },
  { role:"IT Support Engineer",   company:"Dynamic Credit",     period:"Apr 2022 – May 2025", duration:"3 yrs 2 mos",location:"Amsterdam · On-site", color:T.neon2, bullets:["Managed Azure, Office 365, Active Directory, and Microsoft Intune.","Administered VMware vSphere/ESXi, LAN/WAN, DNS, and NAS.","Endpoint security with Bitdefender and Defender; backups via Veeam.","Used Jira, Confluence, Syslog, and Group Policy."] },
  { role:"Cloud Engineer Student",company:"TechGrounds",        period:"Apr 2021 – Apr 2022", duration:"1 yr 1 mo",  location:"Amsterdam Area",      color:T.neon4, bullets:["Completed intensive cloud engineering programme on Azure.","Hands-on with cloud architecture, networking, and DevOps."] },
  { role:"Chef",                  company:"che Buono",           period:"Nov 2019 – Nov 2020", duration:"1 yr 1 mo",  location:"Amsterdam",           color:T.neon3, bullets:["Managed kitchen operations and quality food preparation.","Leadership in a fast-paced team environment."] },
  { role:"Sous Chef",             company:"The Seafood Bar",     period:"Nov 2017 – Nov 2019", duration:"2 yrs 1 mo", location:"Amsterdam",           color:T.neon3, bullets:["Assisted head chef in kitchen and staff management."] },
  { role:"Team Leader",           company:"Vapiano",             period:"Dec 2014 – Nov 2017", duration:"3 yrs",      location:"The Randstad",         color:T.neon4, bullets:["Led team operations and supervised staff in high-volume environment."] },
  { role:"Logistics Coordinator", company:"Tanger Supermarkten", period:"Dec 2013 – Dec 2014",duration:"1 yr 1 mo",  location:"The Randstad",         color:T.neon5, bullets:["Budgets, warehouse costs, and stock management.","Coordinated business reviews with senior management.","Forecasted manpower requirements."] },
  { role:"Receptionist",          company:"Hotel White Tulip",   period:"Dec 2012 – Dec 2013",duration:"1 yr 1 mo",  location:"The Randstad",         color:"#67e8f9",bullets:["Customer service, visitor screening, inventory management.","Travel arrangements and office coordination."] },
  { role:"IT Specialist",         company:"Telconet Services",   period:"Oct 2009 – Mar 2012",duration:"2 yrs 6 mos",location:"Pakistan",             color:"#a78bfa",bullets:["Designed WAN/LAN networks with Routers, Switches, Firewalls.","Built VPN and IP addressing solutions.","C#, ASP.NET, SQL Server, database design and maintenance."] },
  { role:"Junior Network Admin",  company:"Hazara University",   period:"Mar 2008 – Aug 2009",duration:"1 yr 6 mos", location:"Pakistan",             color:T.neon2, bullets:["Designed LAN for university labs, built 2 IT labs from scratch.","Monitored network; resolved firewall/switch issues."] },
];

const SKILLS = [
  { name:"Microsoft Azure",  icon:"☁️", color:"#60a5fa" }, { name:"Azure DevOps",    icon:"🔧", color:T.neon1   },
  { name:"Azure Functions",  icon:"⚡", color:"#818cf8" }, { name:"Cloud Security",  icon:"🔒", color:T.neon5   },
  { name:"Microsoft Intune", icon:"📱", color:"#60a5fa" }, { name:"Office 365",      icon:"📧", color:T.neon4   },
  { name:"PowerShell",       icon:"💻", color:"#818cf8" }, { name:"Power Automate",  icon:"🔄", color:T.neon1   },
  { name:"Group Policy",     icon:"⚙️", color:"#818cf8" }, { name:"Git",             icon:"🌿", color:T.neon4   },
  { name:"Defender",         icon:"🛡️", color:T.neon2   }, { name:"Bitdefender",     icon:"🛡️", color:T.neon3   },
  { name:"Grafana",          icon:"📊", color:T.neon4   }, { name:"Syslog",          icon:"📋", color:"#fbbf24" },
  { name:"LAN / WAN",        icon:"🌐", color:T.neon5   }, { name:"DNS",             icon:"🔗", color:T.neon5   },
  { name:"VMware ESXi",      icon:"🖥️", color:"#94a3b8" }, { name:"VMware vSphere",  icon:"🖥️", color:"#94a3b8" },
  { name:"Active Directory", icon:"👤", color:"#60a5fa" }, { name:"NAS",             icon:"💾", color:"#94a3b8" },
  { name:"Veeam",            icon:"💾", color:T.neon5   }, { name:"RDS",             icon:"🖥️", color:"#60a5fa" },
  { name:"Jira",             icon:"📌", color:"#60a5fa" }, { name:"Confluence",      icon:"📝", color:"#60a5fa" },
  { name:"SQL",              icon:"🗄️", color:T.neon3   }, { name:"C# / .NET",       icon:"💡", color:T.neon1   },
  { name:"Windows & Linux",  icon:"🐧", color:"#fbbf24" }, { name:"Networking",      icon:"🌐", color:T.neon5   },
];

const ICONS = [
  { id:"about",      label:"About Me",   emoji:"👤", color:T.neon1  },
  { id:"experience", label:"Experience", emoji:"💼", color:T.neon2  },
  { id:"skills",     label:"Skills",     emoji:"🛠️", color:T.neon4  },
  { id:"github",     label:"GitHub",     emoji:"🐙", color:"#e2e8f0"},
  { id:"contact",    label:"Contact",    emoji:"✉️", color:T.neon3  },
  { id:"terminal",   label:"Terminal",   emoji:"💻", color:T.neon5  },
];

const DEFAULTS = {
  about:      { title:"About Me — Sameer Khan",  w:500, h:400, x:70,  y:50  },
  experience: { title:"Experience",              w:640, h:480, x:140, y:70  },
  skills:     { title:"Skills & Technologies",   w:580, h:440, x:110, y:90  },
  github:     { title:"GitHub — sam33rkhan1",    w:460, h:360, x:180, y:80  },
  contact:    { title:"Contact",                 w:430, h:340, x:200, y:100 },
  terminal:   { title:"Terminal",                w:540, h:360, x:100, y:120 },
};

// ── CONTENT ───────────────────────────────────────────────────────────────────
function AboutContent() {
  return (
    <div style={{padding:"20px",height:"100%",overflowY:"auto",color:T.text}}>
      <div style={{display:"flex",gap:"18px",alignItems:"center",marginBottom:"18px"}}>
        <div style={{width:"70px",height:"70px",borderRadius:"50%",background:`linear-gradient(135deg,${T.neon1},${T.neon2})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.4rem",fontWeight:800,flexShrink:0,boxShadow:`0 0 24px ${T.glow1}`}}>SK</div>
        <div>
          <h2 style={{margin:0,fontSize:"1.25rem",fontWeight:800,color:"#fff",letterSpacing:"-0.02em"}}>Sameer Khan</h2>
          <p style={{margin:"4px 0 0",color:T.neon1,fontSize:"0.85rem",fontWeight:500}}>IT Support Engineer III · Cloud Engineer</p>
          <p style={{margin:"3px 0 0",color:T.muted,fontSize:"0.78rem"}}>📍 Amsterdam, Netherlands</p>
        </div>
      </div>
      <div style={{background:"rgba(168,85,247,0.08)",border:`1px solid rgba(168,85,247,0.2)`,borderRadius:"10px",padding:"14px",marginBottom:"14px",fontSize:"0.86rem",lineHeight:1.75,color:"#c4b9e0"}}>
        Results-driven IT professional with <strong style={{color:T.neon1}}>15+ years</strong> of experience spanning cloud engineering, network administration, IT support, and infrastructure management. Specialised in Microsoft Azure ecosystems.
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"9px"}}>
        {[{label:"Experience",value:"15+ yrs",c:T.neon1},{label:"Roles",value:"10",c:T.neon2},{label:"Skills",value:"28+",c:T.neon4},{label:"Based In",value:"Amsterdam",c:T.neon3}].map(s=>(
          <div key={s.label} style={{background:`rgba(255,255,255,0.04)`,border:`1px solid rgba(255,255,255,0.07)`,borderRadius:"9px",padding:"12px",textAlign:"center"}}>
            <div style={{fontSize:"1.05rem",fontWeight:800,color:s.c,textShadow:`0 0 12px ${s.c}88`}}>{s.value}</div>
            <div style={{fontSize:"0.72rem",color:T.muted,marginTop:"3px"}}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceContent() {
  const [exp,setExp]=useState(0);
  return (
    <div style={{padding:"12px",height:"100%",overflowY:"auto"}}>
      {EXPERIENCE.map((job,i)=>(
        <div key={i} onClick={()=>setExp(exp===i?null:i)}
          style={{marginBottom:"7px",background:exp===i?`rgba(${hexToRgb(job.color)},0.08)`:"rgba(255,255,255,0.02)",border:`1px solid ${exp===i?job.color+"88":"rgba(255,255,255,0.07)"}`,borderRadius:"10px",cursor:"pointer",overflow:"hidden",transition:"all 0.2s",boxShadow:exp===i?`0 0 16px ${job.color}22`:"none"}}>
          <div style={{padding:"11px 13px",display:"flex",alignItems:"center",gap:"10px"}}>
            <div style={{width:"34px",height:"34px",borderRadius:"8px",background:`rgba(${hexToRgb(job.color)},0.15)`,border:`1px solid ${job.color}66`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,color:job.color,fontSize:"0.9rem",flexShrink:0,textShadow:`0 0 8px ${job.color}`}}>{job.company[0]}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontWeight:600,color:"#f0e8ff",fontSize:"0.86rem",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{job.role}</div>
              <div style={{color:T.muted,fontSize:"0.76rem"}}>{job.company}</div>
            </div>
            <div style={{fontSize:"0.73rem",color:job.color,fontWeight:600,flexShrink:0}}>{job.duration}</div>
            <span style={{color:T.muted,fontSize:"0.72rem",transform:exp===i?"rotate(180deg)":"none",transition:"transform 0.2s",marginLeft:"4px"}}>▾</span>
          </div>
          {exp===i&&(
            <div style={{padding:"0 13px 13px"}}>
              <div style={{fontSize:"0.73rem",color:T.muted,marginBottom:"8px",paddingBottom:"8px",borderBottom:`1px solid rgba(255,255,255,0.06)`}}>📍 {job.location} · {job.period}</div>
              {job.bullets.map((b,j)=>(
                <div key={j} style={{display:"flex",gap:"7px",marginBottom:"6px"}}>
                  <span style={{color:job.color,flexShrink:0,fontSize:"0.78rem",textShadow:`0 0 6px ${job.color}`}}>▸</span>
                  <span style={{color:"#b8aed4",fontSize:"0.8rem",lineHeight:1.55}}>{b}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function SkillsContent() {
  return (
    <div style={{padding:"14px",height:"100%",overflowY:"auto"}}>
      <div style={{display:"flex",flexWrap:"wrap",gap:"7px",marginBottom:"20px"}}>
        {SKILLS.map(s=>(
          <div key={s.name} style={{display:"flex",alignItems:"center",gap:"6px",padding:"6px 12px",borderRadius:"8px",background:`rgba(${hexToRgb(s.color)},0.1)`,border:`1px solid ${s.color}55`,fontSize:"0.79rem",color:s.color,fontWeight:500,cursor:"default",transition:"all 0.15s"}}
            onMouseOver={e=>{e.currentTarget.style.boxShadow=`0 0 12px ${s.color}55`;e.currentTarget.style.background=`rgba(${hexToRgb(s.color)},0.2)`;}}
            onMouseOut={e=>{e.currentTarget.style.boxShadow="none";e.currentTarget.style.background=`rgba(${hexToRgb(s.color)},0.1)`;}}>
            <span style={{fontSize:"0.9rem"}}>{s.icon}</span>{s.name}
          </div>
        ))}
      </div>
      <h3 style={{fontSize:"0.78rem",fontWeight:700,color:T.muted,marginBottom:"12px",textTransform:"uppercase",letterSpacing:"0.1em"}}>Top Proficiencies</h3>
      {[{name:"Microsoft Azure",pct:93,color:"#60a5fa"},{name:"PowerShell",pct:90,color:T.neon1},{name:"Cloud Security",pct:88,color:T.neon5},{name:"Networking",pct:86,color:T.neon2},{name:"Grafana",pct:83,color:T.neon4}].map(item=>(
        <div key={item.name} style={{marginBottom:"11px"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:"4px"}}>
            <span style={{color:"#d4cce8",fontSize:"0.8rem"}}>{item.name}</span>
            <span style={{color:item.color,fontSize:"0.75rem",fontWeight:600}}>{item.pct}%</span>
          </div>
          <div style={{background:"rgba(255,255,255,0.05)",borderRadius:"999px",height:"5px",overflow:"hidden"}}>
            <div style={{width:`${item.pct}%`,height:"100%",borderRadius:"999px",background:`linear-gradient(90deg,${item.color},${item.color}bb)`,boxShadow:`0 0 8px ${item.color}88`}}/>
          </div>
        </div>
      ))}
    </div>
  );
}

function GitHubContent() {
  return (
    <div style={{padding:"18px",height:"100%",overflowY:"auto",color:T.text}}>
      <div style={{display:"flex",gap:"14px",alignItems:"center",marginBottom:"16px"}}>
        <div style={{width:"56px",height:"56px",borderRadius:"50%",background:"#0d1117",border:`2px solid ${T.neon1}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.7rem",boxShadow:`0 0 20px ${T.glow1}`}}>🐙</div>
        <div>
          <h2 style={{margin:0,fontSize:"1.1rem",fontWeight:800,color:"#fff"}}>sam33rkhan1</h2>
          <p style={{margin:"3px 0 0",color:T.neon2,fontSize:"0.82rem"}}>github.com/sam33rkhan1</p>
        </div>
      </div>
      <div style={{background:"rgba(168,85,247,0.07)",border:`1px solid rgba(168,85,247,0.2)`,borderRadius:"9px",padding:"13px",marginBottom:"11px",color:"#b8aed4",fontSize:"0.82rem",lineHeight:1.65}}>
        IT Support Engineer & Cloud Engineer based in Amsterdam 🇳🇱. Passionate about Microsoft Azure, automation, and infrastructure.
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px",marginBottom:"14px"}}>
        {[{l:"📍 Location",v:"Amsterdam, NL",c:T.neon3},{l:"💼 Work",v:"Zenz Technologies",c:T.neon1},{l:"🌐 Focus",v:"Azure & Cloud",c:T.neon2},{l:"📧 Email",v:"sam33rkhan1",c:T.neon4}].map(i=>(
          <div key={i.l} style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"8px",padding:"9px 12px"}}>
            <div style={{fontSize:"0.7rem",color:T.muted}}>{i.l}</div>
            <div style={{fontSize:"0.81rem",color:i.c,marginTop:"2px",fontWeight:600}}>{i.v}</div>
          </div>
        ))}
      </div>
      <a href="https://github.com/sam33rkhan1" target="_blank" rel="noreferrer"
        style={{display:"block",textAlign:"center",padding:"10px",borderRadius:"8px",background:`linear-gradient(135deg,rgba(168,85,247,0.2),rgba(34,211,238,0.15))`,border:`1px solid ${T.neon1}55`,color:"#fff",textDecoration:"none",fontSize:"0.83rem",fontWeight:600,boxShadow:`0 0 16px ${T.glow1}`}}>
        🔗 Open on GitHub
      </a>
    </div>
  );
}

function ContactContent() {
  return (
    <div style={{padding:"18px",height:"100%",color:T.text}}>
      <h2 style={{margin:"0 0 5px",fontSize:"1.15rem",fontWeight:800,color:"#fff"}}>Let's Connect 👋</h2>
      <p style={{color:T.muted,fontSize:"0.82rem",marginBottom:"18px"}}>Based in Amsterdam 🇳🇱 — open to new opportunities.</p>
      <div style={{display:"flex",flexDirection:"column",gap:"9px"}}>
        {[
          {icon:"✉️",label:"Email",   value:"sam33rkhan1@gmail.com",        href:"mailto:sam33rkhan1@gmail.com",     color:T.neon1},
          {icon:"🐙",label:"GitHub",  value:"github.com/sam33rkhan1",        href:"https://github.com/sam33rkhan1",  color:T.neon2},
          {icon:"💼",label:"LinkedIn",value:"Sameer Khan",                   href:"#",                               color:"#60a5fa"},
          {icon:"📍",label:"Location",value:"Amsterdam, Netherlands",        href:"#",                               color:T.neon3},
        ].map(c=>(
          <a key={c.label} href={c.href} target="_blank" rel="noreferrer"
            style={{display:"flex",alignItems:"center",gap:"12px",padding:"11px 15px",borderRadius:"10px",background:`rgba(${hexToRgb(c.color)},0.07)`,border:`1px solid ${c.color}44`,textDecoration:"none",color:"inherit",transition:"all 0.15s"}}
            onMouseOver={e=>{e.currentTarget.style.background=`rgba(${hexToRgb(c.color)},0.15)`;e.currentTarget.style.boxShadow=`0 0 16px ${c.color}33`;}}
            onMouseOut={e=>{e.currentTarget.style.background=`rgba(${hexToRgb(c.color)},0.07)`;e.currentTarget.style.boxShadow="none";}}>
            <span style={{fontSize:"1.25rem"}}>{c.icon}</span>
            <div>
              <div style={{fontSize:"0.68rem",color:T.muted,textTransform:"uppercase",letterSpacing:"0.07em"}}>{c.label}</div>
              <div style={{fontSize:"0.83rem",color:c.color,marginTop:"1px",fontWeight:600}}>{c.value}</div>
            </div>
            <span style={{marginLeft:"auto",color:c.color,opacity:0.5}}>→</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function TerminalContent() {
  const [lines,setLines]=useState([{t:"info",s:"Sameer Khan OS v1.0 — Amsterdam 🇳🇱"},{t:"info",s:'Type "help" for commands.'},{t:"p",s:""}]);
  const [input,setInput]=useState("");
  const endRef=useRef(null);
  useEffect(()=>{endRef.current?.scrollIntoView({behavior:"smooth"})},[lines]);
  const run=(cmd)=>{
    const c=cmd.trim().toLowerCase(); let out=[];
    if(c==="help")            out=["whoami · skills · experience · contact · github · clear"];
    else if(c==="whoami")     out=["Sameer Khan","IT Support Engineer III / Cloud Engineer","Amsterdam, Netherlands 🇳🇱","15+ years in IT & cloud infrastructure"];
    else if(c==="skills")     out=["Azure · DevOps · PowerShell · Power Automate · Cloud Security","Defender · Bitdefender · Grafana · Syslog","VMware · LAN/WAN · DNS · Active Directory · NAS","Jira · Confluence · Git · SQL · C#/.NET"];
    else if(c==="experience") out=["May 2025–Now  IT Support Engineer @ Zenz Technologies","Apr 2022–2025 IT Support Engineer @ Dynamic Credit","Apr 2021–2022 Cloud Engineer Student @ TechGrounds","Oct 2009–2012 IT Specialist @ Telconet Services","Mar 2008–2009 Junior Network Admin @ Hazara University"];
    else if(c==="contact")    out=["Email:  sam33rkhan1@gmail.com","GitHub: github.com/sam33rkhan1","City:   Amsterdam, Netherlands"];
    else if(c==="github")     out=["🐙 github.com/sam33rkhan1"];
    else if(c==="clear")      { setLines([{t:"p",s:""}]); return; }
    else if(c!=="")           out=[`command not found: ${cmd}`];
    setLines(prev=>[...prev.slice(0,-1),{t:"cmd",s:`$ ${cmd}`},...out.map(s=>({t:"out",s})),{t:"p",s:""}]);
  };
  return (
    <div style={{height:"100%",display:"flex",flexDirection:"column",background:"#050810",fontFamily:"'Courier New',monospace"}}>
      <div style={{flex:1,overflowY:"auto",padding:"10px 14px"}}>
        {lines.map((l,i)=>(
          <div key={i} style={{fontSize:"0.81rem",lineHeight:1.65,color:l.t==="cmd"?T.neon2:l.t==="info"?T.muted:l.t==="out"?"#d4cce8":T.neon5}}>
            {l.t==="p"&&i===lines.length-1?<span style={{color:T.neon5,textShadow:`0 0 8px ${T.neon5}`}}>sameer@portfolio:~$ </span>:l.s}
          </div>
        ))}
        <div ref={endRef}/>
      </div>
      <div style={{display:"flex",alignItems:"center",borderTop:`1px solid rgba(74,222,128,0.15)`,padding:"7px 14px",background:"rgba(0,0,0,0.4)"}}>
        <span style={{color:T.neon5,fontSize:"0.81rem",fontFamily:"monospace",whiteSpace:"nowrap",textShadow:`0 0 8px ${T.neon5}`}}>sameer@portfolio:~$ </span>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){run(input);setInput("");}}}
          style={{flex:1,background:"transparent",border:"none",outline:"none",color:"#d4cce8",fontSize:"0.81rem",fontFamily:"monospace",marginLeft:"5px"}} autoFocus placeholder="type a command..."/>
      </div>
    </div>
  );
}

const CONTENT={about:AboutContent,experience:ExperienceContent,skills:SkillsContent,github:GitHubContent,contact:ContactContent,terminal:TerminalContent};

// ── CLOCK ─────────────────────────────────────────────────────────────────────
function Clock(){
  const [t,setT]=useState(new Date());
  useEffect(()=>{const i=setInterval(()=>setT(new Date()),1000);return()=>clearInterval(i)},[]);
  const p=n=>String(n).padStart(2,"0");
  return(
    <div style={{textAlign:"right",lineHeight:1.3}}>
      <div style={{fontSize:"0.8rem",color:T.neon2,fontWeight:700,fontFamily:"monospace",letterSpacing:"0.05em",textShadow:`0 0 8px ${T.neon2}`}}>{p(t.getHours())}:{p(t.getMinutes())}:{p(t.getSeconds())}</div>
      <div style={{fontSize:"0.68rem",color:T.muted}}>{t.toLocaleDateString("en-NL",{day:"2-digit",month:"short",year:"numeric"})}</div>
    </div>
  );
}

// ── WINDOW ────────────────────────────────────────────────────────────────────
function AppWindow({id,title,x,y,w,h,zIndex,minimized,maximized,onClose,onMinimize,onMaximize,onFocus,onDrag}){
  const drag=useRef({on:false,ox:0,oy:0});
  const Content=CONTENT[id];
  const iconColor=ICONS.find(i=>i.id===id)?.color||T.neon1;
  const onMD=useCallback((e)=>{
    if(maximized)return; onFocus();
    drag.current={on:true,ox:e.clientX-x,oy:e.clientY-y};
    const mv=(ev)=>{if(!drag.current.on)return;onDrag(Math.max(0,ev.clientX-drag.current.ox),Math.max(0,ev.clientY-drag.current.oy));};
    const up=()=>{drag.current.on=false;window.removeEventListener("mousemove",mv);window.removeEventListener("mouseup",up);};
    window.addEventListener("mousemove",mv); window.addEventListener("mouseup",up);
  },[x,y,maximized,onFocus,onDrag]);
  if(minimized)return null;
  const s=maximized?{position:"fixed",top:0,left:0,right:0,bottom:"46px",zIndex,display:"flex",flexDirection:"column"}:{position:"fixed",left:x,top:y,width:w,height:h,zIndex,display:"flex",flexDirection:"column"};
  return(
    <div style={{...s,background:T.win,border:`1px solid ${iconColor}55`,borderRadius:maximized?0:"12px",overflow:"hidden",boxShadow:`0 0 0 1px rgba(255,255,255,0.04),0 24px 60px rgba(0,0,0,0.8),0 0 40px ${iconColor}18`,backdropFilter:"blur(20px)"}} onMouseDown={onFocus}>
      <div onMouseDown={onMD} style={{height:"38px",background:T.titleBar,borderBottom:`1px solid ${iconColor}33`,display:"flex",alignItems:"center",padding:"0 12px",gap:"8px",userSelect:"none",cursor:maximized?"default":"move",flexShrink:0}}>
        <button onClick={e=>{e.stopPropagation();onClose();}} style={{width:"13px",height:"13px",borderRadius:"50%",background:"#ff5f57",border:"1px solid #e0443e",cursor:"pointer",flexShrink:0,boxShadow:"0 0 6px #ff5f5788"}}/>
        <button onClick={e=>{e.stopPropagation();onMinimize();}} style={{width:"13px",height:"13px",borderRadius:"50%",background:"#febc2e",border:"1px solid #d6a022",cursor:"pointer",flexShrink:0,boxShadow:"0 0 6px #febc2e88"}}/>
        <button onClick={e=>{e.stopPropagation();onMaximize();}} style={{width:"13px",height:"13px",borderRadius:"50%",background:"#28c840",border:"1px solid #1aab2c",cursor:"pointer",flexShrink:0,boxShadow:"0 0 6px #28c84088"}}/>
        <span style={{flex:1,textAlign:"center",fontSize:"0.78rem",color:iconColor,fontWeight:600,textShadow:`0 0 10px ${iconColor}88`}}>{title}</span>
      </div>
      <div style={{flex:1,overflow:"hidden"}}><Content/></div>
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────────
export default function PortfolioOS(){
  const [wins,setWins]=useState({});
  const [zc,setZc]=useState(10);
  const [start,setStart]=useState(false);
  const open=useCallback((id)=>{setZc(z=>{const nz=z+1;setWins(ws=>({...ws,[id]:ws[id]?{...ws[id],minimized:false,zIndex:nz}:{...DEFAULTS[id],zIndex:nz,minimized:false,maximized:false}}));return nz;});setStart(false);},[]);
  const close=useCallback((id)=>{setWins(ws=>{const n={...ws};delete n[id];return n;});},[]);
  const minimize=useCallback((id)=>{setWins(ws=>({...ws,[id]:{...ws[id],minimized:true}}));},[]);
  const maximize=useCallback((id)=>{setWins(ws=>({...ws,[id]:{...ws[id],maximized:!ws[id].maximized}}));},[]);
  const focus=useCallback((id)=>{setZc(z=>{const nz=z+1;setWins(ws=>({...ws,[id]:{...ws[id],zIndex:nz}}));return nz;});},[]);
  const drag=useCallback((id,nx,ny)=>{setWins(ws=>({...ws,[id]:{...ws[id],x:nx,y:ny}}));},[]);

  return(
    <div style={{width:"100vw",height:"100vh",overflow:"hidden",position:"relative",fontFamily:"'Segoe UI',system-ui,sans-serif",background:T.bg,userSelect:"none"}}>
      {/* ── Animated canvas wallpaper ── */}
      <Wallpaper/>

      {/* ── Desktop icons ── */}
      <div style={{position:"absolute",top:"18px",left:"16px",zIndex:5,display:"flex",flexDirection:"column",gap:"5px"}}>
        {ICONS.map(ic=>(
          <div key={ic.id} onDoubleClick={()=>open(ic.id)}
            style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",padding:"8px 6px",borderRadius:"9px",cursor:"pointer",width:"70px",transition:"all 0.15s"}}
            onMouseOver={e=>{e.currentTarget.style.background=`rgba(${hexToRgb(ic.color)},0.18)`;e.currentTarget.style.boxShadow=`0 0 18px ${ic.color}55`;}}
            onMouseOut={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.boxShadow="none";}}>
            <div style={{width:"42px",height:"42px",borderRadius:"10px",background:`rgba(${hexToRgb(ic.color)},0.15)`,border:`1px solid ${ic.color}66`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.35rem",boxShadow:`0 0 14px ${ic.color}44`}}>{ic.emoji}</div>
            <span style={{fontSize:"0.69rem",color:"#d4cce8",textAlign:"center",textShadow:"0 1px 4px rgba(0,0,0,0.9)",lineHeight:1.25,fontWeight:500}}>{ic.label}</span>
          </div>
        ))}
      </div>

      {/* ── Windows ── */}
      {Object.entries(wins).map(([id,win])=>(
        <AppWindow key={id} id={id} {...win} onClose={()=>close(id)} onMinimize={()=>minimize(id)} onMaximize={()=>maximize(id)} onFocus={()=>focus(id)} onDrag={(nx,ny)=>drag(id,nx,ny)}/>
      ))}

      {/* ── Start menu ── */}
      {start&&(
        <div style={{position:"fixed",bottom:"50px",left:"8px",zIndex:200,background:"rgba(7,8,20,0.97)",border:`1px solid ${T.neon1}44`,borderRadius:"12px",padding:"9px",width:"186px",backdropFilter:"blur(24px)",boxShadow:`0 -10px 40px rgba(0,0,0,0.7),0 0 30px ${T.glow1}`}}>
          <div style={{fontSize:"0.67rem",color:T.muted,textTransform:"uppercase",letterSpacing:"0.12em",padding:"3px 8px 8px"}}>Apps</div>
          {ICONS.map(ic=>(
            <div key={ic.id} onClick={()=>open(ic.id)}
              style={{display:"flex",alignItems:"center",gap:"10px",padding:"7px 10px",borderRadius:"7px",cursor:"pointer",transition:"all 0.15s"}}
              onMouseOver={e=>e.currentTarget.style.background=`rgba(${hexToRgb(ic.color)},0.15)`}
              onMouseOut={e=>e.currentTarget.style.background="transparent"}>
              <span style={{fontSize:"1.05rem"}}>{ic.emoji}</span>
              <span style={{fontSize:"0.83rem",color:"#d4cce8",fontWeight:500}}>{ic.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* ── Taskbar ── */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,height:"46px",zIndex:100,background:T.taskbar,borderTop:`1px solid rgba(168,85,247,0.25)`,backdropFilter:"blur(24px)",display:"flex",alignItems:"center",padding:"0 10px",gap:"5px",boxShadow:`0 -4px 20px rgba(168,85,247,0.1)`}}>
        <button onClick={()=>setStart(s=>!s)} style={{width:"34px",height:"34px",borderRadius:"8px",background:start?`rgba(168,85,247,0.35)`:"rgba(255,255,255,0.05)",border:`1px solid ${start?T.neon1+"88":"rgba(255,255,255,0.08)"}`,cursor:"pointer",fontSize:"1rem",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:start?`0 0 16px ${T.glow1}`:"none",transition:"all 0.15s"}}>🖥️</button>
        <div style={{width:"1px",height:"22px",background:`rgba(168,85,247,0.25)`,margin:"0 3px"}}/>
        <div style={{display:"flex",gap:"4px",flex:1,overflow:"hidden"}}>
          {Object.entries(wins).map(([id,win])=>{
            const ic=ICONS.find(i=>i.id===id);
            return(
              <button key={id} onClick={()=>win.minimized?open(id):minimize(id)}
                style={{display:"flex",alignItems:"center",gap:"6px",padding:"3px 10px",borderRadius:"7px",background:win.minimized?"rgba(255,255,255,0.03)":`rgba(${hexToRgb(ic?.color||T.neon1)},0.15)`,border:`1px solid ${win.minimized?"rgba(255,255,255,0.06)":(ic?.color||T.neon1)+"55"}`,cursor:"pointer",maxWidth:"150px",flexShrink:0,transition:"all 0.15s",boxShadow:win.minimized?"none":`0 0 10px ${ic?.color||T.neon1}22`}}>
                <span style={{fontSize:"0.82rem"}}>{ic?.emoji}</span>
                <span style={{fontSize:"0.73rem",color:win.minimized?T.muted:(ic?.color||T.neon1),whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",fontWeight:500}}>{DEFAULTS[id]?.title.split("—")[0].trim()}</span>
              </button>
            );
          })}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"10px",flexShrink:0}}>
          <span style={{fontSize:"0.66rem",color:T.dim}}>double-click to open</span>
          <Clock/>
        </div>
      </div>
    </div>
  );
}
