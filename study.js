"use strict";

const STORAGE_KEY = "ielts-wordbank-v1";
const INTERVALS = [0, 1, 3, 7, 14, 30];
const REVIEW_TARGET = 24;
const ACTIVITIES = ["review", "samples", "speaking"];
const $ = (id) => document.getElementById(id);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

const state = loadState();
const picks = { practice: {}, bank: {} };
let dayOverride = null;
let bankQuery = "";
let showRemoved = false;
let writingOpener;
let cheatSection = "work";
let customBack = "back-custom";

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    const days = saved.days || {};
    if (saved.sessionSteps !== ACTIVITIES.length) {
      // The old step 2 was the drill. Keep an in-progress Speaking step.
      for (const record of Object.values(days)) {
        if (record.run?.step === 2) record.run = null;
        if (record.run?.step === 3) record.run.step = 2;
        if (record.pausedSteps) {
          const speaking = record.pausedSteps[3];
          delete record.pausedSteps[2];
          delete record.pausedSteps[3];
          if (speaking) record.pausedSteps[2] = { ...speaking, step: 2 };
          if (!record.run && speaking) record.run = record.pausedSteps[2];
        }
      }
    }
    return {
      ...saved,
      prog: saved.prog || {},
      removed: Array.isArray(saved.removed) ? saved.removed : [],
      days,
      sessionSteps: ACTIVITIES.length,
    };
  } catch {
    return { prog: {}, removed: [], days: {}, sessionSteps: ACTIVITIES.length };
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    $("announcement").textContent = "Progress could not be saved to this browser.";
  }
}

function localDate(date = new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join("-");
}

function dueDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return localDate(date);
}

function currentDay() {
  const today = localDate();
  return STUDY_DAYS.findIndex((day) => day.date === today);
}

function viewedDay() {
  return dayOverride ?? currentDay();
}

function dayRecord() {
  return state.days[focus().progressKey] || {};
}

function updateDay(patch) {
  state.days[focus().progressKey] = { ...dayRecord(), ...patch };
  save();
}

