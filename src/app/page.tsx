"use client";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "./scroll-reveal";
import { supabase } from "@/lib/supabase";
const SELAR="https://selar.com/18g4b86315", WA="https://wa.me/2349032839866", GROUP="https://chat.whatsapp.com/IvVEzeYb6G467OfejyN5US?s=cl&p=i&mlu=4&ilr=4&iam=0", EMAIL="sefodigitalacademy@gmail.com", IG="https://www.instagram.com/sefo_digitalacademy/", FB="https://www.facebook.com/search/top?q=Sefo%20Digital%20Academy";
type Track={  image:string; imageAlt:string;  title:string;subtitle:string;  description:string; skills:string[];};
const tracks:Track[]=[
{image:"/images/virtual-assistant.jpg",
imageAlt:"Virtual assistant working remotely on a laptop",title:"Virtual Assistant (VA) Training",subtitle:"Administrative and remote-work skills",description:"Learn to provide administrative and organisational support to business owners, executives and remote teams.",skills:["Email management and professional correspondence","Calendar management and appointment scheduling","Internet research and data entry","Document creation and file organisation","Meeting coordination and meeting notes","Task management and daily planning","Client communication and follow-ups","Time management and productivity","Introduction to lead generation and prospect research"]},
{image:"/images/customer-support.jpg",
imageAlt:"Customer support professional assisting customers",title:"Customer Service and Support",subtitle:"Customer communication and problem-solving",description:"Build the confidence to communicate professionally with customers, resolve complaints and deliver a positive customer experience.",skills:["Customer service fundamentals","Handling enquiries through email, chat and phone","Professional communication and business etiquette","Complaint handling and conflict resolution","Empathy, active listening and customer retention","Customer support ticket management","Live chat and email support","Introduction to CSAT, AHT and FCR","Escalating and documenting customer issues","Practical customer support scenarios and role-play"]},
{image:"/images/digital-tools.jpg",
imageAlt:"Digital workplace tools and collaboration software",title:"Digital Workplace Tools",subtitle:"Software and tools for remote work",description:"Get introduced to tools that help organise tasks, communicate with teams, manage customer relationships and work efficiently online.",skills:["Google Workspace: Gmail, Docs, Sheets, Drive and Calendar","Trello and Asana for task and project management","Slack for team communication and collaboration","Zoom and Google Meet for virtual meetings","Zendesk for customer support tickets and help desks","LinkedIn for professional branding and networking","Canva for basic business documents and visual content","CRM tools for contacts, leads and customer information","Digital file organisation and online collaboration","Professional online communication and workplace etiquette"]}];
type Week={tag:string;title:string;intro:string;items:string[]};
const weeks:Week[]=[
{tag:"WEEK 01",title:"Build Your Foundation",intro:"Explore digital work and professional communication.",items:["Introduction to remote work and the digital workplace","Professional communication and business etiquette","Email management and professional correspondence","Time management and productivity","Customer service fundamentals"]},
{tag:"WEEK 02",title:"Learn the Tools",intro:"Discover digital productivity and collaboration tools.",items:["Google Workspace: Gmail, Docs, Sheets, Drive and Calendar","Trello and Asana for task and project management","Slack, Zoom and Google Meet","Canva for basic business documents","Digital file organisation and online collaboration"]},
{tag:"WEEK 03",title:"Practise Your Skills",intro:"Apply knowledge through guided practical activities.",items:["Practical customer support scenarios and role-play","Support tickets, live chat and email support","Complaint handling and conflict resolution","Calendar management, research and data entry tasks","Assignments based on real-world workplace scenarios"]},
{tag:"WEEK 04",title:"Review and Complete",intro:"Review learning and meet programme requirements.",items:["Review of virtual assistant, support and tool skills","Escalating and documenting customer issues","CV preparation","Starting your portfolio for remote job applications","Meeting the requirements for your certificate"]}];


const toolList: [string, string, string][] = [
  [
    "Google Workspace",
    "Gmail, Google Docs, Sheets, Drive and Calendar. Used for email, documents, spreadsheets, file storage and scheduling.",
    "/images/google.png"
    
  ],
  [
    "Trello",
    "Task and project management. Organise work on boards and track progress from start to finish.",
    "https://cdn.simpleicons.org/trello/0052CC"
  ],
  [
    "Asana",
    "Task and project management. Plan projects, assign tasks and follow deadlines.",
    "https://cdn.simpleicons.org/asana/F06A6A"
  ],
 ["Slack", "Team communication and collaboration. Message teammates and keep conversations organised.", "/images/slack.png"],
  [
    "Zoom",
    "Virtual meetings. Join, host and coordinate online meetings.",
    "https://cdn.simpleicons.org/zoom/2D8CFF"
  ],
  [
    "Google Meet",
    "Virtual meetings. Hold video calls with clients and teams.",
    "https://cdn.simpleicons.org/googlemeet/00897B"
  ],
  [
    "Zendesk",
    "Customer support tickets and help desks. Track, answer and close customer requests.",
    "https://cdn.simpleicons.org/zendesk/03363D"
  ],
  [
    "LinkedIn",
    "Professional branding and networking. Present your skills to employers and clients.",
   "/images/linkedin.png"
  ],
  [
    "Canva",
    "Basic business documents and visual content. Create simple designs, documents and graphics.",
    "/images/canva.png"
  ],
  [
    "CRM tools",
    "Manage contacts, leads and customer information. Keep track of who you have spoken to and what comes next.",
    "https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/contact-round.svg"
  ]
];

