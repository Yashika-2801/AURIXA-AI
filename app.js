const modules = [
  {
    id: "what-if",
    short: "WHAT IF?",
    name: "WHAT IF?",
    discipline: "Future Simulator",
    description: "Explore a decision from several angles. Set a horizon, name the variables, and frame the future you want to think through.",
    cardDescription: "Explore future scenarios and possible outcomes.",
    navDescription: "Future Simulator",
    icon: "orbit",
    code: "01 / FUTURE",
    formTitle: "Frame your scenario",
    formHint: "Start with a decision, change, or possibility.",
    privacyNote: "Submitting sends this scenario to Gemini through a server-side Netlify Function. This app does not save prompts or results; avoid sensitive personal information.",
    fields: `
      <div class="field">
        <label for="scenario">Scenario to explore <span class="optional">REQUIRED</span></label>
        <textarea id="scenario" name="scenario" required maxlength="1600" placeholder="What might change? Describe the decision or possibility you’re weighing…"></textarea>
        <p class="field-hint">Include the context and the question you want to consider.</p>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="horizon">Time horizon</label>
          <select id="horizon" name="horizon"><option>Near term · 1–2 years</option><option>Mid term · 3–5 years</option><option>Long term · 5+ years</option><option>Open-ended</option></select>
        </div>
        <div class="field">
          <label for="focus">Area of focus</label>
          <select id="focus" name="focus"><option>Personal</option><option>Business</option><option>Technology</option><option>Society</option><option>Other</option></select>
        </div>
      </div>
      <div class="field">
        <label for="variables">Factors to keep in view <span class="optional">OPTIONAL</span></label>
        <input id="variables" name="variables" type="text" maxlength="180" placeholder="e.g. time, cost, people affected" />
      </div>`,
    layout: "impact"
  },
  {
    id: "pixel",
    short: "PIXEL",
    name: "PIXEL",
    discipline: "Image Intelligence",
    description: "Ask a focused question about a selected image. Previewing stays local until you submit the image for Gemini analysis.",
    cardDescription: "Bring visual questions into one focused workspace.",
    navDescription: "Image Intelligence",
    icon: "aperture",
    code: "02 / VISUAL",
    formTitle: "Add your visual input",
    formHint: "Choose an image and describe the question behind it.",
    privacyNote: "Submitting sends the selected image and question to Gemini through a server-side Netlify Function. The app does not save them; avoid sensitive or identifying images.",
    fields: `
      <div class="field">
        <span class="field-label" id="image-label">Choose an image <span class="optional">REQUIRED FOR ANALYSIS</span></span>
        <input class="visually-hidden" type="file" id="image-file" name="image-file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" aria-labelledby="image-label" aria-describedby="image-hint" required />
        <label class="image-dropzone" for="image-file">
          <span class="upload-symbol" aria-hidden="true">${"<svg viewBox='0 0 24 24' fill='none'><path d='M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14.5v4A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-4' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/></svg>"}</span>
          <strong>Choose an image</strong>
          <span>Browse your device · image files only</span>
          <span class="upload-cta">Select file</span>
        </label>
        <p class="field-hint" id="image-hint">The preview stays in this browser; submitting sends the image to Gemini. PNG, JPEG, WebP, GIF or AVIF up to 4 MB.</p>
        <p class="selected-file-label" id="selected-file-label" aria-live="polite"></p>
        <p class="field-error" id="pixel-file-error" role="alert" hidden></p>
        <button class="quiet-button remove-image-button" type="button" id="remove-image" hidden>Remove selected image</button>
      </div>
      <div class="field">
        <label for="visual-question">What would you like to know? <span class="optional">REQUIRED</span></label>
        <textarea id="visual-question" name="visual-question" required maxlength="1200" placeholder="Describe the detail, object, or visual question on your mind…"></textarea>
      </div>`,
    layout: "pixel"
  },
  {
    id: "mindmate",
    short: "MINDMATE",
    name: "MINDMATE",
    discipline: "Learning Intelligence",
    description: "Bring a topic and source material into a learning workspace designed around three study formats.",
    cardDescription: "Shape a learning session around your goals.",
    navDescription: "Learning Intelligence",
    icon: "book",
    code: "03 / LEARNING",
    formTitle: "Set up a study session",
    formHint: "Add a subject and the material you want to learn from.",
    privacyNote: "Submitting sends your study material and choices to Gemini through a server-side Netlify Function. The app does not save prompts or results; share only material you may submit.",
    fields: `
      <div class="field-row">
        <div class="field">
          <label for="subject">Subject <span class="optional">REQUIRED</span></label>
          <input id="subject" name="subject" type="text" required maxlength="120" placeholder="e.g. Climate systems" />
        </div>
        <div class="field">
          <label for="level">Your experience</label>
          <select id="level" name="level"><option>New to this</option><option>Some familiarity</option><option>Comfortable with the basics</option><option>Advanced</option></select>
        </div>
      </div>
      <div class="field">
        <label for="learning-goal">Study material or learning question <span class="optional">REQUIRED</span></label>
        <textarea id="learning-goal" name="learning-goal" required maxlength="5000" placeholder="Paste your notes, a short passage, or the concept you want to understand…"></textarea>
        <p class="field-hint">Use material you have permission to share. Submitting sends it to Gemini for this response; it is not saved by this app.</p>
      </div>`,
    layout: "study"
  },
  {
    id: "greenmind",
    short: "GREENMIND",
    name: "GREENMIND",
    discipline: "Environmental Intelligence",
    description: "Reflect on everyday routines, choose a sustainability focus, and prepare for practical habit-based guidance.",
    cardDescription: "Frame environmental questions with context.",
    navDescription: "Environmental Intelligence",
    icon: "leaf",
    code: "04 / ENVIRONMENT",
    formTitle: "Your everyday context",
    formHint: "A useful starting point for a habit-focused assessment.",
    privacyNote: "Submitting sends your environmental question and selected context to Gemini through a server-side Netlify Function. The app does not save prompts or results.",
    fields: `
      <div class="field-row">
        <div class="field">
          <label for="location">Location or region <span class="optional">OPTIONAL</span></label>
          <input id="location" name="location" type="text" maxlength="120" placeholder="e.g. Vancouver, Canada" />
        </div>
        <div class="field">
          <label for="environment-focus">Area of interest</label>
          <select id="environment-focus" name="environment-focus"><option>Energy</option><option>Climate</option><option>Food & agriculture</option><option>Waste & materials</option><option>Biodiversity</option><option>Other</option></select>
        </div>
      </div>
      <fieldset class="habit-fieldset">
        <legend>Routines you’d like to reflect on <span class="optional">OPTIONAL</span></legend>
        <div class="habit-checklist">
          <label><input type="checkbox" name="habit-area" value="home-energy" /><span>Home energy</span></label>
          <label><input type="checkbox" name="habit-area" value="food" /><span>Food choices</span></label>
          <label><input type="checkbox" name="habit-area" value="travel" /><span>Getting around</span></label>
          <label><input type="checkbox" name="habit-area" value="waste" /><span>Waste & reuse</span></label>
        </div>
      </fieldset>
      <div class="field">
        <label for="environment-question">A habit or challenge on your mind <span class="optional">REQUIRED</span></label>
        <textarea id="environment-question" name="environment-question" required maxlength="1200" placeholder="What everyday routine would you like to understand or change?…"></textarea>
      </div>`,
    layout: "green"
  },
  {
    id: "emotion-lens",
    short: "EMOTION LENS",
    name: "EMOTION LENS",
    discipline: "Language Intelligence",
    description: "Your feelings deserve to be heard. A gentle, private place to pause and put words to what is on your mind.",
    cardDescription: "A welcoming place to reflect on feelings and language.",
    navDescription: "Language Intelligence",
    icon: "quote",
    code: "05 / LANGUAGE",
    formTitle: "How are you feeling today?",
    formHint: "Choose a feeling, write a little, or do both. Share only what feels comfortable.",
    privacyNote: "Submitting sends only the feeling, writing, and context you choose to Gemini through a server-side Netlify Function. The app does not save prompts or results; avoid names and sensitive details.",
    fields: `
      <div class="emotion-welcome"><p>Sometimes, it's difficult to put feelings into words. Let's understand what's behind them, together.</p></div>
      <fieldset class="feeling-fieldset"><legend>Choose what feels closest <span class="optional">OPTIONAL</span></legend><div class="feeling-options">
        <label class="feeling-option"><input type="radio" name="emotion-feeling" value="Happy" /><span>☀</span>Happy</label>
        <label class="feeling-option"><input type="radio" name="emotion-feeling" value="Low" /><span>◒</span>Low</label>
        <label class="feeling-option"><input type="radio" name="emotion-feeling" value="Anxious" /><span>〰</span>Anxious</label>
        <label class="feeling-option"><input type="radio" name="emotion-feeling" value="Calm" /><span>◌</span>Calm</label>
        <label class="feeling-option"><input type="radio" name="emotion-feeling" value="Frustrated" /><span>↯</span>Frustrated</label>
        <label class="feeling-option"><input type="radio" name="emotion-feeling" value="Confused" /><span>?</span>Confused</label>
      </div></fieldset>
      <div class="field">
        <label for="feeling-description">Or describe how you're feeling <span class="optional">OPTIONAL</span></label>
        <textarea id="feeling-description" name="feeling-description" maxlength="1500" placeholder="What has been on your mind? You can use a few words or take your time…"></textarea>
      </div>
      <div class="field">
        <label for="language-task">A message or piece of writing <span class="optional">OPTIONAL</span></label>
        <textarea id="language-task" name="language-task" maxlength="3000" placeholder="Share a message or passage you'd like to reflect on…"></textarea>
        <p class="field-hint">Avoid names or identifying details. Submitting sends this text to Gemini; it is not saved by this app.</p>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="language-context">Audience or context <span class="optional">OPTIONAL</span></label>
          <input id="language-context" name="language-context" type="text" maxlength="140" placeholder="e.g. A note to a project team" />
        </div>
        <div class="field">
          <label for="communication-goal">Communication goal</label>
          <select id="communication-goal" name="communication-goal"><option>Understand the tone</option><option>Improve clarity</option><option>Check how it may come across</option><option>Other</option></select>
        </div>
      </div>`,
    layout: "emotion"
  },
  {
    id: "future-cv",
    short: "FUTURE CV",
    name: "FUTURE CV",
    discipline: "Career Intelligence",
    description: "Map interests and strengths to career areas you could explore, without narrowing your options too soon.",
    cardDescription: "Bring career goals and professional questions together.",
    navDescription: "Career Intelligence",
    icon: "briefcase",
    code: "06 / CAREER",
    formTitle: "Start with what makes you, you",
    formHint: "Capture interests and strengths before looking at pathways.",
    privacyNote: "Submitting sends your interests, strengths, and selected career focus to Gemini through a server-side Netlify Function. The app does not save prompts or results.",
    fields: `
      <div class="field">
        <label for="target-role">Interests and topics you enjoy <span class="optional">REQUIRED</span></label>
        <textarea id="target-role" name="target-role" required maxlength="1200" placeholder="What subjects, activities, or problems do you find interesting?…"></textarea>
      </div>
      <div class="field">
        <label for="experience">Strengths, skills, or things you do well <span class="optional">REQUIRED</span></label>
        <textarea id="experience" name="experience" required maxlength="1200" placeholder="Include school subjects, practical skills, or strengths others notice…"></textarea>
      </div>
      <div class="field">
        <label for="career-focus">Career area you’re curious about <span class="optional">OPTIONAL</span></label>
        <select id="career-focus" name="career-focus"><option>Still exploring</option><option>Science & environment</option><option>Design & media</option><option>Technology & engineering</option><option>Health & community</option><option>Business & entrepreneurship</option><option>Other</option></select>
      </div>`,
    layout: "career"
  }
];