function escapeHTML(value = "") {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

function highlighted(value) {
  return escapeHTML(value).replace(/\[\[(.*?)\]\]/g, "<mark>$1</mark>");
}

function formatDue(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(
    new Date(year, month - 1, day),
  );
}

function cardStatus(card) {
  const progress = state.prog[card.id];
  if (!progress) return "New card";
  return (
    "Box " +
    (progress.box + 1) +
    " · " +
    (progress.due <= localDate() ? "Due now" : "Next review " + formatDue(progress.due))
  );
}

function matchingCards({ task, criterion, categories } = {}, removed = false) {
  return STUDY_CARDS.filter(
    (card) =>
      (!task || card.tasks.includes(task)) &&
      (!criterion || card.criterion === criterion) &&
      (!categories || categories.includes(card.category)) &&
      state.removed.includes(card.id) === removed,
  );
}

function dueCount(task, criterion) {
  const today = localDate();
  return matchingCards({ task, criterion }).filter((card) => state.prog[card.id]?.due <= today).length;
}

function shuffle(cards, random = Math.random) {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

function balancedSample(cards, groups, limit) {
  const selected = new Set();
  const buckets = groups.map(([task, criterion]) => ({
    cards: cards.filter((card) => card.tasks.includes(task) && card.criterion === criterion),
    count: 0,
  }));
  while (selected.size < limit) {
    // A shared card counts toward coverage in both tasks.
    const next = buckets.reduce((least, bucket) => {
      if (bucket.cards.length && (!least || bucket.count < least.count)) return bucket;
      return least;
    }, null);
    if (!next) break;
    const card = next.cards[0];
    selected.add(card);
    for (const bucket of buckets) {
      const index = bucket.cards.indexOf(card);
      if (index === -1) continue;
      bucket.cards.splice(index, 1);
      bucket.count++;
    }
  }
  return [...selected];
}

function reviewable(selection = {}) {
  const cards = matchingCards(selection);
  const groups = Object.keys(TASKS).flatMap((task) =>
    Object.keys(GUIDANCE[task])
      .filter((criterion) => (!selection.task || selection.task === task) &&
        (!selection.criterion || selection.criterion === criterion))
      .map((criterion) => [task, criterion]),
  );
  const today = localDate();
  const due = shuffle(cards.filter((card) => state.prog[card.id]?.due <= today));
  const upcoming = cards.filter((card) => state.prog[card.id]?.due > today);
  const fresh = cards.filter((card) => !state.prog[card.id]);
  const studied = due.concat(shuffle(upcoming));
  const half = REVIEW_TARGET / 2;
  const oldCards = balancedSample(studied, groups, Math.max(half, REVIEW_TARGET - fresh.length));
  const newCards = balancedSample(shuffle(fresh), groups, Math.max(half, REVIEW_TARGET - studied.length));
  const opening = [];
  for (let i = 0; i < Math.max(oldCards.length, newCards.length); i++) {
    if (i < oldCards.length) opening.push(oldCards[i]);
    if (i < newCards.length) opening.push(newCards[i]);
  }
  const included = new Set(oldCards);
  return opening.concat(due.filter((card) => !included.has(card)));
}
function renderAnswer(card, alternate = "") {
  return `<div class="answer">
    ${card.meaning ? `<p>${escapeHTML(card.meaning)}${card.ipa ? " · " + escapeHTML(card.ipa) : ""}</p>` : ""}
    ${card.persian && !card.groups ? `<p class="persian" lang="fa" dir="rtl">${escapeHTML(card.persian)}</p>` : ""}
    ${card.example ? `<p class="example">${highlighted(card.example)}</p>` : ""}
    ${alternate ? `<p class="example">${highlighted(alternate)}</p>` : ""}
    ${card.note ? `<small>${escapeHTML(card.note)}</small>` : ""}
    ${card.groups ? card.groups.map((group) => `<div><h4>${escapeHTML(group.f)}</h4><ul>${group.items.map((item) => `<li>${highlighted(item)}</li>`).join("")}</ul></div>`).join("") : ""}
  </div>`;
}

function visibilityButton(card, removed = false) {
  return `<button type="button" class="text-btn" data-visibility="${card.id}" aria-label="${removed ? "Restore" : "Remove"} card: ${escapeHTML(card.title)}">${removed ? "Restore card" : "Remove card"}</button>`;
}

function renderBankResults() {
  const query = bankQuery.trim().toLowerCase();
  const cards = matchingCards(picks.bank, showRemoved)
    .filter(
      (card) =>
        !query ||
        [card.title, card.category, card.topic, card.meaning, card.persian, card.persianPrompt, card.example, card.prompt]
          .join(" ")
          .toLowerCase()
          .includes(query),
    )
    .sort((a, b) => Number(!!b.core) - Number(!!a.core));

  $("bank-count").textContent = cards.length === 1 ? "1 card" : cards.length + " cards";
  $("bank-list").innerHTML = cards.length
    ? cards
        .map(
          (card) => `<details>
    <summary>${escapeHTML(card.title)} <small>· ${cardStatus(card)}</small></summary>
    <div class="bank-body">
      ${card.persianPrompt || card.groups ? `<p lang="fa" dir="rtl">${escapeHTML(card.persianPrompt ?? card.persian)}</p>` : ""}
      ${renderAnswer(card, card.alternate)}
      ${visibilityButton(card, showRemoved)}
    </div>
  </details>`,
        )
        .join("")
    : `<p class="muted">${showRemoved ? "No removed cards match this selection." : "No cards match this search."}</p>`;
}

function cheatContent() {
  const selection = CHEAT_SECTIONS[cheatSection];
  const grouped = new Map();
  for (const card of matchingCards(selection)) {
    const category = card.category ?? (card.criterion === "grammar" ? "Sentence patterns" : "Cohesion techniques");
    if (!grouped.has(category)) grouped.set(category, []);
    grouped.get(category).push(card);
  }
  if (!grouped.size) return '<p class="muted">No cards are available in this section.</p>';

  const categories = selection.categories ?? [...grouped.keys()].sort();
  return `<div class="cheat-practice">${button("cheat-practice", "Practise these cards", "secondary")}</div>` +
    categories.filter((category) => grouped.has(category)).map((category, index) =>
      `<details class="cheat-group"${index === 0 ? " open" : ""}>
        <summary>${escapeHTML(category)}</summary>
        <dl>${grouped.get(category).map((card) => {
          const example = card.example ?? card.groups?.[0]?.items[0];
          const persian = card.persianPrompt ?? card.persian;
          return `<div><dt>${escapeHTML(card.title)}</dt><dd>
            ${card.meaning ? `<p>${escapeHTML(card.meaning)}</p>` : ""}
            ${example ? `<p class="cheat-example">${highlighted(example)}</p>` : ""}
            ${persian ? `<p lang="fa" dir="rtl">${escapeHTML(persian)}</p>` : ""}
            ${card.note ? `<small>${escapeHTML(card.note)}</small>` : ""}
          </dd></div>`;
        }).join("")}</dl>
      </details>`).join("");
}

function cheatSheet() {
  return `<section class="panel cheat-sheet" aria-labelledby="cheat-title">
    <h1 id="cheat-title">Cheat Sheet</h1>
    <nav class="cheat-nav" aria-label="Cheat sheet topics">
      ${Object.entries(CHEAT_SECTIONS).map(([id, { title }]) =>
        `<button type="button" data-cheat-section="${id}" aria-pressed="${id === cheatSection}">${title}</button>`).join("")}
    </nav>
    <div id="cheat-content">${cheatContent()}</div>
  </section>`;
}

function externalLink(url, label) {
  return `<a href="${escapeHTML(url)}" target="_blank" rel="noopener">${label} ↗</a>`;
}

function celebrateDay(anchor) {
  if (reduceMotion.matches || !anchor.animate) return;
  const rect = anchor.getBoundingClientRect();
  if (!rect.width) return;
  const layer = document.createElement("div");
  layer.className = "confetti";
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);
  const colors = ["#0a7279", "#3346c9", "#ffb199", "#7fdcd3", "#ffd166", "#aab5ff"];
  const animations = [];
  for (let i = 0; i < 18; i++) {
    const piece = document.createElement("i");
    const x = (i / 17 - 0.5) * 235;
    const y = 30 + Math.random() * 65;
    Object.assign(piece.style, {
      left: rect.x + rect.width / 2 + "px",
      top: rect.y + "px",
      background: colors[i % colors.length],
    });
    layer.append(piece);
    animations.push(
      piece.animate(
        [
          { transform: "translate(0, 0) scale(.9)", opacity: 1 },
          { transform: `translate(${x * 0.6}px, ${-y}px) rotate(${x}deg)`, opacity: 1, offset: 0.42 },
          { transform: `translate(${x}px, ${y}px) rotate(${x * 2}deg)`, opacity: 0 },
        ],
        { duration: 740 + Math.random() * 220, easing: "cubic-bezier(.23,1,.32,1)", fill: "forwards" },
      ).finished,
    );
  }
  Promise.allSettled(animations).then(() => layer.remove());
}
const iconPaths = {
  lexical: "M3 5h7l2 2 2-2h7v15h-7l-2 2-2-2H3z M12 7v15",
  grammar: "M4 5h16M4 10h12M4 15h6m4 3 2 2 4-5",
  cohesion: "m10 13 4-4m-6 2-2 2a3.5 3.5 0 0 0 5 5l2-2m-2-8 2-2a3.5 3.5 0 0 1 5 5l-2 2",
  rewrite: "M4 20l1-5L17 3l4 4L9 19z M14 6l4 4",
};
const icon = (name, size = 21) =>
  `<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPaths[name]}"/></svg>`;
const button = (id, text, cls = "link") => `<button data-go="${id}" class="${cls}">${text}</button>`;
const deck = `<div class="deck"><i></i><i></i><i>${icon("rewrite", 45)}</i></div>`;
const labels = ["Leitner flashcards", "Read two Writing examples", "Speaking practice"];
const nextLabels = ["Continue to Writing examples", "Continue to Speaking", "Finish session"];
const byId = new Map(STUDY_CARDS.map((x) => [x.id, x]));
const reviewQuestions = new Map();
let page = "home",
  custom = false,
  run = null;
let reviewOffset = 0;
const complete = (record) => ACTIVITIES.every((key) => record?.[key]);
const daysDone = () => STUDY_DAYS.filter((day) => complete(state.days[day.progressKey])).length;
const focus = () => STUDY_DAYS[viewedDay()];
const stepIndex = () => ACTIVITIES.findIndex((key) => !dayRecord()[key]);
const planLength = STUDY_DAYS.length;
const planDates = formatDue(PLAN_START) + " – " + formatDue(STUDY_DAYS.at(-1).date);

const speakingRotation = SPEAKING_TOPICS.map((topics, part) => {
  // A fixed shuffle keeps calendar days reproducible and uses every topic before repeating.
  let seed = 20261221 + part;
  return shuffle(topics.slice(), () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  });
});