const careers:[string,string][]=[["Virtual Assistant","Support business owners and executives with email, calendars, files and daily planning."],["Customer Support Representative","Answer customer enquiries by email, chat and phone, and resolve complaints professionally."],["Live Chat and Email Support Agent","Handle customer conversations in writing, using tickets and help desk tools."],["Remote Administrative Assistant","Keep remote teams organised with meeting notes, documents and task tracking."],["Data Entry and Research Assistant","Gather information online and keep records accurate and well organised."],["Lead Generation Assistant","Research prospects and support sales teams with contact lists and follow-ups."]];
const outcomes=["Perform basic virtual assistant and administrative tasks.","Communicate professionally with customers and clients.","Use digital tools to organise work, manage tasks and collaborate remotely.","Complete practical assignments based on real-world workplace scenarios.","Prepare a CV and begin building a portfolio for remote job applications."];
type FitQ={question:string;options:string[]};
const fitQs:FitQ[]=[
{question:"Which sounds most like your ideal workday?",options:["Keeping a busy person's schedule, inbox and files in order","Helping people solve problems and leaving them happy","Learning and using new apps that make work easier"]},
{question:"What comes naturally to you?",options:["Planning, organising and following through","Listening patiently and explaining clearly","Figuring out how software works"]},
{question:"A client is stressed about a missed deadline. What do you do first?",options:["Build a clear plan and a follow-up reminder","Listen, acknowledge the stress, then work on a fix","Set up a shared board so everyone can see progress"]},
{question:"Which task would you enjoy most?",options:["Writing professional emails and arranging meetings","Replying to customer chats and solving their issues","Setting up a task board or shared calendar for a team"]},
{question:"How do you like to work?",options:["Behind the scenes, keeping everything on track","Directly with people, one conversation at a time","Building smooth online systems that others can use"]}];
type SkillQ={category:string;question:string;options:string[];answer:number;why:string};
const skillQs:SkillQ[]=[
{category:"Handling angry customers",question:"A customer writes in capital letters that their order is late. What do you do first?",options:["Reply in capital letters so they know you are serious.","Acknowledge their frustration and apologise for the delay.","Explain that the delay is not your fault.","Wait a few days for them to calm down."],answer:1,why:"Acknowledge the problem first, then move to solving it."},
{category:"Virtual assistant protocols",question:"A client asks you to keep their business information confidential. What does that mean in practice?",options:["Share it only with people who ask politely.","Post it in a team group so everyone is informed.","Use it only for the client's work and never share it without permission.","Keep a copy for your own portfolio."],answer:2,why:"Client information is only for the client's work. Sharing it breaks trust."},
{category:"Handling angry customers",question:"A customer is shouting on a phone call. What is the best response?",options:["Speak louder so they can hear you.","Interrupt to explain the company policy.","End the call straight away.","Stay calm, speak slowly and let them finish before you respond."],answer:3,why:"A calm voice lowers the temperature. Let them finish so they feel heard."},
{category:"Virtual assistant protocols",question:"Your client emails at 9 p.m. with a task due tomorrow. What is the best practice?",options:["Confirm you received it, say when it will be done and ask about anything unclear.","Say nothing and hope to finish before they notice.","Wait until the weekend to reply.","Forward it to a friend to complete."],answer:0,why:"A quick confirmation with a delivery time keeps the client informed."},
{category:"Handling angry customers",question:"A customer needs a refund that only your supervisor can approve. What do you do?",options:["Promise the refund anyway to keep them happy.","Tell them you cannot help.","Explain what you will do, escalate with full details and tell them when they will hear back.","Ask them to contact someone else."],answer:2,why:"Never promise what you cannot approve. Escalate clearly."},
{category:"Virtual assistant protocols",question:"You are scheduling a call between a client in Lagos and a contact in another country. What should you check?",options:["Only your own time zone.","The time zones, and write the time for both people in the invitation.","Nothing, because everyone will work it out.","Only the client's preference."],answer:1,why:"Show the time for both people to avoid confusion."},
{category:"Handling angry customers",question:"Which phrase works best when a customer complains?",options:["That is our policy.","Please calm down.","You should have read the instructions.","I understand why this is frustrating. Let me see how I can help."],answer:3,why:"Show understanding, then offer help."},
{category:"Virtual assistant protocols",question:"You notice a mistake in a report you already sent to your client. What do you do?",options:["Quietly replace the file and say nothing.","Hope the client does not notice.","Tell the client promptly, send the corrected version and note what changed.","Blame the software."],answer:2,why:"Own the mistake early and fix it promptly."},
{category:"Handling angry customers",question:"A customer says they will leave a bad review unless they get a refund right now. What do you do?",options:["Stay professional, explain what you can do within policy and escalate if approval is needed.","Give the refund immediately without approval.","Argue that the review would be unfair.","Ignore the message."],answer:0,why:"Stay calm and honest. Offer what you can do and escalate what you cannot."},
{category:"Virtual assistant protocols",question:"A client gives you access to their accounts. How should you handle the passwords?",options:["Save them in a shared chat so you can find them.","Share them with a friend who can help with the work.","Write them on a note near your computer.","Use only the access the task needs, keep passwords in a secure password manager and never share them."],answer:3,why:"Use only the access needed and keep credentials secure."},
{category:"Handling angry customers",question:"You have solved an angry customer's problem. What should you do next?",options:["Close the ticket and move on.","Record what happened and the solution, then follow up to check they are satisfied.","Post about the customer's behaviour in a public group.","Delete the conversation."],answer:1,why:"Good notes help the next agent, and a follow-up checks satisfaction."},
{category:"Virtual assistant protocols",question:"A client gives you several tasks with different deadlines. What is the best approach?",options:["List every task with its deadline, prioritise, and update the client on progress.","Do the easiest tasks first and leave the rest.","Start every task at once.","Wait for the client to chase you."],answer:0,why:"A clear priority list and regular updates keep work on time."}];
export default function Home(){
 const [tool,setTool]=useState<number>(0),[mode,setMode]=useState<"fit"|"skills">("fit"),[fitAt,setFitAt]=useState<number>(0),[fitScores,setFitScores]=useState<[number,number,number]>([0,0,0]),[skillAt,setSkillAt]=useState<number>(0),[score,setScore]=useState<number>(0),[answer,setAnswer]=useState<number|null>(null),[menu,setMenu]=useState<boolean>(false),[copied,setCopied]=useState<boolean>(false),[testimonialPhotos,setTestimonialPhotos]=useState<string[]>([]),[testimonialIndex,setTestimonialIndex]=useState(0);
 const testimonialTrack=useRef<HTMLDivElement>(null);
  const testimonialScrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);



