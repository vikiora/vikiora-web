import type { Article } from "@/types/content";

/**
 * Editorial content for /insights.
 *
 * - Only articles with `status: "published"` appear publicly (listings,
 *   detail pages, sitemap). Use `status: "draft"` for work in progress.
 * - Content is structured blocks rather than raw HTML, so it is rendered
 *   safely by React without `dangerouslySetInnerHTML`.
 * - All writing below is original Vikiora editorial content.
 */
export const articles: Article[] = [
  {
    slug: "how-artificial-intelligence-is-changing-the-way-we-work",
    title: "How Artificial Intelligence Is Changing the Way We Work",
    description:
      "A practical look at how AI is reshaping everyday work — from drafting and research to decision support — and what it means for people and teams.",
    excerpt:
      "AI is no longer a distant idea. It is quietly entering the documents, inboxes, and tools we use every day. Here is what is actually changing — and what is not.",
    category: "Artificial Intelligence",
    tags: ["AI", "Future of work", "Productivity"],
    status: "published",
    publishedAt: "2026-11-25",
    author: "Vikiora Editorial",
    body: [
      {
        type: "paragraph",
        text: "For years, artificial intelligence was something most people read about rather than used. It powered recommendations and search results in the background, but it rarely felt like a tool you could pick up and work with. That has changed. Language models, image tools, and AI features inside familiar software have turned AI into something people interact with directly — often several times a day.",
      },
      {
        type: "paragraph",
        text: "The result is not a sudden replacement of work, but a gradual reshaping of it. Tasks are being split differently between people and software. Some steps are getting faster, some are disappearing, and new ones are appearing. Understanding that shift is more useful than either excitement or fear.",
      },
      { type: "heading", id: "from-tools-to-collaborators", text: "From tools to collaborators" },
      {
        type: "paragraph",
        text: "Traditional software does exactly what it is told. You click a button and a predictable thing happens. Modern AI systems behave differently: you describe what you want in natural language, and the system produces a draft, a summary, a suggestion, or an answer. The output is not always right, but it is often a useful starting point.",
      },
      {
        type: "paragraph",
        text: "This changes the rhythm of work. Instead of starting from a blank page, people increasingly start from a first draft and spend their effort on judgement — deciding what is accurate, what fits the context, and what needs to be improved. The skill shifts from producing every word to directing, reviewing, and refining.",
      },
      { type: "heading", id: "where-ai-helps-today", text: "Where AI is helping today" },
      {
        type: "paragraph",
        text: "The most practical uses of AI at work tend to be unglamorous. They remove friction from tasks that are necessary but time-consuming:",
      },
      {
        type: "list",
        items: [
          "Writing and editing — drafting emails, outlines, documentation, and first versions of content.",
          "Research and summarisation — condensing long documents, meeting notes, or reports into key points.",
          "Information retrieval — finding answers inside large collections of internal knowledge.",
          "Data preparation — cleaning, categorising, and structuring messy information.",
          "Software development — suggesting code, explaining unfamiliar code, and helping write tests.",
          "Customer communication — helping teams respond faster and more consistently to common questions.",
        ],
      },
      {
        type: "paragraph",
        text: "None of these replace the need for expertise. A summary still needs someone who knows what matters. Generated code still needs someone who understands the system. What AI changes is how much time it takes to get to the point where that expertise can be applied.",
      },
      { type: "heading", id: "what-is-not-changing", text: "What is not changing" },
      {
        type: "paragraph",
        text: "It is easy to overestimate what AI can do on its own. Current systems can sound confident while being wrong. They do not understand an organisation's goals, relationships, or unwritten context unless that context is provided. They cannot take responsibility for decisions.",
      },
      {
        type: "quote",
        text: "AI is very good at producing plausible output. People are still needed to decide whether that output is true, useful, and appropriate.",
      },
      {
        type: "paragraph",
        text: "This is why the most effective use of AI tends to keep a human in the loop. Trust, accountability, creativity, and an understanding of people remain firmly human strengths — and they become more valuable when routine production gets cheaper.",
      },
      { type: "heading", id: "new-skills", text: "The skills that matter more now" },
      {
        type: "paragraph",
        text: "As AI becomes part of everyday tools, a few skills are becoming noticeably more important:",
      },
      {
        type: "list",
        items: [
          "Clear communication — describing a task precisely is now a direct input to the quality of the result.",
          "Critical evaluation — checking facts, spotting errors, and recognising when an answer does not make sense.",
          "Domain knowledge — knowing your field well enough to tell good output from merely fluent output.",
          "Process thinking — seeing which parts of a workflow can be automated and which require judgement.",
          "Ethical awareness — understanding privacy, bias, and the responsible use of data.",
        ],
      },
      { type: "heading", id: "adopting-ai-thoughtfully", text: "Adopting AI thoughtfully" },
      {
        type: "paragraph",
        text: "For individuals and organisations exploring AI, the most reliable approach is to start small and specific. Rather than asking how AI can transform everything, ask which repetitive task costs the most time and whether AI can make it easier without introducing unacceptable risk.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Pick one well-understood task with a clear definition of a good result.",
          "Try AI assistance on that task and compare the outcome with the usual process.",
          "Decide where human review is required, and make that review explicit.",
          "Be deliberate about what data is shared with AI services.",
          "Measure whether the change actually saves time or improves quality before expanding it.",
        ],
      },
      {
        type: "callout",
        title: "A useful rule of thumb",
        text: "If you cannot easily check whether an AI-generated result is correct, that task probably needs more human involvement — not less.",
      },
      { type: "heading", id: "looking-ahead", text: "Looking ahead" },
      {
        type: "paragraph",
        text: "AI will keep improving, and it will keep appearing in more of the tools we already use. The organisations and people who benefit most are unlikely to be those who adopt the most AI, but those who adopt it with the most care — pairing new capabilities with clear thinking about quality, responsibility, and purpose.",
      },
      {
        type: "paragraph",
        text: "At Vikiora, that is the lens we use when exploring artificial intelligence: not technology for its own sake, but technology that makes work simpler, smarter, and more meaningful.",
      },
    ],
  },
  {
    slug: "understanding-ai-agents-and-intelligent-automation",
    title: "Understanding AI Agents and Intelligent Automation",
    description:
      "What AI agents are, how they differ from traditional automation, where they are useful, and the safeguards they need — explained in plain language.",
    excerpt:
      "“AI agents” are one of the most discussed ideas in technology. Behind the buzzword is a genuinely useful concept — and some important limitations worth understanding.",
    category: "Automation",
    tags: ["AI agents", "Automation", "Workflows"],
    status: "published",
    publishedAt: "2026-11-25",
    author: "Vikiora Editorial",
    body: [
      {
        type: "paragraph",
        text: "Automation is not new. For decades, businesses have used scripts, rules, and workflow software to move data between systems and handle repetitive steps. What is new is the arrival of AI systems that can interpret instructions, make limited decisions, and use tools — a combination often described as an AI agent.",
      },
      {
        type: "paragraph",
        text: "The term is used loosely, which creates confusion. This article explains what an AI agent actually is, how it differs from conventional automation, and how to think about using one responsibly.",
      },
      { type: "heading", id: "traditional-automation", text: "Traditional automation: precise but rigid" },
      {
        type: "paragraph",
        text: "Conventional automation follows explicit rules: when this happens, do that. A new form submission creates a record in a database; an invoice marked as paid triggers a confirmation email. These systems are dependable because they are predictable. They do exactly what they were configured to do.",
      },
      {
        type: "paragraph",
        text: "Their weakness is flexibility. Rule-based automation struggles with anything ambiguous — an email written in an unexpected way, a document in an unfamiliar format, or a request that needs interpretation. Every exception has to be anticipated and handled by a person or a new rule.",
      },
      { type: "heading", id: "what-is-an-ai-agent", text: "What is an AI agent?" },
      {
        type: "paragraph",
        text: "An AI agent is a system that uses an AI model to work toward a goal by deciding which steps to take. Rather than following a fixed script, it can interpret a request, plan an approach, call tools, observe the results, and adjust. Most agents combine a few core parts:",
      },
      {
        type: "list",
        items: [
          "A model — usually a large language model that interprets instructions and decides what to do next.",
          "Tools — functions the agent is allowed to call, such as searching documents, querying a database, or sending a message.",
          "Context or memory — information about the task, previous steps, and relevant data.",
          "Guardrails — limits on what the agent can do, and points where a person must approve an action.",
        ],
      },
      {
        type: "paragraph",
        text: "A simple example: asked to “prepare a summary of this week’s support requests,” an agent might retrieve the relevant tickets, group them by theme, draft a summary, and present it for review. No single rule describes that whole process — the agent works it out within the boundaries it has been given.",
      },
      { type: "heading", id: "intelligent-automation", text: "Intelligent automation: combining both" },
      {
        type: "paragraph",
        text: "In practice, the most robust systems blend both approaches. Rule-based automation handles the predictable parts — moving data, enforcing formats, triggering notifications. AI handles the parts that need interpretation — reading free-text, classifying requests, drafting responses. People handle judgement, approvals, and exceptions.",
      },
      {
        type: "quote",
        text: "The goal of intelligent automation is not to remove people from a process, but to move them to the points where their judgement matters most.",
      },
      { type: "heading", id: "where-agents-help", text: "Where agents are genuinely useful" },
      {
        type: "list",
        items: [
          "Triage — reading incoming requests and routing them to the right place with a suggested priority.",
          "Research assistance — gathering information from several sources and organising it for a person to review.",
          "Document processing — extracting structured data from invoices, forms, or contracts.",
          "Internal knowledge — answering questions using a company’s own documentation.",
          "Multi-step preparation — assembling reports, drafts, or checklists that a person then finalises.",
        ],
      },
      { type: "heading", id: "limitations", text: "Limitations and risks" },
      {
        type: "paragraph",
        text: "Agents inherit the weaknesses of the models behind them. They can misunderstand instructions, produce incorrect information, or take an unhelpful path toward a goal. Because they can act — not just answer — mistakes can have real consequences. A poorly constrained agent with access to email, payments, or customer data is a genuine risk.",
      },
      {
        type: "list",
        items: [
          "Reliability — the same request may not produce the same result every time.",
          "Transparency — it can be hard to see why an agent chose a particular action.",
          "Security — agents can be manipulated by malicious content in the data they read.",
          "Cost and speed — multi-step reasoning can be slower and more expensive than simple automation.",
        ],
      },
      { type: "heading", id: "designing-responsibly", text: "Designing agents responsibly" },
      {
        type: "paragraph",
        text: "Thoughtful design reduces most of these risks. A few principles go a long way:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Give agents the minimum permissions they need — read-only wherever possible.",
          "Require human approval before irreversible or external actions.",
          "Log every step so behaviour can be reviewed and improved.",
          "Start with narrow, well-defined tasks before expanding scope.",
          "Use conventional automation for anything that must be exactly predictable.",
        ],
      },
      {
        type: "callout",
        title: "Start with the workflow, not the technology",
        text: "Map the process first. Mark which steps are predictable, which need interpretation, and which need judgement. The right mix of automation, AI, and people usually becomes obvious.",
      },
      { type: "heading", id: "conclusion", text: "The road ahead" },
      {
        type: "paragraph",
        text: "AI agents are an important step in how software works with people. They are not autonomous digital employees, and treating them that way leads to disappointment. Treated as capable, bounded assistants inside well-designed workflows, they can remove a great deal of repetitive effort.",
      },
      {
        type: "paragraph",
        text: "Exploring that balance — where intelligent systems help and where people lead — is a central part of how Vikiora approaches automation.",
      },
    ],
  },
  {
    slug: "building-better-digital-experiences-in-a-technology-driven-world",
    title: "Building Better Digital Experiences in a Technology-Driven World",
    description:
      "Why speed, clarity, accessibility, and trust matter more than features — and the principles behind digital experiences people genuinely want to use.",
    excerpt:
      "With so much technology available, the hard part is no longer building something. It is building something people find clear, fast, trustworthy, and genuinely useful.",
    category: "Digital Experience",
    tags: ["UX", "Web development", "Accessibility"],
    status: "published",
    publishedAt: "2026-11-25",
    author: "Vikiora Editorial",
    body: [
      {
        type: "paragraph",
        text: "It has never been easier to build software. Frameworks, cloud platforms, component libraries, and AI coding assistants mean a working website or application can be assembled faster than ever. Yet many digital experiences still feel slow, confusing, or frustrating. The constraint has moved: the challenge is no longer whether something can be built, but whether it is worth using.",
      },
      {
        type: "paragraph",
        text: "A good digital experience is not defined by how much technology it contains. It is defined by how easily people can achieve what they came to do — and how they feel while doing it.",
      },
      { type: "heading", id: "start-with-purpose", text: "Start with purpose, not features" },
      {
        type: "paragraph",
        text: "Every product, page, and interface should have a clear answer to a simple question: what is this for? Experiences become cluttered when features are added because they are possible rather than because they are needed. Each additional option asks the user to think a little more.",
      },
      {
        type: "paragraph",
        text: "Clarity of purpose helps teams say no. It keeps navigation simple, keeps pages focused, and makes it obvious what the next step should be.",
      },
      { type: "heading", id: "speed-is-a-feature", text: "Speed is a feature" },
      {
        type: "paragraph",
        text: "Performance is one of the most underrated parts of user experience. A page that takes several seconds to become usable loses attention before it has a chance to communicate anything. Speed also matters for search visibility, accessibility on slower devices, and the cost of mobile data.",
      },
      {
        type: "list",
        items: [
          "Send less code — every kilobyte of JavaScript has to be downloaded, parsed, and executed.",
          "Optimise images and fonts, and load non-essential resources only when needed.",
          "Render content on the server where possible so it appears quickly.",
          "Avoid layout shifts that move content while people are trying to read or tap.",
        ],
      },
      { type: "heading", id: "accessibility", text: "Accessibility is good design" },
      {
        type: "paragraph",
        text: "Accessible design ensures people can use an experience regardless of ability, device, or circumstance. It covers sufficient colour contrast, readable typography, keyboard navigation, clear focus states, meaningful labels for screen readers, and respect for preferences such as reduced motion.",
      },
      {
        type: "quote",
        text: "Designing for accessibility rarely helps only one group. Clear structure, readable text, and predictable interactions make an experience better for everyone.",
      },
      {
        type: "paragraph",
        text: "Accessibility is far easier to build in from the start than to add later. Using semantic HTML, logical heading structure, and properly labelled forms provides a strong foundation with very little extra effort.",
      },
      { type: "heading", id: "trust", text: "Trust is earned through honesty" },
      {
        type: "paragraph",
        text: "People are increasingly sensitive to manipulation online — hidden costs, confusing consent banners, inflated claims, and interfaces designed to trick rather than help. Trustworthy experiences are honest about what they offer, clear about how data is used, and transparent when something is not yet available.",
      },
      {
        type: "list",
        items: [
          "Say what something does, plainly, without exaggeration.",
          "Ask only for the information you genuinely need.",
          "Give clear, accurate feedback — especially when something goes wrong.",
          "Make it easy to contact a real person.",
        ],
      },
      { type: "heading", id: "role-of-ai", text: "The role of AI in digital experiences" },
      {
        type: "paragraph",
        text: "AI opens new possibilities: interfaces that understand natural language, search that grasps intent, and content that adapts to context. Used well, it can make complex systems feel simple. Used carelessly, it adds unpredictability and confusion.",
      },
      {
        type: "paragraph",
        text: "The same principles apply. AI features should serve a clear purpose, communicate their limitations, and leave people in control. An AI assistant that admits uncertainty is more useful than one that confidently invents an answer.",
      },
      { type: "heading", id: "principles", text: "A short checklist for better experiences" },
      {
        type: "list",
        ordered: true,
        items: [
          "Can a first-time visitor understand what this is within a few seconds?",
          "Is the most important action obvious on every page?",
          "Does it load quickly on an average mobile connection?",
          "Can it be used entirely with a keyboard?",
          "Is every claim accurate and every status honest?",
          "Does it still work well on a small screen?",
        ],
      },
      {
        type: "callout",
        title: "Design is never finished",
        text: "The best digital experiences are improved continuously — by watching how people actually use them, listening to feedback, and refining over time.",
      },
      { type: "heading", id: "closing", text: "Building with intention" },
      {
        type: "paragraph",
        text: "Technology will keep advancing, and the tools for building digital products will keep getting more powerful. What will continue to separate memorable experiences from forgettable ones is intention — a commitment to clarity, speed, inclusivity, and honesty.",
      },
      {
        type: "paragraph",
        text: "That is the standard Vikiora aims for in every digital experience we explore and build.",
      },
    ],
  },
];