function speakingPractice(date) {
  const dayNumber = (Date.parse(date) - Date.parse(PLAN_START)) / 86_400_000;
  const copyButton = (text, label, description) =>
    `<button type="button" data-copy-speaking="${escapeHTML(text)}" aria-label="${escapeHTML(description)}">${label}</button>`;
  const parts = speakingRotation.map((topics, part) => {
    const index = ((dayNumber % topics.length) + topics.length) % topics.length;
    const { title, questions, prompt, cues } = topics[index];
    const heading = `Part ${part + 1} · ${title}`;
    const lines = questions
      ? questions.map((question, i) => `${i + 1}. ${question}`)
      : [prompt, "", "You should say:", ...cues.map((cue) => `- ${cue}`)];
    const content = questions
      ? `<ol class="speaking-questions">${questions.map((question, i) =>
          `<li><div class="row"><span>${escapeHTML(question)}</span>${copyButton(question, "Copy", `Copy Part ${part + 1} question ${i + 1}`)}</div></li>`
        ).join("")}</ol>`
      : `<p class="speaking-prompt">${escapeHTML(prompt)}</p><p>You should say:</p>
         <ul>${cues.map((cue) => `<li>${escapeHTML(cue)}</li>`).join("")}</ul>`;
    return `<article class="speaking-part">
      <div class="row"><h3>${escapeHTML(heading)}</h3>
        ${copyButton([heading, "", ...lines].join("\n"), questions ? "Copy all" : "Copy cue card", `Copy all of Part ${part + 1}`)}
      </div>
      ${content}
    </article>`;
  });
  return `<section class="speaking-practice" aria-label="Speaking questions"><h2>Speaking questions</h2>${parts.join("")}</section>`;
}

function bar(label, n, max) {
  return `<div class="row progress"><span>${label}</span><span>${Math.round((n / max) * 100)}%</span></div>
 <div class="track" role="progressbar" aria-label="${label}" aria-valuenow="${n}" aria-valuemax="${max}"><i style="width:${(100 * n) / max}%"></i></div>`;
}

