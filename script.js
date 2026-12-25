const careers = [
  {
    title: "UX / UI Designer", category: "Design", icon: "🎨",
    level: "Beginner friendly",
    description: "Design digital products that feel clear, useful, and enjoyable.",
    skills: ["Visual design", "User research", "Prototyping"],
    details: "UX / UI designers learn what people need and shape websites or apps to be easy to use. They sketch ideas, test prototypes, and work with product teams."
  },
  {
    title: "Software Developer", category: "Technology", icon: "💻",
    level: "Beginner friendly",
    description: "Build websites, apps, and tools that solve real problems.",
    skills: ["Programming", "Problem solving", "Teamwork"],
    details: "Software developers plan, write, and improve code. They often work with designers and other developers to create useful digital products."
  },
  {
    title: "Data Analyst", category: "Technology", icon: "📊",
    level: "Beginner friendly",
    description: "Turn information into insights that help teams make decisions.",
    skills: ["Spreadsheets", "SQL", "Communication"],
    details: "Data analysts organize information, look for patterns, and explain what their findings mean."
  },
  {
    title: "Healthcare Professional", category: "Healthcare", icon: "🩺",
    level: "Some experience",
    description: "Support people’s health through care, research, or health technology.",
    skills: ["Empathy", "Science", "Communication"],
    details: "Healthcare offers many paths, from patient-facing roles to research and health technology. Training requirements vary by role and location."
  },
  {
    title: "Sustainability Specialist", category: "Environment", icon: "🌱",
    level: "Beginner friendly",
    description: "Help organisations reduce their impact and build a sustainable future.",
    skills: ["Research", "Data literacy", "Collaboration"],
    details: "Sustainability specialists study environmental impacts and help teams make practical improvements."
  },
  {
    title: "Financial Analyst", category: "Finance", icon: "📈",
    level: "Some experience",
    description: "Study financial information and help organisations plan ahead.",
    skills: ["Spreadsheets", "Analysis", "Communication"],
    details: "Financial analysts use research and data to help people understand budgets, investments, and business performance."
  },
  {
    title: "Learning Designer", category: "Education", icon: "📚",
    level: "Beginner friendly",
    description: "Create engaging learning experiences for students and teams.",
    skills: ["Communication", "Content design", "Research"],
    details: "Learning designers plan lessons, courses, or digital materials that help people learn."
  },
  {
    title: "Product Manager", category: "Technology", icon: "🧭",
    level: "Some experience",
    description: "Help teams decide what to build and why it matters to users.",
    skills: ["Communication", "Research", "Planning"],
    details: "Product managers connect user needs, business goals, and the work of design and engineering teams."
  },
  {
    title: "Cybersecurity Analyst", category: "Technology", icon: "🔐",
    level: "Some experience",
    description: "Help protect computer systems and information from online threats.",
    skills: ["Networking", "Attention to detail", "Problem solving"],
    details: "Cybersecurity analysts monitor systems, investigate risks, and help organisations keep information secure."
  }
];

const opportunities = [
  {
    title: "Design exploration internship", organisation: "Brightside Studio",
    icon: "✏️", type: "Internship", location: "Remote", area: "Design",
    description: "A sample learning-focused placement for curious beginners.",
    deadline: "Example deadline: 30 June"
  },
  {
    title: "Junior web developer", organisation: "Northstar Labs",
    icon: "🧩", type: "Entry-level job", location: "Hybrid", area: "Technology",
    description: "A sample role for someone building their first web projects.",
    deadline: "Example deadline: 12 July"
  },
  {
    title: "Community health event", organisation: "Wellbeing Collective",
    icon: "🩺", type: "Event", location: "On-site", area: "Healthcare",
    description: "A sample event to explore community health careers.",
    deadline: "Example date: 20 July"
  },
  {
    title: "Green skills apprenticeship", organisation: "Future Earth Works",
    icon: "🌿", type: "Apprenticeship", location: "Hybrid", area: "Environment",
    description: "A sample hands-on route into sustainability work.",
    deadline: "Example deadline: 1 August"
  },
  {
    title: "Student learning bursary", organisation: "Open Learning Fund",
    icon: "📖", type: "Scholarship", location: "Remote", area: "Education",
    description: "A sample award to support learning materials and courses.",
    deadline: "Example deadline: 15 August"
  },
  {
    title: "Data insights starter role", organisation: "Cedar Research",
    icon: "📊", type: "Entry-level job", location: "Remote", area: "Finance",
    description: "A sample role supporting research and data projects.",
    deadline: "Example deadline: 5 September"
  }
];