const icons = {
  home: '<svg viewBox="0 0 20 20" fill="none"><path d="m3 9 7-6 7 6v7a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1V9Z" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  history: '<svg viewBox="0 0 20 20" fill="none"><path d="M3.4 9.1a6.7 6.7 0 1 1 .4 3.5M3.4 5.2v4h4m2.6-5v5l3.2 1.8" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  orbit: '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="2.1" stroke="currentColor" stroke-width="1.3"/><ellipse cx="10" cy="10" rx="8" ry="3.7" transform="rotate(-32 10 10)" stroke="currentColor" stroke-width="1.15"/><circle cx="15.8" cy="4.1" r="1.2" fill="currentColor"/></svg>',
  aperture: '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.2"/><path d="m7.2 3.1 3.3 5.1m5.9.1-6.1-.2m2.2 8 1.8-5.8m-8.4 3.2 5.2-3.2M4.5 6.6 8.1 11" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
  book: '<svg viewBox="0 0 20 20" fill="none"><path d="M3.2 4.8A2.3 2.3 0 0 1 5.5 2.5H10v14H5.5a2.3 2.3 0 0 0-2.3 2V4.8Zm13.6 0a2.3 2.3 0 0 0-2.3-2.3H10v14h4.5a2.3 2.3 0 0 1 2.3 2V4.8Z" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round"/></svg>',
  leaf: '<svg viewBox="0 0 20 20" fill="none"><path d="M16.8 3.2C9.1 3 4 5.7 4 10.4a4.2 4.2 0 0 0 4.3 4.3c4.8 0 7.8-5.2 8.5-11.5Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/><path d="M3.1 17c2.3-4 5.4-6.4 9.3-8.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>',
  quote: '<svg viewBox="0 0 20 20" fill="none"><path d="M8.7 9H4.3A1.3 1.3 0 0 1 3 7.7V4.3A1.3 1.3 0 0 1 4.3 3h3.4A1.3 1.3 0 0 1 9 4.3v4.2c0 4.1-1.7 6.8-5 8.5m12.7-8H12.3A1.3 1.3 0 0 1 11 7.7V4.3A1.3 1.3 0 0 1 12.3 3h3.4A1.3 1.3 0 0 1 17 4.3v4.2c0 4.1-1.7 6.8-5 8.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  briefcase: '<svg viewBox="0 0 20 20" fill="none"><rect x="2.4" y="6" width="15.2" height="10.8" rx="1.7" stroke="currentColor" stroke-width="1.25"/><path d="M7 6V4.4A1.4 1.4 0 0 1 8.4 3h3.2A1.4 1.4 0 0 1 13 4.4V6m-10.6 4.1c4.6 2 10.6 2 15.2 0m-8.1-.9v2" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>',
  arrow: '<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h9m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back: '<svg viewBox="0 0 16 16" fill="none"><path d="M12.5 8h-9m4-4-4 4 4 4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  sparkle: '<svg viewBox="0 0 20 20" fill="none"><path d="M10 2.8 11.7 8.3 17.2 10l-5.5 1.7L10 17.2l-1.7-5.5L2.8 10l5.5-1.7L10 2.8Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="m15.8 2 .6 2 2 .6-2 .6-.6 2-.6-2-2-.6 2-.6.6-2Z" fill="currentColor"/></svg>',
  layers: '<svg viewBox="0 0 20 20" fill="none"><path d="m10 2.8 7 3.7-7 3.8-7-3.8 7-3.7Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="m3 9.7 7 3.8 7-3.8M3 13l7 3.8 7-3.8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  info: '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7.3" stroke="currentColor" stroke-width="1.25"/><path d="M10 9v4m0-6h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
};

const app = document.getElementById("app");
const moduleNavigation = document.getElementById("module-navigation");
const breadcrumbs = document.getElementById("breadcrumbs");
const appShell = document.querySelector(".app-shell");
const sidebarToggle = document.querySelector("[data-sidebar-toggle]");
let activeImagePreviewUrl = null;

function icon(name) {
  return icons[name] || icons.sparkle;
}

function buildNavigation() {
  moduleNavigation.innerHTML = modules.map((module) => `
    <a class="nav-link" href="#/${module.id}" data-route="${module.id}">
      <span class="nav-icon" aria-hidden="true">${icon(module.icon)}</span><span>${module.short}</span>
    </a>`).join("");
}