function home() {
  const links = '<div class="row below">' +
    button("custom", "Custom practice") +
    button("calendar", dayOverride === null ? "Practice calendar ↗" : "‹ Back to calendar") +
    "</div>";
  const day = focus();
  const completed = daysDone();
  if (!day) {
    const upcoming = localDate() < PLAN_START;
    return `<section class="panel"><div class="edition">${planDates}</div>
      <h1>${upcoming ? "Daily practice starts " + formatDue(PLAN_START) : "The practice plan has ended"}</h1>
      <p>${upcoming ? planLength + " daily sessions" : completed + " of " + planLength + " days complete. Open the calendar to revisit any session."}</p></section>` +
      links + `<div class="panel">${speakingPractice(localDate())}</div>`;
  }
  const step = stepIndex();
  const done = step === -1;
  const date = formatDue(day.date);
  const progress = bar(`Day ${viewedDay() + 1} of ${planLength} · ${completed} completed`, completed, planLength);
  const record = dayRecord();
  const reset = done || record.run || ACTIVITIES.some((key) => record[key])
    ? button("reset-day", "Reset day")
    : "";
  const activeStep = record.run?.step ?? step;
  const started = step > 0 || record.run;
  const info = activeStep === 0
    ? record.run ? `${record.run.queue.length} flashcards left` : `Leitner flashcards · ${dueCount()} due`
    : labels[activeStep];
  const title = `<div><div class="edition">${date} · ${TASKS[day.task].name}</div>
 <h1>${CRITERIA[day.criterion]}</h1><p>${info}</p></div>`;
  const start = button(
    "start",
    (started
      ? "Continue session"
      : viewedDay() === currentDay()
        ? "Start today’s session"
        : "Start session") + " &nbsp; →",
    "primary",
  );
  return (
    '<section class="panel">' +
    progress +
    (done
      ? "<h1>" +
        date +
        " complete</h1><p>" +
        (completed === planLength
          ? `All ${planLength} days complete!`
          : "You can revisit the examples anytime.") +
        "</p><br>" +
        '<div class="step-controls">' +
        button("start", record.run ? "Continue replay" : "Redo session", "primary") +
        button("recap", "Revisit materials", "secondary") + reset + "</div>"
      : '<div class="hero">' + title + deck + '</div><div class="step-controls">' + start + reset + "</div>") +
    "</section>" + links
  );
}
function reviewStats() {
  const active = STUDY_CARDS.filter((card) => !state.removed.includes(card.id));
  const boxes = INTERVALS.map((days, i) => {
    const count = active.filter((x) => state.prog[x.id]?.box === i).length;
    return (
      '<p class="row"><span>Box ' +
      (i + 1) +
      " · " +
      (days ? days + "d" : "again") +
      "</span><b>" +
      count +
      "</b></p>"
    );
  });
  return "<details><summary>Leitner progress</summary>" + boxes.join("") + "</details>";
}
function calendar() {
  const today = localDate();
  const days = STUDY_DAYS.map((day, i) => {
    const date = formatDue(day.date);
    if (day.date > today) return `<span>${date}</span>`;
    const done = complete(state.days[day.progressKey]);
    const isToday = day.date === today;
    return `<button data-day="${i}" aria-label="${date}, day ${i + 1}${done ? ", completed" : ""}" ${isToday ? 'aria-current="date"' : ""} class="${isToday ? "today" : done ? "done" : ""}">${done ? "✓ " : ""}${date}</button>`;
  });
  return (
    button("back-day", "‹ Back") +
    `<h2>Practice calendar</h2><p>${planDates}</p><div class="grid">` +
    days.join("") +
    "</div><p>" +
    daysDone() +
    " of " + planLength + " days complete</p>" +
    reviewStats()
  );
}
function library() {
  const bank = page === "bank",
    { task, criterion } = bank ? picks.bank : picks.practice;
  if (!task)
    return (
      button("back-day", "‹ Back") + "<h2>Choose a task</h2>" +
      (bank ? "" : button("all-topics", "Both tasks · All criteria <span>›</span>", "choice")) +
      Object.entries(TASKS)
        .map(([t, x]) => button(t, x.name + " · " + x.description + " <span>›</span>", "choice"))
        .join("")
    );
  if (!criterion)
    return (
      button("tasks", "‹ Back") +
      `<h2>${TASKS[task].name} scoring criteria</h2>` +
      Object.keys(GUIDANCE[task])
        .map((c) =>
          button(
            c,
            CRITERIA[c] + " <small>" + (bank ? "›" : dueCount(task, c) + " due ›") + "</small>",
            "choice",
          ),
        )
        .join("")
    );
  return (
    button("criteria", "‹ Back") +
    `<h2>${TASKS[task].name} · ${CRITERIA[criterion]}</h2>` +
    "<p>" +
    GUIDANCE[task][criterion] +
    "</p>" +
    `<div class="bank-tools"><input type="search" id="bank-search" placeholder="Search words, patterns or فارسی" aria-label="Search Word Bank" value="${escapeHTML(bankQuery)}">
 <label><input type="checkbox" id="show-removed" ${showRemoved ? "checked" : ""}> Show removed cards</label>
 <small id="bank-count" role="status"></small></div><div id="bank-list"></div>`
  );
}