const roadmaps = {
  "UX / UI Designer": [
    {
      title: "Notice design around you", time: "1–2 hours",
      description: "Learn basic layout, contrast, and visual hierarchy.",
      url: "https://www.figma.com/resource-library/what-is-ui-design/"
    },
    {
      title: "Explore user experience", time: "2–3 hours",
      description: "Practice noticing what makes an app easy to use.",
      url: "https://www.nngroup.com/articles/definition-user-experience/"
    },
    {
      title: "Try a wireframe", time: "2–4 hours",
      description: "Sketch a simple screen before adding visual polish.",
      url: "https://www.figma.com/resource-library/what-is-wireframing/"
    },
    {
      title: "Make a small portfolio project", time: "1–2 weeks",
      description: "Show your thinking, choices, and what you learned.",
      url: "https://www.figma.com/resource-library/design-portfolio/"
    }
  ],
  "Software Developer": [
    {
      title: "Learn programming basics", time: "1–2 weeks",
      description: "Start with variables, conditions, and small experiments.",
      url: "https://developer.mozilla.org/en-US/docs/Learn"
    },
    {
      title: "Build a simple webpage", time: "2–4 hours",
      description: "Practice HTML structure and CSS styling.",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development"
    },
    {
      title: "Add simple interactions", time: "1–2 weeks",
      description: "Use JavaScript to make buttons and forms respond.",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
    },
    {
      title: "Share a small project", time: "1–2 weeks",
      description: "Describe what it does and how you solved a problem.",
      url: "https://github.com/skills"
    }
  ],
  "Data Analyst": [
    {
      title: "Get comfortable with spreadsheets", time: "2–4 hours",
      description: "Sort, filter, and summarize a small dataset.",
      url: "https://support.microsoft.com/en-us/excel"
    },
    {
      title: "Ask questions of data", time: "1–2 hours",
      description: "Look for patterns and check your assumptions.",
      url: "https://www.khanacademy.org/math/statistics-probability"
    },
    {
      title: "Try basic SQL", time: "1–2 weeks",
      description: "Learn how to find and group information in tables.",
      url: "https://sqlbolt.com/"
    },
    {
      title: "Explain one insight", time: "2–3 hours",
      description: "Create a simple chart and describe what it shows.",
      url: "https://www.khanacademy.org/math/statistics-probability"
    }
  ]
};

const defaultState = {
  profile: {
    name: "",
    study: "High school",
    interest: "Still exploring",
    goal: "UX / UI Designer",
    workPreference: "Open to anything"
  },
  savedCareers: [],
  savedOpportunities: [],
  completedSteps: {}
};

let state;

try {
  const stored = JSON.parse(localStorage.getItem("pathpilot-data"));
  state = {
    ...defaultState,
    ...stored,
    profile: { ...defaultState.profile, ...(stored?.profile || {}) },
    savedCareers: stored?.savedCareers || [],
    savedOpportunities: stored?.savedOpportunities || [],
    completedSteps: stored?.completedSteps || {}
  };
} catch {
  state = { ...defaultState };
}

function saveState() {
  localStorage.setItem("pathpilot-data", JSON.stringify(state));
}

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function openPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === pageId);
  });

  document.querySelectorAll(".nav-button").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageId);
  });

  const names = {
    home: "Overview",
    careers: "Career explorer",
    roadmap: "Skill roadmap",
    opportunities: "Opportunities",
    profile: "My profile"
  };

  document.getElementById("pageName").textContent = names[pageId] || "Overview";
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-button").forEach(button => {
  button.addEventListener("click", () => openPage(button.dataset.page));
});