function setActiveNavigation(route) {
  document.querySelectorAll(".nav-link[data-route]").forEach((link) => {
    const isActive = link.dataset.route === route;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function renderDashboard() {
  document.title = "AURIXA AI — Intelligence Without Limits.";
  delete app.dataset.module;
  delete appShell.dataset.currentModule;
  breadcrumbs.innerHTML = '<span>PLATFORM</span><span class="breadcrumb-separator">/</span><strong>OVERVIEW</strong>';
  app.innerHTML = `
    <section class="hero" aria-labelledby="welcome-title">
      <div class="hero-content">
        <div class="eyebrow"><span class="eyebrow-mark"></span> AURIXA AI · A NEW WAY TO THINK</div>
        <h1 id="welcome-title">Intelligence<br /><span>Without Limits.</span></h1>
        <p class="hero-description">Six focused intelligences. One place to explore possibilities, understand information, and shape a better next step.</p>
        <div class="hero-meta"><span class="status-dot" aria-hidden="true"></span> SIX FOCUSED WORKSPACES <span aria-hidden="true">·</span> ONE OPEN HORIZON</div>
      </div>
    </section>

    <section aria-labelledby="intelligences-heading">
      <div class="section-heading">
        <div><h2 id="intelligences-heading">Explore the intelligences</h2><p>Choose a workspace to begin shaping your question.</p></div>
        <span class="section-meta">06 MODULES</span>
      </div>
      <div class="module-grid">${modules.map((module) => `
        <a class="module-card" href="#/${module.id}" data-route="${module.id}" aria-label="Open ${module.name}, ${module.discipline}">
          <span class="module-card-top"><span class="module-icon" aria-hidden="true">${icon(module.icon)}</span><span class="module-code">${module.code}</span></span>
          <h3>${module.name}</h3>
          <p>${module.cardDescription}</p>
          <span class="card-link">Open workspace ${icon("arrow")}</span>
        </a>`).join("")}</div>
    </section>

    <section class="about-aurixa" id="about-aurixa" tabindex="-1" aria-labelledby="about-aurixa-title">
      <div class="about-aurixa-heading">
        <div class="about-aurixa-copy">
          <div class="eyebrow"><span class="eyebrow-mark"></span> THE IDEAS BEHIND THE INTELLIGENCE</div>
          <h2 id="about-aurixa-title">ABOUT AURIXA AI</h2>
          <p class="about-aurixa-tagline">Intelligence Without Limits.</p>
          <p class="about-aurixa-intro">AURIXA brings together six guiding ideas: a spirit of progress, a place for every perspective, and the freedom to keep exploring.</p>
        </div>
        <div class="about-aurixa-orbit" aria-hidden="true"><span>A</span><i></i><b></b></div>
      </div>
      <div class="about-aurixa-grid">
        ${[
          ["A", "Advanced", "Thoughtful tools that help move beyond the obvious first answer."],
          ["U", "Universal", "A welcoming place for different people, questions, and ways of learning."],
          ["R", "Revolutionary", "Fresh perspectives that invite new approaches to familiar challenges."],
          ["I", "Intelligent", "Purpose-built intelligences shaped around the task in front of you."],
          ["X", "Exploration", "Room to ask, reflect, test ideas, and discover possibilities."],
          ["A", "Advancement", "A forward-looking mindset focused on growth and positive progress."]
        ].map(([letter, word, purpose], index) => `<article class="about-aurixa-card about-letter-${index + 1}"><span class="about-letter-index">0${index + 1} / AURIXA</span><span class="about-letter-mark" aria-hidden="true">${letter}</span><div><h3>${word}</h3><p>${purpose}</p></div><span class="about-card-glow" aria-hidden="true"></span></article>`).join("")}
      </div>
    </section>

    <div class="dashboard-lower">
      <section class="activity-card" aria-labelledby="activity-heading">
        <div class="lower-heading"><h2 id="activity-heading">Recent activity</h2><span>MY HISTORY</span></div>
        <div class="activity-empty"><span class="empty-icon" aria-hidden="true">${icon("history")}</span><p>No activity yet.<span>Your history is a placeholder until connected features are added.</span></p></div>
      </section>
      <section class="principle-card" aria-labelledby="principle-heading">
        <div class="lower-heading"><h2 id="principle-heading">The AURIXA approach</h2><span>01 / 01</span></div>
        <p>Different perspectives, thoughtfully brought together. <span>Start with a question.</span></p>
      </section>
    </div>`;
  setActiveNavigation("home");
}

function renderModuleArt(moduleId) {
  const art = {
    "what-if": `<div class="module-art future-art" aria-hidden="true"><span class="future-orbit orbit-one"></span><span class="future-orbit orbit-two"></span><span class="future-node node-now">NOW</span><span class="future-node node-next">?</span><span class="future-node node-later"></span></div>`,
    pixel: `<div class="module-art pixel-art" aria-hidden="true"><span class="pixel-frame"><i></i><i></i><i></i><i></i></span><span class="pixel-crosshair"></span><span class="pixel-glint"></span></div>`,
    mindmate: `<div class="module-art mindmate-art" aria-hidden="true"><span class="study-page page-back"></span><span class="study-page page-front"><i></i><i></i><i></i><b></b></span><span class="study-dot"></span></div>`,
    greenmind: `<div class="module-art green-art" aria-hidden="true"><span class="green-ring ring-one"></span><span class="green-ring ring-two"></span><span class="green-leaf">${icon("leaf")}</span><i class="green-spark spark-one"></i><i class="green-spark spark-two"></i></div>`,
    "emotion-lens": `<div class="module-art emotion-art" aria-hidden="true"><span class="emotion-quote">“</span><div class="emotion-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`,
    "future-cv": `<div class="module-art career-art" aria-hidden="true"><span class="career-path-line"></span><span class="career-node node-interest">I</span><span class="career-node node-strength">S</span><span class="career-node node-path">?</span><span class="career-orbit"></span></div>`
  };
  return art[moduleId] || "";
}

function renderFormPanel(module, fields) {
  return `
    <form class="workspace-panel tool-form" data-workspace-form="${module.id}" aria-labelledby="form-heading-${module.id}" novalidate>
      <div class="tool-panel-heading">
        <div><span class="tool-step">${module.code}</span><h2 id="form-heading-${module.id}">${module.formTitle}</h2><p>${module.formHint}</p></div>
        <span class="local-tag">GEMINI AI</span>
      </div>
      <div class="form-fields">${fields}</div>
      <div class="form-actions">
        <p class="form-disclaimer">Submitting sends your chosen input to Gemini for analysis. Avoid sensitive personal information; this app does not save prompts or results.</p>
        <button class="primary-button" type="submit">Generate ${icon("arrow")}</button>
      </div>
    </form>`;
}

function renderOutputPlaceholder(title, detail, symbol = "·") {
  return `<div class="output-placeholder"><span class="output-symbol" aria-hidden="true">${symbol}</span><strong>${title}</strong><p>${detail}</p></div>`;
}

function renderModuleAiResult(module) {
  const titles = {
    pixel: "Image analysis",
    mindmate: "Study materials",
    greenmind: "Environmental reflection",
    "emotion-lens": "Supportive language reflection",
    "future-cv": "Career pathways to explore"
  };
  return `<section class="workspace-panel module-ai-result" id="module-ai-result" aria-labelledby="module-ai-result-title" aria-live="polite" hidden>
    <div class="tool-panel-heading"><div><span class="tool-step">GEMINI · AI-GENERATED RESPONSE</span><h2 id="module-ai-result-title">${titles[module.id]}</h2><p>Review the response as a starting point; verify important details independently.</p></div><span class="local-tag">GEMINI</span></div>
    <pre id="module-ai-result-text"></pre>
  </section>`;
}

function renderWorkspaceBody(module) {
  const form = renderFormPanel(module, module.fields);
  if (module.layout === "impact") {
    return `
      <div class="module-body impact-layout">
        ${form}
        <section class="workspace-panel impact-panel" aria-labelledby="impact-heading">
          <div class="tool-panel-heading"><div><span class="tool-step">SCENARIO MAP</span><h2 id="impact-heading">Future impact</h2><p>Consider the space between a decision and its possible outcomes.</p></div><span class="waiting-tag" id="what-if-waiting-tag"><span></span> AWAITING INPUT</span></div>
          <div class="future-timeline" aria-label="A timeline for considering future impact">
            <div class="timeline-line"></div><div class="timeline-point point-now"><span>NOW</span><i></i></div><div class="timeline-point point-horizon"><span>HORIZON</span><i></i></div><div class="timeline-caption">Choose a horizon in your scenario</div>
          </div>
          <div class="impact-grid" id="what-if-empty-categories">
            <article class="impact-card impact-upside"><span class="impact-index">01</span><span class="impact-icon" aria-hidden="true">↗</span><h3>Potential upside</h3><p>No impact analysis yet</p></article>
            <article class="impact-card impact-tradeoff"><span class="impact-index">02</span><span class="impact-icon" aria-hidden="true">↔</span><h3>Trade-offs & risks</h3><p>No impact analysis yet</p></article>
            <article class="impact-card impact-signals"><span class="impact-index">03</span><span class="impact-icon" aria-hidden="true">◎</span><h3>Signals to watch</h3><p>No impact analysis yet</p></article>
          </div>
          <p class="panel-footnote" id="what-if-panel-footnote">These are analysis categories only. No forecast or outcome is generated in this preview.</p>
          <section class="what-if-generated-result" id="what-if-generated-result" aria-labelledby="what-if-result-title" hidden><span class="tool-step">GEMINI · AI-GENERATED ANALYSIS</span><h3 id="what-if-result-title">Scenario analysis</h3><p class="what-if-result-caveat">These are possible outcomes, not predictions or guarantees. Use your judgment and verify important assumptions.</p><pre id="what-if-result-text"></pre></section>
        </section>
      </div>`;
  }
  if (module.layout === "pixel") {
    return `
      <div class="module-body pixel-layout">
        ${form}
        <section class="workspace-panel pixel-workspace" aria-labelledby="pixel-workspace-heading">
          <div class="tool-panel-heading"><div><span class="tool-step">IMAGE CANVAS</span><h2 id="pixel-workspace-heading">Visual workspace</h2><p>A browser-local preview area for your selected image.</p></div><span class="canvas-tag">LOCAL ONLY</span></div>
          <div class="pixel-preview" id="pixel-preview">
            <div class="pixel-preview-empty" id="pixel-preview-empty"><span class="preview-aperture">${icon("aperture")}</span><strong>Your visual space</strong><p>Choose an image to preview it here. It is sent to Gemini only when you submit.</p><span class="preview-corners corner-tl"></span><span class="preview-corners corner-tr"></span><span class="preview-corners corner-bl"></span><span class="preview-corners corner-br"></span></div>
            <img id="pixel-preview-image" alt="Locally selected image preview" hidden />
            <span class="preview-local-label" id="preview-local-label" hidden>LOCAL PREVIEW</span>
          </div>
          <div class="visual-readouts">
            <div class="visual-readout"><span class="readout-label">VISUAL CUES</span><strong>Not analyzed</strong><p>Submit an image for Gemini analysis</p></div>
            <div class="visual-readout"><span class="readout-label">QUESTION</span><strong>Ready to frame</strong><p>Use the prompt field on the left</p></div>
          </div>
          <p class="panel-footnote">The preview is created locally in your browser and cleared when you leave PIXEL.</p>
        </section>
      </div>`;
  }
  if (module.layout === "study") {
    return `
      <div class="module-body study-layout">
        ${form}
        <section class="study-outputs" aria-labelledby="study-outputs-heading">
          <div class="section-title-row"><div><span class="tool-step">STUDY FORMATS</span><h2 id="study-outputs-heading">Three ways to study</h2><p>Gemini returns a summary, quiz questions, and flashcards below.</p></div><span class="formats-count">03 FORMATS</span></div>
          <div class="study-output-grid">
            <article class="study-output-card output-summary"><span class="study-output-icon" aria-hidden="true">≡</span><span class="study-output-type">READ & REVIEW</span><h3>Summary</h3><p>A concise overview of your learning material.</p>${renderOutputPlaceholder("No summary yet", "Submit your material to receive a summary.", "S")}</article>
            <article class="study-output-card output-quiz"><span class="study-output-icon" aria-hidden="true">?</span><span class="study-output-type">CHECK UNDERSTANDING</span><h3>Quiz</h3><p>Questions to help you revisit key ideas.</p>${renderOutputPlaceholder("No quiz yet", "Submit your material to receive quiz questions.", "Q")}</article>
            <article class="study-output-card output-flashcards"><span class="study-output-icon" aria-hidden="true">▤</span><span class="study-output-type">PRACTICE RECALL</span><h3>Flashcards</h3><p>Short prompts for active recall practice.</p>${renderOutputPlaceholder("No flashcards yet", "Submit your material to receive flashcards.", "F")}</article>
          </div>
        </section>
      </div>`;
  }
  if (module.layout === "green") {
    return `
      <div class="module-body green-layout">
        ${form}
        <div class="green-support-column">
          <section class="workspace-panel assessment-panel" aria-labelledby="assessment-heading">
            <div class="tool-panel-heading"><div><span class="tool-step">SELF-REFLECTION</span><h2 id="assessment-heading">Areas to consider</h2><p>A simple habit check-in—not a measured footprint.</p></div><span class="leaf-status">${icon("leaf")} OPEN</span></div>
            <div class="habit-rhythm">
              <div class="habit-rhythm-item"><span class="habit-rhythm-icon">01</span><div><strong>At home</strong><span>Energy & everyday resources</span></div><span class="habit-rhythm-arrow">↗</span></div>
              <div class="habit-rhythm-item"><span class="habit-rhythm-icon">02</span><div><strong>On the move</strong><span>Travel choices & routines</span></div><span class="habit-rhythm-arrow">↗</span></div>
              <div class="habit-rhythm-item"><span class="habit-rhythm-icon">03</span><div><strong>What we use</strong><span>Food, materials & reuse</span></div><span class="habit-rhythm-arrow">↗</span></div>
            </div>
            <p class="panel-footnote">No footprint is calculated. These topics are prompts for your own reflection.</p>
          </section>
          <section class="workspace-panel habit-ideas" aria-labelledby="habit-ideas-heading">
            <div class="tool-panel-heading"><div><span class="tool-step">GENERAL EXAMPLES · NOT AI-GENERATED</span><h2 id="habit-ideas-heading">Small habit ideas</h2><p>Static examples, not personalized recommendations.</p></div></div>
            <ul class="habit-ideas-list">
              <li><span>01</span><p>Plan one plant-forward meal this week.</p></li>
              <li><span>02</span><p>Try walking, cycling, or transit for a nearby trip when practical.</p></li>
              <li><span>03</span><p>Keep a reusable item you already own where you’ll remember it.</p></li>
            </ul>
          </section>
        </div>
      </div>`;
  }
  if (module.layout === "emotion") {
    return `
      <div class="module-body emotion-layout">
        ${form}
        <section class="workspace-panel emotion-insights" aria-labelledby="emotion-insights-heading">
          <div class="tool-panel-heading"><div><span class="tool-step">COMMUNICATION LENS</span><h2 id="emotion-insights-heading">Insights workspace</h2><p>Gemini offers a supportive, non-diagnostic reflection below.</p></div><span class="lens-glyph" aria-hidden="true">${icon("quote")}</span></div>
          <div class="emotion-results-grid">
            ${[["Possible emotional tone","No tone analysis available yet."],["Important words & phrases","Key phrases will appear only when connected."],["Communication style","No communication patterns have been analyzed."],["A gentle interpretation","No interpretation has been generated."],["A reflective question","A personalized reflection question is not available yet."]].map(([title,detail],i)=>`<article class="emotion-insight-card"><span class="tool-step">0${i+1} · REFLECTION</span><h3>${title}</h3><p>${detail}</p></article>`).join("")}
          </div>
          <div class="emotion-reflection-prompts"><span class="tool-step">GENTLE PROMPTS · NOT AI ANALYSIS</span><p>“Does this interpretation resonate with you?”</p><p>“Would you like to explore this feeling a little further?”</p></div>
          <p class="panel-footnote">The AI response is not a diagnosis or substitute for professional support.</p>
        </section>
      </div>`;
  }
  return `
    <div class="module-body career-layout">
      ${form}
      <section class="workspace-panel career-pathways" aria-labelledby="pathways-heading">
        <div class="tool-panel-heading"><div><span class="tool-step">DISCOVERY MAP</span><h2 id="pathways-heading">Career pathways</h2><p>A space to connect what interests you with what you’re good at.</p></div><span class="pathway-icon">${icon("briefcase")}</span></div>
        <div class="pathway-flow" aria-label="A career discovery path from interests to strengths to pathways">
          <div class="pathway-stage stage-interest"><span class="stage-orb">01</span><strong>Interests</strong><p>What draws your attention</p></div><span class="pathway-connector"></span>
          <div class="pathway-stage stage-strength"><span class="stage-orb">02</span><strong>Strengths</strong><p>What you bring to it</p></div><span class="pathway-connector"></span>
          <div class="pathway-stage stage-path"><span class="stage-orb">03</span><strong>Pathways</strong><p>Options to explore</p></div>
        </div>
        <div class="pathway-placeholder">${renderOutputPlaceholder("Your map starts here", "Gemini pathway ideas and skill bridges appear below after you submit.", "↗")}</div>
        <p class="panel-footnote">Career suggestions are exploratory, not guarantees. Verify requirements and local opportunities.</p>
      </section>
    </div>`;
}

function renderWorkspace(module) {
  document.title = `${module.name} · AURIXA AI`;
  app.dataset.module = module.id;
  appShell.dataset.currentModule = module.id;
  breadcrumbs.innerHTML = `<span>INTELLIGENCES</span><span class="breadcrumb-separator">/</span><strong>${module.name}</strong>`;
  app.innerHTML = `
    <div class="module-page" data-module="${module.id}">
      <a class="workspace-back" href="#/home" data-route="home">${icon("back")} Back to Dashboard</a>
      <section class="module-hero" aria-labelledby="workspace-title">
        <div class="module-hero-copy"><div class="module-hero-identity"><span class="workspace-icon" aria-hidden="true">${icon(module.icon)}</span><div class="eyebrow"><span class="eyebrow-mark"></span>${module.discipline}</div></div><h1 id="workspace-title">${module.id === "emotion-lens" ? "Your feelings deserve to be heard." : module.name}</h1><p>${module.description}</p><span class="module-hero-code">AURIXA AI <span>/</span> ${module.code}</span></div>
        ${renderModuleArt(module.id)}
      </section>
      ${renderWorkspaceBody(module)}
      ${module.id === "what-if" ? "" : renderModuleAiResult(module)}
      <div class="connection-status" id="connection-status" role="status" aria-live="polite" hidden></div>
      <aside class="workspace-note">${icon("info")}<p>${module.privacyNote}</p></aside>
    </div>`;
  setActiveNavigation(module.id);
  const form = app.querySelector("[data-workspace-form]");
  form.addEventListener("submit", (event) => handleWorkspaceSubmit(event, module));
  if (module.id === "pixel") {
    document.getElementById("image-file").addEventListener("change", handleImageSelection);
    document.getElementById("remove-image").addEventListener("click", () => clearSelectedImage());
  }
  form.addEventListener("input", clearWorkspaceStatus);
  form.addEventListener("change", clearWorkspaceStatus);
}

function clearWorkspaceStatus() {
  const status = document.getElementById("connection-status");
  if (!status) return;
  status.hidden = true;
  status.classList.remove("is-error");
  const moduleResult = document.getElementById("module-ai-result");
  if (moduleResult) moduleResult.hidden = true;
  const moduleResultText = document.getElementById("module-ai-result-text");
  if (moduleResultText) moduleResultText.textContent = "";
  app.querySelectorAll('[aria-invalid="true"]').forEach((field) => field.removeAttribute("aria-invalid"));
  if (app.dataset.module === "what-if") {
    const result = document.getElementById("what-if-generated-result");
    if (result) result.hidden = true;
    const resultText = document.getElementById("what-if-result-text");
    if (resultText) resultText.textContent = "";
    const categories = document.getElementById("what-if-empty-categories");
    if (categories) categories.hidden = false;
    const footnote = document.getElementById("what-if-panel-footnote");
    if (footnote) footnote.textContent = "These are analysis categories only. No forecast or outcome is generated until you submit a scenario.";
    const waitingTag = document.getElementById("what-if-waiting-tag");
    if (waitingTag) waitingTag.innerHTML = "<span></span> AWAITING INPUT";
  }
  if (app.dataset.module === "pixel") {
    const readouts = app.querySelectorAll(".visual-readout");
    if (readouts[0]) { readouts[0].querySelector("strong").textContent = "Not analyzed"; readouts[0].querySelector("p").textContent = "Submit an image for Gemini analysis"; }
  }
  if (app.dataset.module === "mindmate") {
    app.querySelectorAll(".study-output-card .output-placeholder").forEach((placeholder, index) => {
      placeholder.querySelector("strong").textContent = ["No summary yet", "No quiz yet", "No flashcards yet"][index];
      placeholder.querySelector("p").textContent = ["Summary content will appear here after submission.", "Quiz questions will appear here after submission.", "Study cards will appear here after submission."][index];
    });
  }
  if (app.dataset.module === "emotion-lens") {
    const details = ["No tone analysis available yet.", "Key phrases will appear after submission.", "No communication patterns have been analyzed.", "No interpretation has been generated.", "A reflective question will appear after submission."];
    app.querySelectorAll(".emotion-insight-card p").forEach((paragraph, index) => { paragraph.textContent = details[index] || ""; });
  }
  if (app.dataset.module === "future-cv") {
    const placeholder = app.querySelector(".pathway-placeholder .output-placeholder");
    if (placeholder) { placeholder.querySelector("strong").textContent = "Your map starts here"; placeholder.querySelector("p").textContent = "Gemini pathway ideas and skill bridges appear below after you submit."; }
  }
}

function handleImageSelection(event) {
  const file = event.currentTarget.files?.[0];
  const error = document.getElementById("pixel-file-error");
  error.hidden = true;
  error.textContent = "";
  if (!file) { clearSelectedImage(false); return; }
  const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
  if (!allowed.includes(file.type)) {
    showPixelFileError("Choose a PNG, JPEG, WebP, GIF, or AVIF image.");
    event.currentTarget.value = "";
    clearSelectedImage(false);
    return;
  }
  if (file.size > 4 * 1024 * 1024) {
    showPixelFileError("This image is larger than 4 MB. Choose a smaller image for Gemini analysis.");
    event.currentTarget.value = "";
    clearSelectedImage(false);
    return;
  }
  clearSelectedImage(false);
  activeImagePreviewUrl = URL.createObjectURL(file);
  const preview = document.getElementById("pixel-preview-image");
  preview.src = activeImagePreviewUrl;
  preview.hidden = false;
  preview.onerror = () => { showPixelFileError("This file could not be opened as an image. Try another image."); clearSelectedImage(); };
  document.getElementById("pixel-preview-empty").hidden = true;
  document.getElementById("preview-local-label").hidden = false;
  document.getElementById("selected-file-label").textContent = `${file.name} · local preview only`;
  document.getElementById("remove-image").hidden = false;
}

function showPixelFileError(message) {
  const error = document.getElementById("pixel-file-error");
  error.textContent = message;
  error.hidden = false;
}

function clearSelectedImage(clearInput = true) {
  if (activeImagePreviewUrl) URL.revokeObjectURL(activeImagePreviewUrl);
  activeImagePreviewUrl = null;
  const input = document.getElementById("image-file");
  const preview = document.getElementById("pixel-preview-image");
  if (input && clearInput) input.value = "";
  if (preview) { preview.onerror = null; preview.hidden = true; preview.removeAttribute("src"); }
  const empty = document.getElementById("pixel-preview-empty"); if (empty) empty.hidden = false;
  const local = document.getElementById("preview-local-label"); if (local) local.hidden = true;
  const label = document.getElementById("selected-file-label"); if (label) label.textContent = "";
  const remove = document.getElementById("remove-image"); if (remove) remove.hidden = true;
}

function releaseImagePreview() {
  if (activeImagePreviewUrl) {
    URL.revokeObjectURL(activeImagePreviewUrl);
    activeImagePreviewUrl = null;
  }
}

async function handleWorkspaceSubmit(event, module) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById("connection-status");
  const missing = [...form.querySelectorAll("[required]")].find((field) => !field.value.trim());
  if (missing) {
    missing.setAttribute("aria-invalid", "true");
    status.hidden = false;
    status.classList.add("is-error");
    const label = form.querySelector(`label[for="${missing.id}"]`)?.textContent.replace(/REQUIRED/gi, "").trim() || "required field";
    status.innerHTML = `<span class="status-icon" aria-hidden="true">${icon("info")}</span><span><strong>Please complete a required field</strong><span>Add ${label.toLowerCase()} before continuing.</span></span>`;
    missing.focus();
    return;
  }
  if (module.id === "emotion-lens") {
    const feeling = form.querySelector('input[name="emotion-feeling"]:checked');
    const description = form.elements.namedItem("feeling-description").value.trim();
    const message = form.elements.namedItem("language-task").value.trim();
    if (!feeling && !description && !message) {
      status.hidden = false;
      status.classList.add("is-error");
      status.innerHTML = `<span class="status-icon" aria-hidden="true">${icon("info")}</span><span><strong>Start wherever feels easiest</strong><span>Choose a feeling or write a few words. Share only what feels comfortable.</span></span>`;
      form.querySelector('input[name="emotion-feeling"]')?.focus();
      return;
    }
  }
  if (!form.reportValidity()) return;
  if (module.id === "what-if") {
    await submitWhatIfAnalysis(form, status);
    return;
  }
  await submitModuleAiAnalysis(form, status, module);
}

function formValue(form, name) {
  return String(form.elements.namedItem(name)?.value || "").trim();
}

async function encodeImageFile(file) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

async function buildModuleAiPayload(form, module) {
  if (module.id === "pixel") {
    const file = form.elements.namedItem("image-file").files?.[0];
    if (!file) throw new Error("Choose an image before submitting PIXEL analysis.");
    if (file.size > 4 * 1024 * 1024) throw new Error("Choose an image smaller than 4 MB.");
    return { module: module.id, question: formValue(form, "visual-question"), image: { mimeType: file.type, data: await encodeImageFile(file) } };
  }
  if (module.id === "mindmate") {
    return { module: module.id, subject: formValue(form, "subject"), level: formValue(form, "level"), material: formValue(form, "learning-goal") };
  }
  if (module.id === "greenmind") {
    return { module: module.id, region: formValue(form, "location"), focus: formValue(form, "environment-focus"), habits: [...form.querySelectorAll('input[name="habit-area"]:checked')].map((input) => input.value), question: formValue(form, "environment-question") };
  }
  if (module.id === "emotion-lens") {
    return { module: module.id, feeling: form.querySelector('input[name="emotion-feeling"]:checked')?.value || "", description: formValue(form, "feeling-description"), message: formValue(form, "language-task"), audience: formValue(form, "language-context"), goal: formValue(form, "communication-goal") };
  }
  return { module: module.id, interests: formValue(form, "target-role"), strengths: formValue(form, "experience"), focus: formValue(form, "career-focus") };
}

function updateModulePlaceholders(module) {
  if (module.id === "pixel") {
    const readouts = app.querySelectorAll(".visual-readout");
    if (readouts[0]) { readouts[0].querySelector("strong").textContent = "Image reviewed"; readouts[0].querySelector("p").textContent = "Gemini response appears below"; }
    if (readouts[1]) { readouts[1].querySelector("strong").textContent = "Question answered"; readouts[1].querySelector("p").textContent = "See the response below"; }
  } else if (module.id === "mindmate") {
    app.querySelectorAll(".study-output-card .output-placeholder").forEach((placeholder) => {
      placeholder.querySelector("strong").textContent = "Gemini response ready";
      placeholder.querySelector("p").textContent = "Review this section in the complete study response below.";
    });
  } else if (module.id === "emotion-lens") {
    app.querySelectorAll(".emotion-insight-card p").forEach((paragraph) => { paragraph.textContent = "Review the full supportive reflection below."; });
  } else if (module.id === "future-cv") {
    const placeholder = app.querySelector(".pathway-placeholder .output-placeholder");
    if (placeholder) { placeholder.querySelector("strong").textContent = "Gemini suggestions ready"; placeholder.querySelector("p").textContent = "Review pathway ideas and skill bridges below."; }
  }
}

async function submitModuleAiAnalysis(form, status, module) {
  const button = form.querySelector('button[type="submit"]');
  const originalButton = button.innerHTML;
  const controls = [...form.elements];
  const previousDisabledStates = controls.map((control) => control.disabled);
  const result = document.getElementById("module-ai-result");
  const resultText = document.getElementById("module-ai-result-text");
  result.hidden = true;
  resultText.textContent = "";
  status.hidden = false;
  status.classList.remove("is-error");
  status.innerHTML = `<span class="status-icon" aria-hidden="true">${icon("info")}</span><span><strong>Sending to Gemini</strong><span>Your input is being processed by the secure server-side function.</span></span>`;
  controls.forEach((control) => { control.disabled = true; });
  form.setAttribute("aria-busy", "true");
  button.setAttribute("aria-busy", "true");
  button.textContent = "Analyzing…";

  try {
    const payload = await buildModuleAiPayload(form, module);
    const response = await fetch("/.netlify/functions/aurixa-ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(35000)
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(typeof data?.error === "string" ? data.error : `The analysis service returned HTTP ${response.status}.`);
    if (!data || typeof data.text !== "string" || !data.text.trim()) throw new Error("Gemini returned no analysis. Please try again.");
    if (!form.isConnected) return;
    resultText.textContent = data.text.trim();
    result.hidden = false;
    updateModulePlaceholders(module);
    status.innerHTML = `<span class="status-icon" aria-hidden="true">${icon("sparkle")}</span><span><strong>Gemini response ready</strong><span>The response is shown as plain text and was not saved by this app.</span></span>`;
  } catch (error) {
    if (!form.isConnected) return;
    status.classList.add("is-error");
    status.textContent = error.name === "TimeoutError" || error.name === "AbortError"
      ? "The analysis timed out. Please try again."
      : error instanceof TypeError
        ? "Could not reach the AI service. Check the connection and confirm the Netlify Function is deployed."
        : error.message || "The analysis could not be completed. Please try again.";
  } finally {
    controls.forEach((control, index) => { control.disabled = previousDisabledStates[index]; });
    form.removeAttribute("aria-busy");
    button.removeAttribute("aria-busy");
    button.innerHTML = originalButton;
  }
}

async function readWhatIfEventStream(response, onText, onStatus = () => {}) {
  if (!response.body) throw new Error("The analysis stream was unavailable. Please try again.");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let analysis = "";
  let completed = false;
  let finishReason = "";
  let tokenChunks = 0;

  const consumeFrame = (frame) => {
    let eventName = "message";
    const dataLines = [];
    for (const line of frame.split(/\r?\n/)) {
      if (line.startsWith("event:")) eventName = line.slice(6).trim();
      else if (line.startsWith("data:")) dataLines.push(line.slice(5).replace(/^ /, ""));
    }
    if (!dataLines.length) return;
    let data;
    try { data = JSON.parse(dataLines.join("\n")); }
    catch { throw new Error("The analysis stream returned an unreadable update. Please try again."); }
    if (eventName === "token" && typeof data.text === "string") {
      if (data.text) {
        analysis += data.text;
        tokenChunks += 1;
        onText(data.text);
      }
      if (["STOP", "MAX_TOKENS"].includes(data.finishReason)) {
        finishReason = data.finishReason;
        completed = true;
        console.info("[what-if] Browser observed Gemini completion marker", JSON.stringify({ finishReason, tokenChunks, receivedCharacters: analysis.length }));
      }
    } else if (eventName === "status" && typeof data.message === "string") {
      onStatus(data.message);
    } else if (eventName === "error") {
      throw new Error(typeof data.error === "string" && data.error.trim() ? data.error : "The analysis stream was interrupted. Please try again.");
    } else if (eventName === "done") {
      completed = true;
      console.info("[what-if] Browser observed proxy done event", JSON.stringify({ finishReason: data.finishReason || finishReason || null, tokenChunks, receivedCharacters: analysis.length }));
    }
  };

  try {
    while (true) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
      const frames = buffer.split(/\r?\n\r?\n/);
      buffer = frames.pop() || "";
      for (const frame of frames) if (frame.trim()) consumeFrame(frame);
      if (done) {
        if (buffer.trim()) consumeFrame(buffer);
        break;
      }
    }
  } catch (error) {
    try { await reader.cancel(); } catch {}
    console.warn("[what-if] Browser SSE reader failed", JSON.stringify({ completed, finishReason: finishReason || null, tokenChunks, receivedCharacters: analysis.length, errorName: String(error?.name || "Error").slice(0, 80) }));
    if (completed && analysis.trim()) return analysis;
    if (error instanceof TypeError) throw new Error("The analysis stream was interrupted. Any partial text is incomplete; please try again.");
    throw error;
  } finally {
    try { reader.releaseLock(); } catch {}
  }

  if (!completed || !analysis.trim()) {
    console.warn("[what-if] Browser SSE ended without a completion marker", JSON.stringify({ completed, finishReason: finishReason || null, tokenChunks, receivedCharacters: analysis.length }));
    throw new Error("The analysis stream ended before a complete result arrived. Any partial text is incomplete; please try again.");
  }
  return analysis;
}

async function submitWhatIfAnalysis(form, status) {
  const submitButton = form.querySelector('button[type="submit"]');
  const originalButton = submitButton.innerHTML;
  const controls = [...form.elements];
  const previousDisabledStates = controls.map((control) => control.disabled);
  const payload = {
    scenario: form.elements.namedItem("scenario").value.trim(),
    horizon: form.elements.namedItem("horizon").value,
    focus: form.elements.namedItem("focus").value,
    factors: form.elements.namedItem("variables").value.trim()
  };
  const result = document.getElementById("what-if-generated-result");
  const resultText = document.getElementById("what-if-result-text");
  const emptyCategories = document.getElementById("what-if-empty-categories");
  const footnote = document.getElementById("what-if-panel-footnote");
  const waitingTag = document.getElementById("what-if-waiting-tag");
  result.hidden = true;
  resultText.textContent = "";
  emptyCategories.hidden = false;
  footnote.textContent = "These are analysis categories only. No forecast or outcome is generated until you submit a scenario.";
  waitingTag.innerHTML = "<span></span> AWAITING INPUT";
  status.hidden = false;
  status.classList.remove("is-error");
  status.innerHTML = `<span class="status-icon" aria-hidden="true">${icon("info")}</span><span><strong>Analyzing your scenario</strong><span>Opening a response stream; generated text will appear as soon as Gemini starts.</span></span>`;
  controls.forEach((control) => { control.disabled = true; });
  form.setAttribute("aria-busy", "true");
  submitButton.setAttribute("aria-busy", "true");
  submitButton.textContent = "Analyzing scenario…";
  try {
    const response = await fetch("/.netlify/functions/what-if", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(35000)
    });
    if (!response.ok) {
      const data = await response.json().catch(() => null);
      const safeServerError = typeof data?.error === "string" ? data.error.trim() : "";
      const responseError = response.status === 504
        ? "The function gateway timed out before its response stream reached the browser (HTTP 504). Confirm Netlify deployed the streaming function that returns SSE before awaiting Gemini; increasing the browser timeout will not fix this."
        : `The analysis service returned an unexpected response (HTTP ${response.status}). Check the Netlify Function deployment and try again.`;
      throw new Error(safeServerError || responseError);
    }
    let analysis;
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("text/event-stream")) {
      let receivedText = false;
      analysis = await readWhatIfEventStream(response, (chunk) => {
        if (!receivedText) {
          receivedText = true;
          result.hidden = false;
          emptyCategories.hidden = true;
          footnote.textContent = "Gemini is streaming a concise scenario analysis. Treat it as possibilities, not a forecast.";
          waitingTag.innerHTML = "<span></span> ANALYSIS STREAMING";
        }
        resultText.textContent += chunk;
      }, (message) => {
        const detail = status.querySelector("span span");
        if (detail) detail.textContent = message;
      });
    } else {
      const data = await response.json().catch(() => null);
      if (!data || typeof data.analysis !== "string" || !data.analysis.trim()) throw new Error("Gemini returned no analysis. Please try again.");
      analysis = data.analysis;
    }
    if (!analysis || !analysis.trim()) throw new Error("Gemini returned no analysis. Please try again.");
    if (!form.isConnected) return;
    resultText.textContent = analysis.trim();
    result.hidden = false;
    emptyCategories.hidden = true;
    footnote.textContent = "Gemini generated this scenario analysis. It describes possibilities, not a certain forecast.";
    waitingTag.innerHTML = "<span></span> ANALYSIS READY";
    status.innerHTML = `<span class="status-icon" aria-hidden="true">${icon("sparkle")}</span><span><strong>Scenario analysis ready</strong><span>Gemini generated an analysis from the details you provided.</span></span>`;
  } catch (error) {
    if (!form.isConnected) return;
    status.classList.add("is-error");
    if (resultText.textContent.trim()) {
      waitingTag.innerHTML = "<span></span> PARTIAL RESPONSE";
      footnote.textContent = "This streamed result did not complete. The visible text is incomplete and should not be treated as a full analysis.";
    }
    status.textContent = error.name === "TimeoutError" || error.name === "AbortError"
      ? "The analysis timed out. Please try again."
      : error instanceof TypeError
        ? "Could not reach the scenario analysis service. Check the connection and confirm the Netlify Function is deployed."
        : error.message || "The analysis could not be completed. Please try again.";
  } finally {
    controls.forEach((control, index) => { control.disabled = previousDisabledStates[index]; });
    form.removeAttribute("aria-busy");
    submitButton.removeAttribute("aria-busy");
    submitButton.innerHTML = originalButton;
  }
}