function persist() {
  if (!custom) updateDay({ run });
  else save();
}
function begin(step, restart = false, selection = custom ? picks.practice : undefined) {
  reviewOffset = 0;
  const record = custom ? {} : dayRecord();
  step ??= custom ? 0 : record.run?.step ?? Math.max(0, stepIndex());
  const saved = record.run?.step === step ? record.run : record.pausedSteps?.[step];
  if (step === 0 && saved && !saved.deck) {
    // Expand older saved sessions while keeping the current card and ratings.
    const previous = new Set(record.reviewDeck ?? [...(saved.history ?? []), ...saved.queue]);
    const extra = reviewable().map((card) => card.id).filter((id) => !previous.has(id));
    saved.deck = [...previous, ...extra];
    saved.queue.push(...extra);
  }
  if (saved && !restart) run = saved;
  else {
    const deck = step === 0
      ? saved?.deck ?? reviewable(selection).map((card) => card.id)
      : [];
    run = {
      step,
      deck,
      queue: deck.slice(),
      repeated: [],
      promoted: saved?.promoted ?? [],
      count: 0,
      good: 0,
      back: false,
    };
  }
  const first = run.queue[0];
  run.queue = run.queue.filter((id) => byId.has(id) && !state.removed.includes(id));
  run.history = (run.history ?? []).filter((id) => byId.has(id) && !state.removed.includes(id));
  if (run.queue[0] !== first || !run.queue.length) {
    run.back = false;
    delete run.response;
  }
  page = "session";
  persist();
}
function previousStep() {
  updateDay({ pausedSteps: { ...dayRecord().pausedSteps, [run.step]: run } });
  begin(run.step - 1);
}
function advance() {
  const key = ACTIVITIES[run.step];
  if (!custom) {
    const record = dayRecord();
    const pausedSteps = { ...record.pausedSteps };
    delete pausedSteps[run.step];
    updateDay({
      [key]: true,
      run: null,
      pausedSteps,
      ...(run.step === 0 && !record.review ? { reviewed: run.count, remembered: run.good } : {}),
    });
    if (run.step < ACTIVITIES.length - 1) {
      begin(run.step + 1);
      return;
    }
  }
  page = "finished";
}
function finishPage() {
  const n = custom ? run.count : dayRecord().reviewed || 0;
  const good = custom ? run.good : dayRecord().remembered || 0;
  return (
    '<section class="panel center"><div class="edition" id="celebrate">✓ &nbsp; ' +
    (custom ? "Practice" : formatDue(focus().date)) +
    " complete</div><h1>Well done!</h1><p>" +
    n +
    " ratings · " +
    good +
    " remembered · " +
    (n - good) +
    " marked I don’t know</p><br>" +
    (custom ? "" : bar(`${daysDone()} of ${planLength} days complete`, daysDone(), planLength)) +
    '<div class="step-controls center">' +
    button(custom ? customBack : "back-day", "‹ Back") +
    (custom ? "" : button("redo", "Redo last step", "secondary")) +
    button("home", "Finish", "primary") + "</div>" +
    "</section>"
  );
}
function plainExample(text = "") {
  return text.replace(/\[\[(.*?)\]\]/g, "$1");
}

function answerKey(text) {
  return text.trim().toLowerCase().replace(/[‘’]/g, "'").replace(/[.!?,;]+$/, "");
}