document.querySelectorAll("[data-open-page]").forEach(button => {
  button.addEventListener("click", () => openPage(button.dataset.openPage));
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

function renderCareers() {
  const search = document.getElementById("careerSearch").value.toLowerCase();
  const category = document.getElementById("careerCategory").value;
  const level = document.getElementById("careerLevel").value;

  const filtered = careers.filter(career => {
    const text = `${career.title} ${career.category} ${career.description} ${career.skills.join(" ")}`.toLowerCase();
    return (category === "all" || career.category === category)
      && (level === "all" || career.level === level)
      && text.includes(search);
  });

  const container = document.getElementById("careerCards");

  if (!filtered.length) {
    container.innerHTML = '<div class="empty-state">No careers match those filters. Try another search.</div>';
    return;
  }

  container.innerHTML = filtered.map(career => {
    const saved = state.savedCareers.includes(career.title);

    return `
      <article class="career-card">
        <div class="card-top">
          <div class="card-icon">${career.icon}</div>
          <button class="save-button ${saved ? "saved" : ""}"
            data-save-career="${escapeHTML(career.title)}"
            aria-label="${saved ? "Unsave" : "Save"} ${escapeHTML(career.title)}">
            ${saved ? "★" : "☆"}
          </button>
        </div>
        <h3>${escapeHTML(career.title)}</h3>
        <p>${escapeHTML(career.description)}</p>
        <div class="tag-row">
          ${career.skills.map(skill => `<span class="tag">${escapeHTML(skill)}</span>`).join("")}
        </div>
        <div class="card-footer">
          <span>${escapeHTML(career.category)} · ${escapeHTML(career.level)}</span>
          <button data-career-detail="${escapeHTML(career.title)}">Details →</button>
        </div>
      </article>
    `;
  }).join("");

  document.querySelectorAll("[data-save-career]").forEach(button => {
    button.addEventListener("click", () => {
      const title = button.dataset.saveCareer;

      if (state.savedCareers.includes(title)) {
        state.savedCareers = state.savedCareers.filter(item => item !== title);
      } else {
        state.savedCareers.push(title);
      }

      saveState();
      renderCareers();
      renderStats();
      showToast("Your saved careers are updated");
    });
  });

  document.querySelectorAll("[data-career-detail]").forEach(button => {
    button.addEventListener("click", () => showCareerDetails(button.dataset.careerDetail));
  });
}

function showCareerDetails(title) {
  const career = careers.find(item => item.title === title);
  const container = document.getElementById("careerCards");

  container.innerHTML = `
    <article class="panel" style="grid-column:1/-1">
      <button class="text-button" id="backToCareers">← Back to careers</button>
      <div class="card-top" style="justify-content:flex-start;gap:14px;margin:18px 0">
        <div class="card-icon">${career.icon}</div>
        <div>
          <span class="pill">${escapeHTML(career.category)} · ${escapeHTML(career.level)}</span>
          <h2 style="margin:6px 0 0">${escapeHTML(career.title)}</h2>
        </div>
      </div>
      <p class="body-copy">${escapeHTML(career.details)}</p>
      <h3>Skills you might build</h3>
      <div class="tag-row">${career.skills.map(skill => `<span class="tag">${escapeHTML(skill)}</span>`).join("")}</div>
      <p class="body-copy">Training and qualifications vary by role and location. A teacher, advisor, or someone working in this field may help you explore your options.</p>
      <button class="primary-button" id="saveCareerDetail">
        ${state.savedCareers.includes(title) ? "★ Saved" : "☆ Save this career"}
      </button>
      <button class="secondary-button" id="careerRoadmap">Explore a skill roadmap</button>
    </article>
  `;

  document.getElementById("backToCareers").addEventListener("click", renderCareers);

  document.getElementById("saveCareerDetail").addEventListener("click", () => {
    if (state.savedCareers.includes(title)) {
      state.savedCareers = state.savedCareers.filter(item => item !== title);
    } else {
      state.savedCareers.push(title);
    }

    saveState();
    renderStats();
    showCareerDetails(title);
  });

  document.getElementById("careerRoadmap").addEventListener("click", () => {
    const goal = roadmaps[title] ? title : "UX / UI Designer";
    document.getElementById("goalSelect").value = goal;
    state.profile.goal = goal;
    saveState();
    renderRoadmap();
    openPage("roadmap");
  });
}

function renderOpportunities() {
  const search = document.getElementById("opportunitySearch").value.toLowerCase();
  const type = document.getElementById("opportunityType").value;
  const location = document.getElementById("opportunityLocation").value;

  const filtered = opportunities.filter(item => {
    const text = `${item.title} ${item.organisation} ${item.area} ${item.description}`.toLowerCase();
    return (type === "all" || item.type === type)
      && (location === "all" || item.location === location)
      && text.includes(search);
  });

  const container = document.getElementById("opportunityCards");

  if (!filtered.length) {
    container.innerHTML = '<div class="empty-state">No listings match those filters. Try another search.</div>';
    return;
  }

  container.innerHTML = filtered.map(item => {
    const saved = state.savedOpportunities.includes(item.title);

    return `
      <article class="opportunity-card">
        <div class="card-top">
          <div class="card-icon" style="background:var(--mint)">${item.icon}</div>
          <button class="save-button ${saved ? "saved" : ""}"
            data-save-opportunity="${escapeHTML(item.title)}"
            aria-label="Save ${escapeHTML(item.title)}">${saved ? "★" : "☆"}</button>
        </div>
        <p style="margin:12px 0 0"><span class="pill">${escapeHTML(item.type)}</span></p>
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <div class="tag-row">
          <span class="tag">${escapeHTML(item.organisation)}</span>
          <span class="tag">${escapeHTML(item.location)}</span>
          <span class="tag">${escapeHTML(item.area)}</span>
        </div>
        <div class="card-footer"><span>${escapeHTML(item.deadline)}</span><span>DEMO</span></div>
      </article>
    `;
  }).join("");

  document.querySelectorAll("[data-save-opportunity]").forEach(button => {
    button.addEventListener("click", () => {
      const title = button.dataset.saveOpportunity;

      if (state.savedOpportunities.includes(title)) {
        state.savedOpportunities = state.savedOpportunities.filter(item => item !== title);
      } else {
        state.savedOpportunities.push(title);
      }

      saveState();
      renderOpportunities();
      renderStats();
      showToast("Your saved opportunities are updated");
    });
  });
}

function renderRoadmap() {
  const goal = document.getElementById("goalSelect").value;
  const steps = roadmaps[goal];
  const completed = state.completedSteps[goal] || [];

  document.getElementById("roadmapTitle").textContent = `Your path to ${goal}`;
  document.getElementById("roadmapCount").textContent = `${completed.length} / ${steps.length} complete`;

  document.getElementById("roadmapSteps").innerHTML = steps.map((step, index) => {
    const isComplete = completed.includes(index);

    return `
      <div class="roadmap-step ${isComplete ? "complete" : ""}">
        <div class="step-number">${isComplete ? "✓" : index + 1}</div>
        <div class="step-content">
          <strong>${escapeHTML(step.title)}</strong>
          <p>${escapeHTML(step.description)} · ${escapeHTML(step.time)}</p>
          <a class="resource-link" href="${step.url}" target="_blank" rel="noopener noreferrer">Learning resource ↗</a>
        </div>
        <button class="step-button" data-step="${index}">${isComplete ? "Undo" : "Mark done"}</button>
      </div>
    `;
  }).join("");

  const percent = Math.round((completed.length / steps.length) * 100);
  document.getElementById("roadmapPercent").textContent = `${percent}%`;
  document.getElementById("roadmapProgressBar").style.width = `${percent}%`;
  document.getElementById("homeProgressText").textContent = `${completed.length} / ${steps.length} done`;
  document.getElementById("homeProgressBar").style.width = `${percent}%`;

  document.querySelectorAll("[data-step]").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.step);
      const current = state.completedSteps[goal] || [];

      state.completedSteps[goal] = current.includes(index)
        ? current.filter(item => item !== index)
        : [...current, index];

      saveState();
      renderRoadmap();
      renderHomeSteps();
      renderStats();
      showToast("Roadmap progress saved");
    });
  });
}