const getTestimonialSlideLeft = (el: HTMLDivElement, index: number) => {
  const slide = el.children[index] as HTMLElement;
  return slide.getBoundingClientRect().left -
    el.getBoundingClientRect().left + el.scrollLeft;
};

const goToTestimonial = (i: number) => {
  const el = testimonialTrack.current;
  if (!el || !testimonialPhotos.length) return;

  const n = (i + testimonialPhotos.length) % testimonialPhotos.length;
  const slideIndex = testimonialPhotos.length > 1 ? n + 1 : n;

  el.scrollTo({
    left: getTestimonialSlideLeft(el, slideIndex),
    behavior: "smooth"
  });

  setTestimonialIndex(n);
};

const onTestimonialScroll = () => {
  const el = testimonialTrack.current;
  if (!el || !testimonialPhotos.length) return;

  if (testimonialScrollTimer.current) {
    clearTimeout(testimonialScrollTimer.current);
  }

  testimonialScrollTimer.current = setTimeout(() => {
    const total = testimonialPhotos.length;
    const slideCount = el.children.length;

    let nearestIndex = 0;
    let nearestDistance = Infinity;

    for (let i = 0; i < slideCount; i++) {
      const distance = Math.abs(
        getTestimonialSlideLeft(el, i) - el.scrollLeft
      );

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = i;
      }
    }

    if (total > 1 && nearestIndex === 0) {
      el.style.scrollBehavior = "auto";
      el.scrollLeft = getTestimonialSlideLeft(el, total);
      el.style.scrollBehavior = "";
      setTestimonialIndex(total - 1);
    } else if (total > 1 && nearestIndex === total + 1) {
      el.style.scrollBehavior = "auto";
      el.scrollLeft = getTestimonialSlideLeft(el, 1);
      el.style.scrollBehavior = "";
      setTestimonialIndex(0);
    } else {
      setTestimonialIndex(total > 1 ? nearestIndex - 1 : nearestIndex);
    }
  }, 120);
};

 useEffect(()=>{let active=true;supabase.from("testimonials").select("photo_url").eq("is_published",true).not("photo_url","is",null).order("created_at",{ascending:false}).then(({data})=>{if(active)setTestimonialPhotos((data||[]).map((x:any)=>x.photo_url).filter(Boolean));});return()=>{active=false;};},[]);
 const fitDone=fitAt>=fitQs.length,skillDone=skillAt>=skillQs.length,best=fitScores.indexOf(Math.max(...fitScores));
 const resetFit=()=>{setFitAt(0);setFitScores([0,0,0]);},resetSkill=()=>{setSkillAt(0);setScore(0);setAnswer(null);};
 const chooseFit=(i:number)=>{setFitScores(s=>s.map((v,k)=>v+(k===i?1:0)) as [number,number,number]);setFitAt(a=>a+1);};
 const chooseAnswer=(i:number)=>{if(answer!==null)return;setAnswer(i);if(i===skillQs[skillAt].answer)setScore(s=>s+1);};
 const nextSkill=()=>{setSkillAt(a=>a+1);setAnswer(null);};
 const copy=async()=>{try{await navigator.clipboard.writeText(EMAIL);setCopied(true);window.setTimeout(()=>setCopied(false),1600);}catch{}};
 const nav=[["About","#about"],["Programmes","#programmes"],["Tools","#tools"],["Careers","#careers"],["Quiz","#quiz"],["Testimonials","#testimonials"],["Contact","#contact"],["Admin Login","/admin"]];