function accountNotice() {
  return `<div class="account-preview-notice" role="note"><span class="account-notice-mark" aria-hidden="true">!</span><p><strong>Frontend preview only.</strong> Authentication and account storage are not connected. Do not enter a real password. Nothing on these pages is sent to a service or saved.</p></div>`;
}

function renderAccountPage(route, title, eyebrow, content) {
  document.title = `${title} · AURIXA AI`;
  delete app.dataset.module;
  delete appShell.dataset.currentModule;
  breadcrumbs.innerHTML = `<span>PLATFORM</span><span class="breadcrumb-separator">/</span><strong>${title.toUpperCase()}</strong>`;
  app.innerHTML = `<section class="account-page" aria-labelledby="account-page-title"><a class="workspace-back" href="#/home" data-route="home">${icon("back")} Back to Dashboard</a><header class="account-hero"><div class="eyebrow"><span class="eyebrow-mark"></span>${eyebrow}</div><h1 id="account-page-title">${title}</h1><p class="account-hero-copy">AURIXA account interface</p><span class="account-status">AUTHENTICATION NOT CONFIGURED</span></header>${accountNotice()}${content}</section>`;
  setActiveNavigation(route);
  app.querySelectorAll(".account-preview-form:not([data-profile-preview]):not(.settings-preview-form)").forEach((form) => form.addEventListener("submit", handleAccountPreviewSubmit));
  const profileForm = app.querySelector("[data-profile-preview]");
  if (profileForm) profileForm.addEventListener("submit", handleProfilePreview);
  const settingsForm = app.querySelector(".settings-preview-form");
  if (settingsForm) settingsForm.addEventListener("submit", handleSettingsPreview);
}