function renderHomeSteps() {
  const goal = state.profile.goal;
  const steps = roadmaps[goal] || roadmaps["UX / UI Designer"];
  const completed = state.completedSteps[goal] || [];

  document.getElementById("homeSteps").innerHTML = steps.slice(0, 3).map((step, index) => `
    <label class="learning-row">
      <input type="checkbox" data-home-step="${index}" ${completed.includes(index) ? "checked" : ""} />
      <div>
        <strong>${escapeHTML(step.title)}</strong>
        <small>${escapeHTML(step.time)} · ${escapeHTML(goal)}</small>
      </div>
    </label>
  `).join("");

  document.querySelectorAll("[data-home-step]").forEach(checkbox => {
    checkbox.addEventListener("change", () => {
      const index = Number(checkbox.dataset.homeStep);
      const current = state.completedSteps[goal] || [];

      state.completedSteps[goal] = checkbox.checked
        ? [...new Set([...current, index])]
        : current.filter(item => item !== index);

      saveState();
      renderHomeSteps();
      renderRoadmap();
      renderStats();
    });
  });
}

function renderHomeOpportunities() {
  document.getElementById("homeOpportunities").innerHTML = opportunities.slice(0, 4).map(item => `
    <div class="opportunity-row">
      <div class="org-icon">${item.icon}</div>
      <div>
        <strong>${escapeHTML(item.title)}</strong>
        <small>${escapeHTML(item.organisation)} · ${escapeHTML(item.type)}</small>
      </div>
      <span class="pill">Example</span>
    </div>
  `).join("");
}