const testimonialSlides = testimonialPhotos.length > 1
  ? [
      testimonialPhotos[testimonialPhotos.length - 1],
      ...testimonialPhotos,
      testimonialPhotos[0]
    ]
  : testimonialPhotos;
  
useEffect(() => {
  const el = testimonialTrack.current;
  if (!el || !testimonialPhotos.length) return;

  requestAnimationFrame(() => {
    if (testimonialPhotos.length > 1) {
      el.scrollLeft = getTestimonialSlideLeft(el, 1);
    }
  });

  return () => {
    if (testimonialScrollTimer.current) {
      clearTimeout(testimonialScrollTimer.current);
    }
  };
}, [testimonialPhotos.length]);

  return <>
 <header className="site-header"><div className="container nav-wrap"><a href="#home" className="brand"><img src="/sefo-logo.jpg" alt="SEFO Digital Academy logo"/><span>SEFO<small>DIGITAL ACADEMY</small></span></a><nav className={menu?"nav-links open":"nav-links"} aria-label="Main navigation">{nav.map(([t,h])=><a key={h} href={h} className={h==="/admin"?"nav-admin":""} onClick={()=>setMenu(false)}>{t}</a>)}</nav><a className="button nav-cta" href={SELAR} target="_blank" rel="noreferrer">Register Now</a><button className="menu-btn" onClick={()=>setMenu(v=>!v)} aria-label={menu?"Close menu":"Open menu"} aria-expanded={menu}><span/><span/><span/></button></div></header>
 <main><ScrollReveal/>

<section className="hero" id="home">
  <div className="container hero-grid">
    <div className="hero-content">
      <div className="eyebrow">
        Learn • Grow • Succeed
      </div>

      <h1>
        Build Your Skills.
        <span> Shape Your Digital Career.</span>
      </h1>

      <p className="hero-description">
        Ready to work remotely or build a career in the digital
        workplace? SEFO Digital Academy equips you with practical
        skills in virtual assistance, customer support and digital
        workplace tools to help you take your next career step.
      </p>

      <div className="hero-actions">
        <a
          className="button"
          href={SELAR}
          target="_blank"
          rel="noreferrer"
        >
          Enrol in the Programme →
        </a>

        <a
          className="button button-outline"
          href="#programmes"
        >
          Explore What You'll Learn
        </a>
      </div>

      <div className="hero-highlights">
        <span>✓ Four-week training</span>
        <span>✓ Live evening classes</span>
        <span>✓ Certificate of completion</span>
      </div>
    </div>

    <div className="hero-logo">
      <img
        src="/sefo-logo.jpg"
        alt="SEFO Digital Academy official logo"
      />
      <div className="hero-logo-caption">
        <strong>Learn Today. Work Tomorrow.</strong>
        <span>Practical skills for the digital workplace.</span>
      </div>
    </div>
  </div>
</section>
<section className="cohort-strip"><div className="container cohort-inner"><div><div className="eyebrow">Next Cohort</div><h2>Registration is open.</h2><p>Join the SEFO Digital Skills Programme: four weeks, live evening classes and a certificate on completion.</p></div><a className="button button-dark" href={SELAR} target="_blank" rel="noreferrer">Register Now ↗</a></div></section>
 <section className="stats-section"><div className="container stats-grid">{[["4","Weeks of training"],["3","Live sessions every week"],["3","Skill tracks in one programme"],["10","Digital tools introduced"]].map(([n,t])=><div className="stat" key={t}><strong>{n}</strong><span>{t}</span></div>)}</div></section>

<section className="section" id="about">
  <div className="container about-grid">
    <div className="about-mark">
      <div className="about-visual">
        <span className="about-visual-label">SEFO DIGITAL ACADEMY</span>
        <h3>Skills for Today's Workplace. Confidence for Tomorrow.</h3>
        <div className="about-visual-line"></div>
        <p>
          Learn practical skills. Build professional confidence.
          Prepare for digital opportunities.
        </p>
        <div className="about-visual-footer">
          <span>LEARN</span>
          <span>GROW</span>
          <span>SUCCEED</span>
        </div>
      </div>
    </div>

    <div className="about-content">
      <div className="eyebrow">Who We Are</div>

      <h2>
        Empowering learners to thrive in the digital workplace.
      </h2>

      <p className="muted">
        SEFO Digital Academy is a practical digital skills training
        platform committed to preparing individuals for opportunities
        in today's digital workplace. We help aspiring virtual
        assistants, customer support professionals and digital
        workers develop the knowledge, confidence and practical
        skills needed to get started.
      </p>

      <p className="muted">
        Through structured lessons, guided activities and practical
        exposure to workplace tools, we make digital learning
        accessible, relevant and career-focused.
      </p>

      <ul className="check-list">
        <li>Practical, career-focused training</li>
        <li>Professional communication and customer service skills</li>
        <li>Exposure to essential digital workplace tools</li>
        <li>Guided activities and practical learning</li>
        <li>Certificate upon successful completion</li>
      </ul>

      <a className="button button-dark" href="#programmes">
        Discover Our Programmes →
      </a>
    </div>
  </div>
</section>