function renderAccountAccess() {
  const content = `<section class="account-card account-hub-card"><div class="account-section-heading"><span class="account-kicker">ACCOUNT CENTER</span><h2>Choose an account page</h2><p>Explore the interface previews. No account is currently signed in.</p></div><div class="account-route-grid">
    <a class="account-route-card" href="#/login" data-route="login"><span class="account-route-icon">↗</span><strong>Log In</strong><span>View the sign-in interface</span></a>
    <a class="account-route-card" href="#/signup" data-route="signup"><span class="account-route-icon">＋</span><strong>Sign Up</strong><span>View the registration interface</span></a>
    <a class="account-route-card" href="#/profile" data-route="profile"><span class="account-route-icon">◉</span><strong>My Profile</strong><span>Preview editable profile details</span></a>
    <a class="account-route-card" href="#/settings" data-route="settings"><span class="account-route-icon">⚙</span><strong>Account Settings</strong><span>Preview account preferences</span></a>
    <a class="account-route-card" href="#/logout" data-route="logout"><span class="account-route-icon">↪</span><strong>Log Out</strong><span>No session exists to end</span></a>
  </div></section><section class="account-card account-requirements"><h2>What real accounts require</h2><p>This project currently has no server, configured authentication provider, session handling, database or protected profile store. Real registration and login require a secure provider-backed server flow; profiles and settings require authenticated, authorized persistence. Until that is configured, these pages remain previews only.</p></section>`;
  renderAccountPage("account", "Account Access", "AURIXA AI · ACCOUNT CENTER", content);
}