function renderStats() {
  document.getElementById("savedCareerCount").textContent = state.savedCareers.length;
  document.getElementById("savedOpportunityCount").textContent = state.savedOpportunities.length;

  const totalCompleted = Object.values(state.completedSteps)
    .reduce((total, items) => total + items.length, 0);

  document.getElementById("completedSkillCount").textContent = totalCompleted;
}

function loadProfile() {
  document.getElementById("profileName").value = state.profile.name;
  document.getElementById("studyLevel").value = state.profile.study;
  document.getElementById("interest").value = state.profile.interest;
  document.getElementById("profileGoal").value = state.profile.goal;
  document.getElementById("workPreference").value = state.profile.workPreference;
  document.getElementById("goalSelect").value = state.profile.goal;
  document.getElementById("greetingName").textContent = state.profile.name || "Student";
  document.getElementById("avatar").textContent = (state.profile.name || "S").trim()[0].toUpperCase();
}

document.getElementById("saveProfile").addEventListener("click", () => {
  state.profile = {
    name: document.getElementById("profileName").value.trim(),
    study: document.getElementById("studyLevel").value,
    interest: document.getElementById("interest").value,
    goal: document.getElementById("profileGoal").value,
    workPreference: document.getElementById("workPreference").value
  };

  saveState();
  loadProfile();
  renderRoadmap();
  renderHomeSteps();
  showToast("Profile saved on this device");
});

document.getElementById("goalSelect").addEventListener("change", event => {
  state.profile.goal = event.target.value;
  saveState();
  renderRoadmap();
  renderHomeSteps();
});

document.getElementById("profileGoal").addEventListener("change", event => {
  document.getElementById("goalSelect").value = event.target.value;
});

document.querySelector("[data-featured-career]").addEventListener("click", () => {
  openPage("careers");
  showCareerDetails("UX / UI Designer");
});

["careerSearch", "careerCategory", "careerLevel"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderCareers);
});

["opportunitySearch", "opportunityType", "opportunityLocation"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderOpportunities);
});

loadProfile();
renderStats();
renderCareers();
renderOpportunities();
renderRoadmap();
renderHomeSteps();
renderHomeOpportunities();