<section className="section section-cream" id="programmes">
  <div className="container">
    <div className="section-heading">
      <div className="eyebrow">What You'll Learn</div>
      <h2>Build practical skills for the digital workplace.</h2>
      <p>
        Explore the essential skills, tools and knowledge you need
        to prepare for opportunities in today's digital workplace.
      </p>
    </div>

    <div className="programme-grid">
      {tracks.map((p, index) => (
        <article className="programme-card" key={p.title}>
          <div className="programme-image">
            <img
              src={p.image}
              alt={p.imageAlt}
              loading="lazy"
            />
            <span className="programme-number">
              0{index + 1}
            </span>
          </div>

          <div className="programme-card-content">
            <div className="card-sub">{p.subtitle}</div>

            <h3>{p.title}</h3>

            <p>{p.description}</p>

            <div className="skills-heading">
              Skills you'll explore
            </div>

            <ul className="mini-checks">
              {p.skills.map(s => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>

    <div className="programme-cta">
      <div>
        <h3>Ready to develop your digital skills?</h3>
        <p>
          Take the next step towards building your professional
          future with SEFO Digital Academy.
        </p>
      </div>

      <a
        className="button button-dark"
        href={SELAR}
        target="_blank"
        rel="noreferrer"
      >
        Enrol Now →
      </a>
    </div>
  </div>
</section>

<section className="section learning-section" id="learning">
  <div className="container">
    <div className="section-heading">
      <div className="eyebrow">Your Learning Journey</div>
      <h2>Four weeks. A stronger foundation.</h2>
      <p>
        A guided, hands-on learning experience designed to help you
        build practical skills and grow your confidence week by week.
      </p>
    </div>

    <div className="learning-layout">
      <div className="learning-intro">
        <span className="learning-kicker">THE FOUR-WEEK EXPERIENCE</span>
        <h3>Learn it. Practise it. Get ready to apply it.</h3>
        <p>
          Each week builds on what you have learned, taking you from
          the fundamentals to practical workplace activities.
        </p>
        <div className="learning-duration">
          <span className="duration-number">04</span>
          <span>Weeks of structured training</span>
        </div>
      </div>

      <div className="week-list">
        {weeks.map((w, i) => (
          <details className="week-item" key={w.tag}>
            <summary>
              <span className="week-tag">{w.tag}</span>
              <span className="week-name">{w.title}</span>
              <span className="week-toggle" aria-hidden="true">+</span>
            </summary>

            <div className="week-body">
              <p>{w.intro}</p>
              <ul className="mini-checks">
                {w.items.map(x => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </div>

    <div className="schedule-note">
      <div className="schedule-item">
        <span className="schedule-icon">◷</span>
        <span><strong>Google Classroom</strong><small>Learning platform</small></span>
      </div>
      <div className="schedule-item">
        <span className="schedule-icon">◎</span>
        <span><strong>Live evening sessions</strong><small>Learn with guidance</small></span>
      </div>
      <div className="schedule-item">
        <span className="schedule-icon">3×</span>
        <span><strong>Three times weekly</strong><small>Consistent learning</small></span>
      </div>
    </div>
  </div>
</section>


<section className="section section-cream tools-section" id="tools">
  <div className="container">

    <div className="section-heading">
      <div className="eyebrow">Tools You Will Learn</div>
      <h2>Get familiar with the tools of the digital workplace.</h2>
      <p>
        Explore the software used by remote professionals and discover
        how each tool supports everyday digital work.
      </p>
    </div>

    <div className="tools-showcase">

      {/* LEFT: TOOL SELECTION */}
      <div className="tools-sidebar">

        <div className="tools-sidebar-heading">
          <span>EXPLORE THE TOOLS</span>
          <span>{toolList.length} TOOLS</span>
        </div>

        <div className="tool-chips">
          {toolList.map(([name], i) => (
            <button
              key={name}
              className={tool === i ? "tool-chip active" : "tool-chip"}
              aria-pressed={tool === i}
              onClick={() => setTool(i)}
            >
              <span className="tool-chip-number">
                {String(i + 1).padStart(2, "0")}
              </span>

              <span>{name}</span>

              <span className="tool-chip-arrow">→</span>
            </button>
          ))}
        </div>

      </div>

      {/* RIGHT: SELECTED TOOL DETAILS */}
      <div className="tool-panel" aria-live="polite">

        <div className="tool-panel-top">
          <span className="tool-panel-label">FEATURED TOOL</span>

          <span className="tool-panel-count">
            {String(tool + 1).padStart(2, "0")} / {String(toolList.length).padStart(2, "0")}
          </span>
        </div>

        <div className="tool-panel-content" key={tool}>

          <div className="tool-logo-container">
            <img
              src={toolList[tool][2]}
              alt={`${toolList[tool][0]} logo`}
              className="tool-logo"
            />
          </div>

          <h3>{toolList[tool][0]}</h3>

          <p>{toolList[tool][1]}</p>

        </div>

        <div className="tool-panel-footer">
          <span>Practical digital skills</span>
          <span>SEFO DIGITAL ACADEMY</span>
        </div>

      </div>

    </div>

    <div className="tools-bottom-note">
     
      Learn how to use these tools through guided lessons and practical activities.
    </div>

  </div>
</section>


<section className="section careers-section" id="careers">
  <div className="container">
    <div className="section-heading">
      <div className="eyebrow">Career Opportunities</div>
      <h2>Turn your skills into career opportunities.</h2>
      <p>
        Build practical skills that can prepare you for different roles
        in today's remote and digital workplace.
      </p>
    </div>

    <div className="career-intro">
      <div>
        <span className="career-intro-label">YOUR NEXT CHAPTER</span>
        <h3>Discover where your digital skills can take you.</h3>
      </div>
      <p>
        From administrative support to customer service, develop
        skills that can open doors to different professional paths.
      </p>
    </div>

    <div className="career-grid">
      {careers.map(([t, d], i) => (
        <article className="career-card" key={t}>
          <div className="career-card-top">
            <span className="career-number">
              {String(i + 1).padStart(2, "0")}
            </span>
          
          </div>
          <h3>{t}</h3>
          <p>{d}</p>
          
        </article>
      ))}
    </div>

    <div className="career-note">
      <span className="career-note-icon">i</span>
      <p>
        SEFO prepares you with practical skills, a CV and the start
        of a portfolio. Job offers depend on each employer.
      </p>
    </div>
  </div>
</section>

<section className="section quiz-section" id="quiz">
  <div className="container">
    <div className="section-heading">
      <div className="eyebrow">SEFO Interactive Learning</div>
      <h2>Discover what you know.</h2>
      <p>
        Explore your strengths and test your knowledge of virtual
        assistance, customer support and digital workplace tools.
      </p>
    </div>

    <div className="quiz-intro">
      <div className="quiz-intro-content">
        <span className="quiz-intro-label">THE SEFO QUIZ EXPERIENCE</span>
        <h3>Learn something about yourself.</h3>
        <p>
          Take a quick quiz, explore workplace scenarios and discover
          how ready you are for the digital workplace.
        </p>
      </div>
      <div className="quiz-intro-decoration">
        <span>Q</span>
        <small>LEARN · PRACTISE · GROW</small>
      </div>
    </div>

    <div className="quiz-tabs">
      <button
        className={mode === "fit" ? "quiz-tab active" : "quiz-tab"}
        onClick={() => { setMode("fit"); resetFit(); }}
      >
        <span className="quiz-tab-number">01</span>
        <span>
          <strong>Find your fit</strong>
          <small>Discover your strengths</small>
        </span>
        <span className="quiz-tab-arrow">→</span>
      </button>

      <button
        className={mode === "skills" ? "quiz-tab active" : "quiz-tab"}
        onClick={() => { setMode("skills"); resetSkill(); }}
      >
        <span className="quiz-tab-number">02</span>
        <span>
          <strong>Test your skills</strong>
          <small>Explore workplace scenarios</small>
        </span>
        <span className="quiz-tab-arrow">→</span>
      </button>
    </div>

    <div className="quiz-box" aria-live="polite">
      {mode === "fit" ? (
        fitDone ? (
          <>
            <div className="quiz-progress">YOUR RESULT</div>
            <div className="quiz-result-icon">✦</div>
            <h3 className="quiz-result-title">
              {["Virtual Assistant", "Customer Service and Support", "Digital Workplace Tools"][best]}
            </h3>
            <p>
              {[
                "You are organised and dependable. Email management, scheduling and task planning may suit you well.",
                "You communicate with patience and care. Handling enquiries, solving problems and supporting customers may suit you well.",
                "You enjoy learning software. Task boards, team chat, meetings and online collaboration may suit you well."
              ][best]}
            </p>
            <p className="quiz-small">
              All three tracks are part of the one four-week SEFO programme (₦10,000).
            </p>
            <button className="button" onClick={resetFit}>Retake the quiz →</button>
          </>
        ) : (
          <>
            <div className="quiz-question-top">
              <div>
                <div className="quiz-progress">FIND YOUR FIT</div>
                <span className="quiz-step">Question {fitAt + 1} of {fitQs.length}</span>
              </div>
              <span className="quiz-question-count">
                {String(fitAt + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="quiz-progress-bar">
              <span style={{ width: ((fitAt + 1) / fitQs.length * 100) + "%" }} />
            </div>
            <h3 className="quiz-question">{fitQs[fitAt].question}</h3>
            <p className="quiz-instruction">Choose the option that best describes you.</p>
            <div className="quiz-options">
              {fitQs[fitAt].options.map((o, i) => (
                <button className="quiz-option" key={o} onClick={() => chooseFit(i)}>
                  <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span>
                  <span>{o}</span>
                  <span className="quiz-option-arrow">→</span>
                </button>
              ))}
            </div>
          </>
        )
      ) : skillDone ? (
        <>
          <div className="quiz-progress">QUIZ COMPLETED</div>
          <div className="quiz-score">{score}<span> / {skillQs.length}</span></div>
          <h3 className="quiz-result-title">Your results are ready.</h3>
          <p>
            {score >= 10
              ? "Excellent. You already think like a professional."
              : score >= 7
              ? "Good foundation. A little practice will sharpen these skills."
              : "A great place to start. These are exactly the skills the programme teaches."}
          </p>
          <p className="quiz-small">
            You will practise these scenarios with guided role-play and real workplace tasks in the SEFO programme.
          </p>
          <button className="button" onClick={resetSkill}>Try again →</button>
        </>
      ) : (
        <>
          <div className="quiz-question-top">
            <div>
              <div className="quiz-progress">TEST YOUR SKILLS</div>
              <span className="quiz-step">
                Question {skillAt + 1} of {skillQs.length} · {skillQs[skillAt].category}
              </span>
            </div>
            <span className="quiz-question-count">
              {String(skillAt + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="quiz-progress-bar">
            <span style={{ width: ((skillAt + 1) / skillQs.length * 100) + "%" }} />
          </div>
          <h3 className="quiz-question">{skillQs[skillAt].question}</h3>
          <p className="quiz-instruction">Select the best answer to continue.</p>
          <div className="quiz-options">
            {skillQs[skillAt].options.map((o, i) => (
              <button
                key={o}
                disabled={answer !== null}
                className={
                  "quiz-option" +
                  (answer !== null && i === skillQs[skillAt].answer
                    ? " correct"
                    : answer === i ? " wrong" : "")
                }
                onClick={() => chooseAnswer(i)}
              >
                <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span>
                <span>{o}</span>
                <span className="quiz-option-arrow">→</span>
              </button>
            ))}
          </div>
          {answer !== null && (
            <>
              <div className="quiz-feedback">
                <strong>{answer === skillQs[skillAt].answer ? "Correct!" : "Not quite."}</strong>
                {" "}{skillQs[skillAt].why}
              </div>
              <button className="button" onClick={nextSkill}>
                {skillAt === skillQs.length - 1 ? "See my score →" : "Next question →"}
              </button>
            </>
          )}
        </>
      )}
    </div>

    <div className="quiz-bottom-note">
   
      <p>Every question is an opportunity to learn. Keep exploring and building your confidence.</p>
    </div>
  </div>
</section>

<section className="section section-cream outcomes-section" id="outcomes">
  <div className="container">
    <div className="section-heading">
      <div className="eyebrow">Your Transformation</div>
      <h2>Turn what you learn into what you can do.</h2>
      <p>
        By the end of SEFO's four-week programme, you will have practical
        skills and the confidence to apply them in a digital workplace.
      </p>
    </div>

    <div className="outcomes-intro">
      <span className="outcomes-star">✦</span>
      <div>
        <strong>YOUR SKILLS. YOUR NEXT OPPORTUNITY.</strong>
        <p>Here's what you'll be equipped to do after your training.</p>
      </div>
    </div>

    <div className="outcome-list">
      {outcomes.map((x, i) => (
        <div className="outcome-card" key={x}>
          <span className="outcome-number">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="outcome-check">✓</span>
          <p>{x}</p>
        </div>
      ))}
    </div>

    <div className="outcomes-footer">
     
      <p>Practical knowledge. Workplace confidence. Skills for the future.</p>
    </div>
  </div>
</section>

<section className="section testimonials-section" id="testimonials">
  <div className="container">
    <div className="section-heading">
      <div className="eyebrow">Real Stories. Real Experiences.</div>
      <h2>Experiences Worth Sharing.</h2>
      <p>
        Discover the learning experiences and milestones of the SEFO community.
      </p>
    </div>

    <div className="testimonials-intro">
      <div>
        <span className="testimonials-label">THE SEFO COMMUNITY</span>
        <h3>Every learner has a story.</h3>
        <p>
          See moments, experiences and achievements from our learning community.
        </p>
      </div>
      <div className="testimonials-decoration">“</div>
    </div>

   

{testimonialPhotos.length ? (
  <div className="testimonial-carousel">
    <button
      className="testimonial-arrow"
      aria-label="Previous photo"
      onClick={() => goToTestimonial(testimonialIndex - 1)}
    >
      ‹
    </button>

    <div
      className="testimonial-track"
      ref={testimonialTrack}
      onScroll={onTestimonialScroll}
      tabIndex={0}
      role="region"
      aria-label="Learner testimonial photos, scroll horizontally"
    >
      {testimonialSlides.map((src, i) => {
        const total = testimonialPhotos.length;
        const photoNumber = total > 1
          ? (i - 1 + total) % total
          : i;

        return (
          <div
            className="testimonial-photo-card"
            key={src + "-slide-" + i}
          >
            <img
              className="testimonial-photo"
              src={src}
              alt={
                "SEFO Digital Academy learner testimonial " +
                (photoNumber + 1) + " of " + total
              }
              loading="eager"
              draggable={false}
            />

            <span className="testimonial-photo-number">
              {String(photoNumber + 1).padStart(2, "0")}
            </span>
          </div>
        );
      })}
    </div>

    <button
      className="testimonial-arrow"
      aria-label="Next photo"
      onClick={() => goToTestimonial(testimonialIndex + 1)}
    >
      ›
    </button>

    {testimonialPhotos.length > 1 && (
      <div className="testimonial-dots">
        {testimonialPhotos.map((_, i) => (
          <button
            key={i}
            aria-label={"Show photo " + (i + 1)}
            aria-current={i === testimonialIndex}
            className={i === testimonialIndex ? "active" : ""}
            onClick={() => goToTestimonial(i)}
          />
        ))}
      </div>
    )}
  </div>
) : (
  <div className="testimonial-empty">
   
    <h3>Our learners' stories are coming soon.</h3>
    <p>Learner photos will appear here when published.</p>
  </div>
)}



    <div className="testimonials-footer">
      
      <p>Building skills. Growing confidence. Creating possibilities.</p>
    </div>
  </div>
</section>

<section className="section pricing-section" id="pricing">
  <div className="container">
    <div className="section-heading">
      <div className="eyebrow">Your Next Step Starts Here</div>
      <h2>Invest in Skills That Move You Forward.</h2>
      <p>
        Get practical digital skills, guided learning and the confidence
        to pursue new opportunities.
      </p>
    </div>

    <div className="price-box">
      <div className="price-content">
        <div className="eyebrow">SEFO Digital Academy</div>
        <h3>Your Digital Career Starts with One Decision.</h3>
        <p>
          A four-week practical training experience designed to prepare
          you for today's digital workplace.
        </p>

        <div className="price-features">
          <div><span>✓</span> Four weeks of practical training</div>
          <div><span>✓</span> Live evening classes</div>
          <div><span>✓</span> Google Classroom learning support</div>
          <div><span>✓</span> Virtual assistance and customer support skills</div>
          <div><span>✓</span> Certificate upon successful completion</div>
        </div>

        <div className="price-actions">
          <a className="button" href={SELAR} target="_blank" rel="noreferrer">
            Secure Your Place ↗
          </a>
          <a className="button button-outline" href={GROUP} target="_blank" rel="noreferrer">
            Join WhatsApp Group
          </a>
        </div>
      </div>

      <div className="price-display">
        <span className="price-label">Programme Fee</span>
        <div className="price">₦10,000</div>
        <span className="price-duration">Complete four-week programme</span>
        <div className="price-divider"></div>
        <p>One investment in skills you can use beyond the classroom.</p>
      </div>
    </div>

    <p className="pricing-note">
      Registration and payment are completed securely on Selar.
      There is no application form on this website.
    </p>
  </div>
</section>
<section className="section" id="faq"><div className="container"><div className="section-heading"><div className="eyebrow">FAQs</div><h2>Frequently Asked Questions.</h2></div><div className="faq-list"><details><summary>How long is the programme?</summary><p>The programme runs for four weeks.</p></details><details><summary>Where will classes take place?</summary><p>Classes use Google Classroom, with live evening sessions three times per week.</p></details><details><summary>How much does it cost?</summary><p>The training fee is ₦10,000.</p></details><details><summary>Will I receive a certificate?</summary><p>A certificate is provided upon successful completion of the programme requirements.</p></details><details><summary>How do I register?</summary><p>Use the Register &amp; Pay on Selar button, or contact SEFO through WhatsApp or email.</p></details></div></div></section>
 <section className="section section-cream" id="contact"><div className="container"><div className="section-heading"><div className="eyebrow">Contact Us</div><h2>Let&apos;s Connect.</h2><p>We would love to hear from you.</p></div><div className="contact-grid"><div className="contact-card"><h3>SEFO Digital Academy</h3><p><strong>Email:</strong><br/><a href={"mailto:"+EMAIL}>{EMAIL}</a></p><p><strong>WhatsApp:</strong><br/><a href={WA} target="_blank" rel="noreferrer">0903 283 9866</a></p><p><strong>Instagram:</strong><br/><a href={IG} target="_blank" rel="noreferrer">@sefo_digitalacademy</a></p><p><strong>Facebook:</strong><br/><a href={FB} target="_blank" rel="noreferrer">Sefo Digital Academy</a></p></div><div className="contact-card contact-cta"><div className="eyebrow">Your next step</div><h3>Your Digital Journey Starts Here.</h3><p>Develop practical skills and take your next step with SEFO Digital Academy.</p><a className="button" href={SELAR} target="_blank" rel="noreferrer">Enrol Now — ₦10,000 ↗</a></div></div><div className="follow"><h3>Follow us on social media</h3><p>Get updates, tips and news from SEFO Digital Academy.</p><div className="follow-links"><a href={IG} target="_blank" rel="noreferrer">Instagram · @sefo_digitalacademy ↗</a><a href={FB} target="_blank" rel="noreferrer">Facebook · Sefo Digital Academy ↗</a></div></div></div></section>
 </main>
 <footer><div className="container"><div className="footer-content"><a href="#home" className="footer-brand"><img src="/sefo-logo.jpg" alt="SEFO logo"/><span><strong>SEFO DIGITAL ACADEMY</strong><small>LEARN • GROW • SUCCEED</small></span></a><div className="footer-links">{nav.map(([t,h])=><a href={h} key={h}>{t}</a>)}<a href={IG} target="_blank" rel="noreferrer">Instagram</a><a href={FB} target="_blank" rel="noreferrer">Facebook</a></div></div><div className="copyright">© {new Date().getFullYear()} SEFO Digital Academy. All rights reserved.</div></div></footer>
 <a className="float-chat" href={WA+"?text=Hello%20SEFO%20Digital%20Academy%2C%20I%20would%20like%20to%20know%20more%20about%20the%20programme."} target="_blank" rel="noreferrer" aria-label="Chat with SEFO on WhatsApp"><span className="chat-icon">◔</span><span>Chat with us</span></a>
 </>;
}