function renderAuthPage(mode) {
  const signup = mode === "signup";
  const title = signup ? "Create your account" : "Log in to AURIXA";
  const content = `<section class="account-card account-auth-card"><div class="account-section-heading"><span class="account-kicker">${signup ? "NEW ACCOUNT" : "RETURNING USER"}</span><h2>${signup ? "A new perspective starts here." : "Continue your journey."}</h2><p>${signup ? "The registration form is shown for interface review only." : "The sign-in form is shown for interface review only."}</p></div>
    <form class="account-preview-form" novalidate>${signup ? `<div class="account-form-row"><label class="account-field">Display name<input name="displayName" type="text" autocomplete="name" required maxlength="80" placeholder="Your name" /></label><div class="account-field"><label for="account-email">Email address</label><input id="account-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com" aria-describedby="account-email-error" /><span class="account-feedback account-email-error" id="account-email-error" role="alert" aria-live="assertive" hidden></span></div></div>` : `<div class="account-field"><label for="account-email">Email address</label><input id="account-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com" aria-describedby="account-email-error" /><span class="account-feedback account-email-error" id="account-email-error" role="alert" aria-live="assertive" hidden></span></div>`}
    <label class="account-field">Password<input name="password" type="password" autocomplete="${signup ? "new-password" : "current-password"}" required placeholder="Enter your password" /></label>
    ${signup ? `<label class="account-field">Confirm password<input name="confirmPassword" type="password" autocomplete="new-password" required placeholder="Re-enter your password" /></label><label class="account-check"><input name="terms" type="checkbox" required /><span>I understand this is a non-functional preview and won't enter real credentials.</span></label>` : ""}
    <button class="account-primary-button" type="submit">${signup ? "Preview Sign Up" : "Preview Log In"} ${icon("arrow")}</button><p class="account-feedback account-submit-feedback" role="status" aria-live="polite" hidden></p></form>
    <p class="account-switch">${signup ? `Already have an account? <a href="#/login" data-route="login">Log In</a>` : `New to AURIXA? <a href="#/signup" data-route="signup">Sign Up</a>`}</p></section>`;
  renderAccountPage(mode, title, `AURIXA AI · ${signup ? "SIGN UP" : "LOG IN"}`, content);
}

function handleAccountPreviewSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = form.querySelector(".account-submit-feedback");
  const email = form.elements.namedItem("email");
  const emailError = form.querySelector(".account-email-error");
  const emailPattern = /^[^@\s]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
  if (!emailPattern.test(email.value.trim())) {
    emailError.textContent = "Please enter a complete and valid email address.";
    emailError.hidden = false;
    email.setAttribute("aria-invalid", "true");
    email.focus();
    return;
  }
  emailError.textContent = "";
  emailError.hidden = true;
  email.removeAttribute("aria-invalid");
  if (!form.reportValidity()) return;
  const passwordFields = [...form.querySelectorAll('input[type="password"]')];
  if (passwordFields.length === 2 && passwordFields[0].value !== passwordFields[1].value) {
    feedback.textContent = "The password fields do not match. No account was created.";
    feedback.hidden = false;
    passwordFields[1].setAttribute("aria-invalid", "true");
    passwordFields[1].focus();
    return;
  }
  form.reset();
  feedback.textContent = "Authentication is not configured. Nothing was submitted, sent, or saved; no account or session was created.";
  feedback.hidden = false;
}

function renderProfilePage() {
  const content = `<section class="account-card profile-layout"><div class="profile-overview"><div class="profile-avatar" aria-hidden="true">A</div><span class="account-kicker">PROFILE OVERVIEW</span><h2 id="profile-preview-name">No signed-in profile</h2><p id="profile-preview-detail">There is no active account. Edits on this page are temporary previews only.</p><a class="account-secondary-link" href="#/logout" data-route="logout">Log Out <span aria-hidden="true">→</span></a></div>
    <form class="account-preview-form profile-edit-form" data-profile-preview novalidate><div class="account-section-heading"><span class="account-kicker">EDIT BASIC DETAILS</span><h2>Profile details</h2><p>Try editing these preview fields. Nothing is saved beyond this page.</p></div><label class="account-field">Display name<input name="displayName" type="text" maxlength="80" placeholder="Add a display name" /></label><label class="account-field">Preferred name<input name="preferredName" type="text" maxlength="80" placeholder="Optional" /></label><label class="account-field">Location or time zone<input name="location" type="text" maxlength="100" placeholder="Optional" /></label><button class="account-primary-button" type="submit">Preview changes ${icon("arrow")}</button><p class="account-feedback" role="status" aria-live="polite" hidden></p></form></section><div class="account-inline-note">Profile persistence and authenticated account access require a configured identity provider, server session and protected database.</div>`;
  renderAccountPage("profile", "My Profile", "AURIXA AI · PROFILE", content);
}

function handleProfilePreview(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const display = form.elements.namedItem("displayName").value.trim();
  const preferred = form.elements.namedItem("preferredName").value.trim();
  const location = form.elements.namedItem("location").value.trim();
  document.getElementById("profile-preview-name").textContent = preferred || display || "Profile preview";
  document.getElementById("profile-preview-detail").textContent = [display && preferred ? `Display name: ${display}` : "Temporary preview only", location].filter(Boolean).join(" · ");
  const feedback = form.querySelector(".account-feedback");
  feedback.textContent = "Preview updated on this page only. It is not a saved profile and will be discarded when you navigate away.";
  feedback.hidden = false;
}

function renderSettingsPage() {
  const content = `<section class="account-card settings-card"><div class="account-section-heading"><span class="account-kicker">PREFERENCES</span><h2>Account Settings</h2><p>These controls are a local interface preview and are not persisted.</p></div><form class="account-preview-form settings-preview-form"><fieldset class="settings-group"><legend>Communication</legend><label class="settings-option"><span><strong>Product updates</strong><small>Receive news about AURIXA features</small></span><input name="updates" type="checkbox" /></label><label class="settings-option"><span><strong>Learning notes</strong><small>Occasional ideas for using the workspaces</small></span><input name="learning" type="checkbox" /></label></fieldset><fieldset class="settings-group"><legend>Privacy and session</legend><div class="settings-row"><span><strong>Data controls</strong><small>No profile or activity data is stored by this preview.</small></span><span class="account-status">PREVIEW ONLY</span></div><div class="settings-row"><span><strong>Active session</strong><small>No user is signed in.</small></span><a href="#/logout" data-route="logout">Log Out</a></div></fieldset><button class="account-primary-button" type="submit">Preview settings ${icon("arrow")}</button><p class="account-feedback" role="status" aria-live="polite" hidden></p></form></section>`;
  renderAccountPage("settings", "Account Settings", "AURIXA AI · SETTINGS", content);
}

function handleSettingsPreview(event) {
  event.preventDefault();
  const feedback = event.currentTarget.querySelector(".account-feedback");
  feedback.textContent = "These preference selections are temporary and have not been saved.";
  feedback.hidden = false;
}

function renderLogoutPage() {
  const content = `<section class="account-card logout-card"><div class="logout-emblem" aria-hidden="true">↪</div><span class="account-kicker">SESSION STATUS</span><h2>No one is signed in</h2><p>There is no authenticated session to end. This preview cannot log out or revoke a session.</p><a class="account-primary-button account-button-link" href="#/login" data-route="login">Go to Log In ${icon("arrow")}</a></section>`;
  renderAccountPage("logout", "Log Out", "AURIXA AI · SESSION", content);
}

function renderAccountHome() {
  renderAccountAccess();
}

function renderHistory() {
  document.title = "My History · AURIXA AI";
  delete app.dataset.module;
  delete appShell.dataset.currentModule;
  breadcrumbs.innerHTML = '<span>PLATFORM</span><span class="breadcrumb-separator">/</span><strong>MY HISTORY</strong>';
  app.innerHTML = `
    <div class="eyebrow"><span class="eyebrow-mark"></span> YOUR WORKSPACE</div>
    <section class="workspace-head" style="margin-top: 13px" aria-labelledby="history-title">
      <span class="workspace-icon" aria-hidden="true">${icon("history")}</span>
      <div class="workspace-head-copy"><div class="eyebrow">ACTIVITY OVERVIEW</div><h1 id="history-title">My History</h1><p>A placeholder for activity history. No prompts or activity are stored in this frontend preview.</p></div>
    </section>
    <section class="history-panel"><span class="result-orbit" aria-hidden="true">${icon("history")}</span><h2>Nothing to show yet</h2><p>History will be available if a future connected version adds that capability. This prototype does not save your activity.</p><a class="text-link" href="#/home" data-route="home">Back to Dashboard →</a></section>`;
  setActiveNavigation("history");
}

function closeSidebar() {
  appShell.classList.remove("sidebar-open");
  sidebarToggle.setAttribute("aria-expanded", "false");
  sidebarToggle.setAttribute("aria-label", "Open navigation");
}

function renderRoute() {
  releaseImagePreview();
  const route = (window.location.hash.slice(2) || "home").split("?")[0];
  if (route === "history") renderHistory();
  else if (route === "about") {
    renderDashboard();
    setActiveNavigation("about");
    breadcrumbs.innerHTML = '<span>PLATFORM</span><span class="breadcrumb-separator">/</span><strong>ABOUT AURIXA</strong>';
    requestAnimationFrame(() => document.getElementById("about-aurixa")?.scrollIntoView({behavior:"smooth", block:"start"}));
  }
  else if (route === "account") renderAccountHome();
  else if (route === "login" || route === "signup") renderAuthPage(route);
  else if (route === "profile") renderProfilePage();
  else if (route === "settings") renderSettingsPage();
  else if (route === "logout") renderLogoutPage();
  else if (route === "home") renderDashboard();
  else {
    const module = modules.find((item) => item.id === route);
    if (module) renderWorkspace(module);
    else {
      window.location.hash = "#/home";
      return;
    }
  }
  closeSidebar();
}

function initPwa() {
  const installButton = document.getElementById("pwa-install-button");
  const installInstructions = document.getElementById("pwa-ios-instructions");
  const isInstalled = window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone === true;
  let installPrompt = null;

  if (installInstructions && !isInstalled) {
    const isAppleMobile = /iphone|ipad|ipod/i.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    installInstructions.textContent = isAppleMobile
      ? "On iPhone or iPad, tap Share, then choose ‘Add to Home Screen’."
      : "If no install button appears, open your browser menu and choose ‘Install app’ or ‘Add to Home Screen’.";
    installInstructions.hidden = false;
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    if (installButton && !isInstalled) installButton.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    if (installButton) installButton.hidden = true;
    if (installInstructions) installInstructions.hidden = true;
  });
  installButton?.addEventListener("click", async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installButton.hidden = true;
  });

  if ("serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.register("./service-worker.js", { scope: "./" })
      .catch((error) => console.warn("AURIXA offline support could not be enabled.", error?.name || "registration error"));
  }
}

buildNavigation();
sidebarToggle.addEventListener("click", () => {
  const isOpen = appShell.classList.toggle("sidebar-open");
  sidebarToggle.setAttribute("aria-expanded", String(isOpen));
  sidebarToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
document.querySelector("[data-sidebar-close]").addEventListener("click", closeSidebar);
window.addEventListener("hashchange", renderRoute);
initPwa();
if (!window.location.hash) window.history.replaceState(null, "", "#/home");
renderRoute();