function questionFor(card) {
  if (reviewQuestions.has(card.id)) return reviewQuestions.get(card.id);
  const exampleFor = (entry) => entry.example ?? entry.groups?.[0]?.items[0] ?? "";
  const isSentence = (entry) => Boolean(entry.persianPrompt || entry.groups);
  const example = exampleFor(card);
  const marks = [...example.matchAll(/\[\[(.*?)\]\]/g)];
  const [mark] = marks;
  const words = /[a-z]+(?:[-’'][a-z]+)*/gi;
  if (marks.length === 1 && mark[1].match(words)?.[0] === mark[1]) {
    const before = example.slice(0, mark.index);
    const after = example.slice(mark.index + mark[0].length);
    const shown = (before + " " + after).match(words) ?? [];
    if (!shown.some((word) => answerKey(word) === answerKey(mark[1]))) {
      const question = { answer: mark[1], before, after };
      reviewQuestions.set(card.id, question);
      return question;
    }
  }

  const sentence = isSentence(card);
  const optionText = (entry) => sentence ? plainExample(exampleFor(entry)) : entry.title;
  const answer = optionText(card);
  const options = [answer];
  const used = new Set([answer, plainExample(card.alternate),
    ...(card.groups ?? []).flatMap((group) => group.items.map(plainExample))].map(answerKey));
  const prompt = card.persianPrompt ?? card.persian;
  const relatedness = (entry) => Number(entry.criterion === card.criterion)
    + Number(entry.tasks.some((task) => card.tasks.includes(task)));
  const peers = STUDY_CARDS.filter((entry) => isSentence(entry) === sentence
    && (entry.persianPrompt ?? entry.persian) !== prompt
    && (sentence || entry.category !== card.category));
  for (const entry of shuffle(peers).sort((a, b) => relatedness(b) - relatedness(a))) {
    const option = optionText(entry);
    const key = answerKey(option);
    if (!key || used.has(key)) continue;
    used.add(key);
    options.push(option);
    if (options.length === 3) break;
  }
  const question = answer && options.length === 3 ? { answer, options: shuffle(options), sentence } : null;
  reviewQuestions.set(card.id, question);
  return question;
}

function renderQuestion(question, instruction) {
  const reveal = button("flip", "Show answer");
  if (!question) return `<p class="flashcard-instruction">Say it in English. ${escapeHTML(instruction)}</p>${reveal}`;
  if (question.options) {
    const label = question.sentence ? "Choose the matching English sentence." : "Choose the matching English expression.";
    return `<form id="flashcard-question" aria-labelledby="question-label">
      <p class="flashcard-instruction" id="question-label">${label}</p>
      <div class="quiz-options">${question.options.map((option) =>
        `<button type="submit" class="choice" name="choice" value="${escapeHTML(option)}">${escapeHTML(option)}</button>`,
      ).join("")}</div>
    </form>${reveal}`;
  }
  return `<form id="flashcard-question" aria-labelledby="question-label">
    <p class="flashcard-instruction" id="question-label">Fill the blank with one word.</p>
    <p class="quiz-sentence" id="quiz-sentence">${escapeHTML(question.before)}<span class="sr-only">blank</span><span aria-hidden="true" class="quiz-blank">____</span>${escapeHTML(question.after)}</p>
    <div class="quiz-entry">
      <input type="text" name="word" aria-label="Missing word" aria-describedby="quiz-sentence" autocomplete="off" autocapitalize="none" spellcheck="false" required>
      <button type="submit" class="primary">Check answer</button>
    </div>
  </form>${reveal}`;
}

function isRetry() {
  return run.repeated.includes(run.queue[0]);
}

function finishCard(correct) {
  if (reviewOffset || !run.back || isRetry() !== (correct === undefined)) return;
  const id = run.queue.shift();
  run.history.push(id);
  if (correct === undefined) run.retryCount = (run.retryCount ?? 0) + 1;
  else {
    const promoted = run.promoted ?? [];
    const upcoming = state.prog[id]?.due > localDate();
    if (!correct || (!upcoming && !promoted.includes(id))) {
      const box = correct ? Math.min((state.prog[id]?.box ?? 0) + 1, INTERVALS.length - 1) : 0;
      state.prog[id] = { box, due: dueDate(correct ? INTERVALS[box] : 1) };
      run.promoted = correct ? [...promoted, id] : promoted.filter((card) => card !== id);
    }
    run.count++;
    if (correct) run.good++;
    else {
      run.repeated.push(id);
      run.queue.push(id);
    }
  }
  delete run.response;
  run.back = false;
  persist();
  if (!run.queue.length) advance();
}
function review() {
  const past = reviewOffset > 0;
  const x = byId.get(past ? run.history.at(-reviewOffset) : run.queue[0]);
  if (!x)
    return (
      '<section class="panel"><h2>No flashcards left</h2><br>' +
      '<div class="step-controls">' + stepControls() +
      (custom ? button(customBack, "‹ Back", "primary")
        : button("back-day", "‹ Back") + button("next", nextLabels[0], "primary")) +
      "</div></section>"
    );
  const taskLabel = x.tasks.length > 1 ? "Task 1 &amp; Task 2" : TASKS[x.tasks[0]].name;
  const prompt = `<div class="edition flashcard-category">${icon(x.groups ? "rewrite" : x.criterion, 18)}
    <span>${escapeHTML(CRITERIA[x.criterion])} · ${taskLabel}</span></div>
    <h2 class="flashcard-prompt" lang="fa" dir="rtl">${escapeHTML(x.persianPrompt ?? x.persian)}</h2>`;
  const instruction = x.grammarCue ?? (x.groups || x.persianPrompt
    ? "Then try a different sentence structure."
    : "Try another word or phrase with the same meaning.");
  const followUp = x.groups
    ? "Pick one pattern and use it aloud to express a different idea."
    : "Use the pattern in the first example to say a new sentence aloud.";
  const answer =
    `<h3 class="flashcard-answer-title">${escapeHTML(x.groups ? "English examples" : x.title)}</h3>` +
    renderAnswer({ ...x, note: null, ipa: null, persian: null }, x.alternate) +
    (x.criterion === "grammar" ? `<p class="flashcard-instruction">${followUp}</p>` : "") +
    "<details><summary>More details</summary>" +
    renderAnswer({ meaning: x.ipa, note: x.note, persian: x.persianPrompt ? x.persian : null }) +
    "<p><small>" +
    cardStatus(x) +
    "</small></p>" +
    (past ? "" : visibilityButton(x)) +
    "</details>";
  const retry = !past && isRetry();
  const question = questionFor(x);
  const checked = !past && run.response !== undefined;
  const feedback = checked && question
    ? answerKey(run.response) === answerKey(question.answer)
      ? '<p class="quiz-feedback correct">Correct.</p>'
      : `<p class="quiz-feedback">Expected answer<br><strong>${escapeHTML(question.answer)}</strong></p>`
    : "";
  const controls = retry || checked
    ? button("continue-review", "Continue", "primary")
    : button("again", "I don’t know", "secondary") + button("good", "I know", "primary");
  const completed = run.count + (run.retryCount ?? 0);
  const total = completed + run.queue.length;
  return (
    '<section class="review" aria-label="Flashcards"><div class="row">' +
    button("home", "‹ Home") +
    "<span>" +
    (completed + 1 - reviewOffset) +
    " of " +
    total +
    "</span></div>" +
    '<progress aria-label="Cards reviewed" value="' +
    completed +
    '" max="' +
    total +
    '"></progress>' +
    '<div class="study-space ' +
    (run.back ? "back" : "") +
    '" aria-live="polite">' +
    prompt +
    (retry ? '<p class="retry-label">Same-day retry</p>' : "") +
    (past ? answer : run.back
      ? feedback + answer + '<div class="actions">' + controls + "</div>"
      : renderQuestion(question, instruction)) +
    '</div><div class="step-controls center">' +
    (reviewOffset < run.history.length ? button("previous-card", "‹ Previous card") : "") +
    (past
      ? button("next-card", "Next card →", "secondary")
      : (run.history.length ? "" : button(custom ? customBack : "back-day", "‹ Back")) +
        stepControls() +
        button("next", custom ? "End review" : "Skip to Writing examples →")) +
    "</div></section>"
  );
}
function openWritingSample(opener) {
  const index = Number(opener.dataset.writingSample);
  const [sample] = focus().writing[index];
  const isAnswer = opener.dataset.writingKind === "answer";
  const text = isAnswer ? sample.answerText : sample.questionText;
  const sourceLabel = isAnswer ? `Band ${sample.band} answer` : "Question";
  const label = isAnswer && text ? "Practice answer" : sourceLabel;
  const url = isAnswer ? sample.answer : sample.question;
  const isPDF = new URL(url).pathname.endsWith(".pdf");
  const frame = `<iframe title="${escapeHTML(`${sample.title} · ${sourceLabel}`)}" src="${escapeHTML(url)}"${isPDF ? "" : ' sandbox="allow-same-origin allow-scripts"'}${text ? ' loading="lazy"' : ""}></iframe>`;
  const image = !isAnswer && sample.questionImage
    ? `<img src="${escapeHTML(sample.questionImage)}" alt="${escapeHTML(sample.questionImageAlt)}">`
    : "";
  $("writing-kind").textContent = `Task ${index + 1} · ${label}`;
  $("writing-title").textContent = sample.title;
  $("writing-source").innerHTML =
    (sample.locator ? `<p>${escapeHTML(sample.locator)}</p>` : "") +
    externalLink(url, text && isAnswer ? `Open Band ${sample.band} source` : "Open source in new tab");
  $("writing-content").innerHTML = text
    ? `<div class="writing-text">${text.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("")}${image}</div>` +
      (isAnswer && sample.answerEmbed
        ? `<details><summary>View published Band ${sample.band} answer</summary><p>Find Question Paper 7 on the source page.</p>${frame}</details>`
        : "")
    : frame;
  writingOpener = opener;
  $("writing-dialog").showModal();
}
function material(i) {
  const day = focus();
  if (i === 1)
    return day.writing
      .map(
        (
          [m, f],
          j,
        ) => `<article><b>Task ${j + 1} · Band ${m.band} · ${escapeHTML(m.title)}</b><p>${escapeHTML(f)}</p>
 <div class="links"><button type="button" data-writing-sample="${j}" data-writing-kind="question">Question</button>
 <button type="button" class="secondary" data-writing-sample="${j}" data-writing-kind="answer">Typed answer</button></div></article>`,
      )
      .join("");
  return (
    "<h2>" +
    escapeHTML(day.video.title) +
    "</h2><p>" +
    escapeHTML(day.listening) +
    "</p><br>" +
    externalLink(
      "https://www.youtube.com/watch?v=" + day.video.id + "&t=" + day.video.start + "s",
      "Watch Speaking example on YouTube",
    ) +
    speakingPractice(day.date)
  );
}
function stepControls() {
  if (custom) return "";
  return run.step > 0 ? button("previous", "‹ Previous step") : button("redo", "Redo review");
}
function session() {
  const i = run.step;
  if (!i) return review();
  return (
    button("home", "‹ Save & go home") +
    '<section class="panel session">' +
    bar("Step " + (i + 1) + " of " + ACTIVITIES.length + " · " + labels[i], i, ACTIVITIES.length) +
    material(i) +
    '<div class="step-controls">' + stepControls() +
    button("next", nextLabels[i], "primary") +
    "</div></section>"
  );
}
function render() {
  if (page === "session") return session();
  if (page === "finished") return finishPage();
  const bank = page === "bank";
  const cheat = page === "cheat-sheet";
  const header = `<header><button type="button" class="brand" data-go="home" aria-label="IELTS Writing home"><span class="logo" aria-hidden="true">${icon("lexical", 24)}</span>IELTS Writing</button><nav class="main-nav" aria-label="Main navigation"><button data-go="home" aria-pressed="${!bank && !cheat}">Practice</button><button data-go="bank" aria-pressed="${bank}">Word Bank</button><button data-go="cheat-sheet" aria-pressed="${cheat}">Cheat Sheet</button></nav></header>`;
  if (page === "home") return header + home();
  if (cheat) return header + cheatSheet();
  const recap = () =>
    button("back-day", "‹ Back") + "<h2>" +
    formatDue(focus().date) +
    "</h2>" +
    [1, 2]
      .map((i) => "<details><summary>" + labels[i] + "</summary>" + material(i) + "</details>")
      .join("");
  return (
    header +
    '<section class="panel">' +
    (page === "calendar" ? calendar() : page === "recap" ? recap() : library()) +
    "</section>"
  );
}
function paint() {
  document.body.classList.toggle(
    "reviewing",
    page === "session" && !run.step && !!run.queue.length,
  );
  $("stage").innerHTML = render();
  if ($("bank-list")) renderBankResults();
  $("stage").focus({ preventScroll: true });
  window.scrollTo(0, 0);
  if (page === "finished" && !custom) celebrateDay($("celebrate"));
}
function act(id, response) {
  const pick = page === "bank" ? picks.bank : picks.practice;
  if (["home", "back-day", "back-custom", "bank", "cheat-sheet", "custom", "calendar", "recap"].includes(id)) {
    if (id === "home") dayOverride = null;
    if (id === "recap") dayOverride = viewedDay();
    if (id === "custom") {
      picks.practice = {};
      customBack = "back-custom";
    }
    if (id === "back-custom") picks.practice.criterion = null;
    page = id === "back-day" ? "home" : id === "back-custom" ? "custom" : id;
  } else if (id === "start") {
    if (!focus()) return;
    dayOverride = viewedDay();
    custom = false;
    begin();
  } else if (id === "reset-day" && page === "home") {
    const day = focus();
    if (!day || !window.confirm(`Reset the ${formatDue(day.date)} session? The steps will start over. Your Leitner card history will be kept.`)) return;
    const draft = state.days[day.progressKey]?.draft;
    if (draft === undefined) delete state.days[day.progressKey];
    else state.days[day.progressKey] = { draft };
    save();
  } else if (id === "all-topics" && page === "custom") {
    picks.practice = {};
    custom = true;
    begin();
  } else if (id === "cheat-practice" && page === "cheat-sheet") {
    custom = true;
    customBack = "cheat-sheet";
    begin(0, false, CHEAT_SECTIONS[cheatSection]);
  } else if (id === "tasks") {
    pick.task = pick.criterion = null;
  } else if (id === "criteria") pick.criterion = null;
  else if (Object.hasOwn(TASKS, id)) pick.task = id;
  else if (pick.task && Object.hasOwn(GUIDANCE[pick.task], id)) {
    pick.criterion = id;
    bankQuery = "";
    showRemoved = false;
    if (page === "custom") {
      custom = true;
      begin();
    }
  } else if (id === "redo" && !custom && (page === "session" || page === "finished")) {
    begin(run.step, true);
  } else if (page === "session") {
    if (run.step === 0 && id === "previous-card" && reviewOffset < run.history.length) reviewOffset++;
    if (run.step === 0 && id === "next-card" && reviewOffset) reviewOffset--;
    if (id === "previous" && !custom && run.step > 0) previousStep();
    if (id === "next") advance();
    if (id === "flip" && run.step === 0 && run.queue.length && !reviewOffset && !run.back) {
      if (response !== undefined) run.response = response;
      run.back = true;
      persist();
    }
    if (id === "continue-review" && !reviewOffset && run.back) {
      if (isRetry()) finishCard();
      else if (run.response !== undefined) {
        const question = questionFor(byId.get(run.queue[0]));
        finishCard(answerKey(run.response) === answerKey(question.answer));
      }
    }
    if ((id === "good" || id === "again") && run.response === undefined) finishCard(id === "good");
  }
  paint();
}
async function copySpeaking(button) {
  const text = button.dataset.copySpeaking;
  const label = button.dataset.copyLabel ??= button.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Also support direct file access and browsers without the Clipboard API.
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.className = "sr-only";
    document.body.append(field);
    field.select();
    try {
      if (!document.execCommand("copy")) throw new Error("Clipboard unavailable");
    } catch {
      button.focus({ preventScroll: true });
      button.textContent = "Copy failed";
      $("announcement").textContent = "Could not copy. Select the speaking text to copy it manually.";
      setTimeout(() => { button.textContent = label; }, 1500);
      return;
    } finally {
      field.remove();
    }
    button.focus({ preventScroll: true });
  }
  button.textContent = "Copied";
  $("announcement").textContent = "Copied to clipboard.";
  setTimeout(() => { button.textContent = label; }, 1500);
}

document.addEventListener("click", (event) => {
  const topic = event.target.closest("[data-cheat-section]");
  if (topic) {
    cheatSection = topic.dataset.cheatSection;
    for (const option of document.querySelectorAll("[data-cheat-section]")) {
      option.setAttribute("aria-pressed", option === topic);
    }
    $("cheat-content").innerHTML = cheatContent();
    return;
  }
  const sample = event.target.closest("[data-writing-sample]");
  if (sample) {
    openWritingSample(sample);
    return;
  }
  const copy = event.target.closest("[data-copy-speaking]");
  if (copy) {
    copySpeaking(copy);
    return;
  }
  const el = event.target.closest("[data-go],[data-day],[data-visibility]");
  if (!el) return;
  const { visibility, day, go } = el.dataset;
  if (day !== undefined) {
    const index = Number(day);
    if (!STUDY_DAYS[index] || STUDY_DAYS[index].date > localDate()) return;
    dayOverride = index;
    page = "home";
    paint();
  } else if (visibility) {
    const restore = state.removed.includes(visibility);
    state.removed = restore
      ? state.removed.filter((id) => id !== visibility)
      : [...state.removed, visibility];
    if (page === "bank") {
      save();
      renderBankResults();
    } else {
      run.queue.shift();
      run.back = false;
      delete run.response;
      persist();
      paint();
    }
    $("announcement").textContent = restore ? "Card restored." : "Card removed. Restore it in the Word Bank.";
  } else act(go);
});
document.addEventListener("submit", (event) => {
  if (event.target.id !== "flashcard-question") return;
  event.preventDefault();
  const response = event.submitter?.name === "choice"
    ? event.submitter.value
    : event.target.elements.word?.value.trim();
  if (response) act("flip", response);
});
document.addEventListener("change", (e) => {
  if (e.target.id === "show-removed") {
    showRemoved = e.target.checked;
    renderBankResults();
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "bank-search") {
    bankQuery = e.target.value;
    renderBankResults();
  }
});
document.addEventListener("keydown", (e) => {
  if (reviewOffset || !document.body.classList.contains("reviewing") || e.repeat || e.isComposing || e.metaKey || e.ctrlKey || e.altKey)
    return;
  if (!run.back && [" ", "Enter"].includes(e.key) && !e.target.closest("button,input")) {
    e.preventDefault();
    act("flip");
  } else if (run.back && run.response === undefined && !isRetry() && ["a", "g", "ArrowLeft", "ArrowRight"].includes(e.key))
    act(["a", "ArrowLeft"].includes(e.key) ? "again" : "good");
});
$("writing-dialog").addEventListener("close", () => {
  $("writing-content").replaceChildren();
  writingOpener?.focus({ preventScroll: true });
  writingOpener = null;
});
let touch;
document.addEventListener("touchstart", (e) => {
  touch = e.target.closest(".back") && run.response === undefined && !isRetry() && !e.target.closest("button,details") ? e.touches[0] : null;
});
document.addEventListener("touchend", (e) => {
  if (!touch || !document.body.classList.contains("reviewing")) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  touch = null;
  if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy)) act(dx > 0 ? "good" : "again");
});
let today = localDate();
setInterval(() => {
  const date = localDate();
  if (today !== date) {
    today = date;
    if (page === "home" || page === "calendar") return paint();
  }
}, 60_000);
paint();
