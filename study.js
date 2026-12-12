"use strict";

const STORAGE_KEY = "ielts-wordbank-v1";
const INTERVALS = [0, 1, 3, 7, 14, 30];
const STUDY_MINUTES = 15;
const REVIEW_MINUTES = 4;
const MINUTE = 60_000;
const DAY = 86_400_000;
const ACTIVITIES = ["review", "samples", "drill", "speaking"];
const $ = id => document.getElementById(id);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const mouseGlass = matchMedia("(hover: hover) and (pointer: fine)");
const easeOut = "cubic-bezier(.23,1,.32,1)";
const glassSpring = "cubic-bezier(.2,1.25,.35,1)";

const state = loadState();
const picks = { practice: {}, bank: {} };
let section = "practice";
let dayOverride = null;
let round = null;
let bankQuery = "";
let showRemoved = false;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    return {
      ...saved,
      prog: saved.prog || {},
      removed: Array.isArray(saved.removed) ? saved.removed : [],
      days: saved.days || {}
    };
  } catch {
    return { prog: {}, removed: [], days: {} };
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
  const pad = value => String(value).padStart(2, "0");
  return [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join("-");
}

function dueDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return localDate(date);
}

function elapsedDays() {
  return state.started ? Math.max(0, (Date.parse(localDate()) - Date.parse(state.started)) / DAY) : 0;
}

function currentDay() {
  return Math.min(STUDY_DAYS.length - 1, elapsedDays());
}

function viewedDay() {
  return dayOverride ?? currentDay();
}

function dayRecord() {
  return state.days[viewedDay()] || {};
}

function updateDay(patch) {
  state.days[viewedDay()] = { ...dayRecord(), ...patch };
  save();
}

function criterionName(task, criterion) {
  return criterion === "task" ? CRITERIA.task[task] : CRITERIA[criterion];
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function highlighted(value) {
  return escapeHTML(value).replace(/\[\[(.*?)\]\]/g, "<mark>$1</mark>");
}

function clockText(ms) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

function sessionDeadline() {
  return state.session?.date === localDate() ? state.session.ends : null;
}

function reviewDeadline() {
  return sessionDeadline() !== null ? state.session.reviewEnds ?? null : null;
}

function formatDue(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(year, month - 1, day));
}

function cardStatus(card) {
  const progress = state.prog[card.id];
  if (!progress) return "New card";
  return "Box " + (progress.box + 1) + " · " + (progress.due <= localDate() ? "Due now" : "Next review " + formatDue(progress.due));
}

function matchingCards({ task, criterion }, removed = false) {
  return STUDY_CARDS.filter(card => card.tasks.includes(task) && (!criterion || card.criterion === criterion) && state.removed.includes(card.id) === removed);
}

function dueCount(task, criterion) {
  const today = localDate();
  return matchingCards({ task, criterion }).filter(card => state.prog[card.id]?.due <= today).length;
}

function reviewable(cards) {
  const today = localDate();
  return cards.filter(card => state.prog[card.id]?.due <= today)
    .sort((a, b) => state.prog[a.id].due.localeCompare(state.prog[b.id].due))
    .concat(cards.filter(card => !state.prog[card.id]).sort((a, b) => Number(!!b.core) - Number(!!a.core)));
}

function renderPicker() {
  const { task, criterion } = picks[section];
  const practice = section === "practice";
  const focus = STUDY_DAYS[viewedDay()];
  $("picker").innerHTML = `<div class="panel">
    <h2>${practice ? "Choose what to practise" : "Choose what to study"}</h2>
    ${practice ? `<div class="picker-today">
      <button type="button" class="text-btn" data-action="focus" aria-label="Use Day ${viewedDay() + 1} focus">Use Day ${viewedDay() + 1} focus</button>
      <small> · ${TASKS[focus.task].name} · ${criterionName(focus.task, focus.criterion)}</small>
    </div>` : ""}
    <div class="step">
      <h3 id="task-label">Choose a task</h3>
      <div class="choices" role="group" aria-labelledby="task-label">
        ${Object.entries(TASKS).map(([key, item]) => `<button type="button" class="choice" data-task="${key}" aria-pressed="${task === key}"><strong>${item.name}</strong><small>${item.description}${practice ? " · " + dueCount(key) + " due" : ""}</small></button>`).join("")}
      </div>
    </div>
    ${task ? `<div class="step">
      <h3 id="criterion-label">Choose a scoring criterion</h3>
      <div class="choices" role="group" aria-labelledby="criterion-label">
        ${Object.keys(CRITERIA).map(key => `<button type="button" class="choice" data-criterion="${key}" aria-pressed="${criterion === key}"><strong>${criterionName(task, key)}</strong>${practice ? "<small>" + dueCount(task, key) + " due</small>" : ""}</button>`).join("")}
      </div>
    </div>` : ""}
  </div>`;
}

function renderAnswer(card) {
  return `<div class="answer">
    ${card.meaning ? `<p>${escapeHTML(card.meaning)}${card.ipa ? " · " + escapeHTML(card.ipa) : ""}</p>` : ""}
    ${card.persian && !card.groups ? `<p class="persian" lang="fa" dir="rtl">${escapeHTML(card.persian)}</p>` : ""}
    ${card.example ? `<p class="example">${highlighted(card.example)}</p>` : ""}
    ${card.note ? `<small>${escapeHTML(card.note)}</small>` : ""}
    ${card.groups ? card.groups.map(group => `<div><h4>${escapeHTML(group.f)}</h4><ul>${group.items.map(item => `<li>${highlighted(item)}</li>`).join("")}</ul></div>`).join("") : ""}
  </div>`;
}

function visibilityButton(card, removed = false) {
  return `<button type="button" class="text-btn" data-visibility="${card.id}" aria-label="${removed ? "Restore" : "Remove"} card: ${escapeHTML(card.title)}">${removed ? "Restore card" : "Remove card"}</button>`;
}

function renderBankResults() {
  const query = bankQuery.trim().toLowerCase();
  const cards = matchingCards(picks.bank, showRemoved)
    .filter(card => !query || [card.title, card.topic, card.meaning, card.persian, card.example, card.prompt].join(" ").toLowerCase().includes(query))
    .sort((a, b) => Number(!!b.core) - Number(!!a.core));

  $("bank-count").textContent = cards.length === 1 ? "1 card" : cards.length + " cards";
  $("bank-list").innerHTML = cards.length ? cards.map(card => `<details>
    <summary>${escapeHTML(card.title)} <small>· ${cardStatus(card)}</small></summary>
    <div class="bank-body">
      ${card.groups ? `<p lang="fa" dir="rtl">${escapeHTML(card.persian)}</p>` : ""}
      ${renderAnswer(card)}
      ${visibilityButton(card, showRemoved)}
    </div>
  </details>`).join("") : `<p class="muted">${showRemoved ? "No removed cards match this selection." : "No cards match this search."}</p>`;
}

function renderSelection() {
  const { task, criterion } = picks[section];
  if (!criterion) {
    $("selection").innerHTML = "";
    return;
  }

  $("selection").innerHTML = `<div class="panel">
    <small>${TASKS[task].name}</small>
    <h2>${criterionName(task, criterion)}</h2>
    <p class="intro">${GUIDANCE[task][criterion]}</p>
    ${section === "bank" ? `<div class="bank-tools">
      <input type="search" id="bank-search" placeholder="Search words, patterns or فارسی" aria-label="Search this criterion" value="${escapeHTML(bankQuery)}">
      <label><input type="checkbox" id="show-removed" ${showRemoved ? "checked" : ""}> Show removed cards</label>
    </div>
    <small id="bank-count" role="status"></small>
    <div class="bank-list" id="bank-list"></div>` : '<div id="review"></div>'}
  </div>`;
  if (section === "bank") renderBankResults();
  else renderReview();
}

function renderReview() {
  if (!$("review")) return;
  const cards = matchingCards(picks.practice);
  const due = cards.filter(card => state.prog[card.id]?.due <= localDate()).length;
  const fresh = cards.filter(card => !state.prog[card.id]).length;
  const next = cards.map(card => state.prog[card.id]?.due).filter(date => date > localDate()).sort()[0];
  const current = round?.queue[0];
  const studyExpired = sessionDeadline() !== null && sessionDeadline() <= Date.now();
  const reviewExpired = reviewDeadline() !== null && reviewDeadline() <= Date.now();
  $("review").innerHTML = `<div class="due">
    <span><strong>${due}</strong> due</span>
    <span><strong>${fresh}</strong> new</span>
    ${next ? `<span>Next scheduled · ${formatDue(next)}</span>` : ""}
  </div>
  <details class="boxes">
    <summary>Leitner boxes</summary>
    <div class="box-grid">${INTERVALS.map((days, box) => `<div><strong>${cards.filter(card => state.prog[card.id]?.box === box).length}</strong><small>Box ${box + 1} · ${box ? days + "d" : "again"}</small></div>`).join("")}</div>
  </details>
  ${current ? `<article class="flashcard" data-face="${round.revealed ? "back" : "front"}">
    <span class="card-stamp again" aria-hidden="true">Again</span><span class="card-stamp good" aria-hidden="true">Got it</span>
    <header><small>${cardStatus(current)} <span id="review-clock"></span></small>${visibilityButton(current)}</header>
    <h3>${escapeHTML(current.title)}</h3>
    ${current.prompt ? `<p class="intro">${escapeHTML(current.prompt)}</p>` : ""}
    ${current.groups ? `<p class="intro" lang="fa" dir="rtl">${escapeHTML(current.persian)}</p>` : ""}
    ${round.revealed ? `${renderAnswer(current)}
      <div class="actions"><button type="button" class="btn" data-action="again">Again</button><button type="button" class="btn primary" data-action="good">Got it</button></div>`
      : '<div class="actions"><button type="button" class="btn primary" data-action="reveal">Show answer</button></div>'}
  </article>` : `<div class="actions">
    <button type="button" class="btn primary" data-action="review" ${studyExpired || reviewExpired || !due && !fresh ? "disabled" : ""}>${reviewDeadline() ? "Review selected cards" : "Start four-minute review"}</button>
    <small id="review-status">${studyExpired ? "Today’s 15-minute session has ended." :
      reviewExpired ? "Today’s four-minute review has ended." : !due && !fresh ? "You’re caught up for this selection." : "Due cards come first."}</small>
  </div>`}`;
  updateClocks();
}

function externalLink(url, label) {
  return `<a href="${escapeHTML(url)}" target="_blank" rel="noopener">${label} ↗</a>`;
}

function activity(kind, label, duration, content) {
  const checked = dayRecord()[kind] === true;
  return `<li>
    <label class="activity"><input type="checkbox" data-activity="${kind}" ${checked ? "checked" : ""}>
      <span>${label}</span><small>${duration} min</small>
    </label>
    <div class="activity-body">${content}</div>
  </li>`;
}

function renderPlan() {
  const plan = $("plan");
  plan.hidden = section !== "practice";
  if (plan.hidden) return;

  const slot = viewedDay();
  const day = STUDY_DAYS[slot];
  const selected = picks.practice.criterion;
  const courseEnded = elapsedDays() >= STUDY_DAYS.length;
  const videoUrl = "https://www.youtube.com/watch?v=" + day.video.id + "&t=" + day.video.start + "s";
  const samples = day.writing.map(([model, focus], i) => `<article class="sample">
    <strong>Task ${i + 1} · Band ${model.band} · ${escapeHTML(model.title)}</strong>
    ${model.source ? `<p><small>${escapeHTML(model.source)}</small></p>` : ""}
    <p>${escapeHTML(focus)}</p>
    <div class="links">${externalLink(model.question, "Question")}${externalLink(model.answer, "Candidate answer and examiner notes")}</div>
  </article>`).join("");
  const nextStep = !state.started
    ? '<button class="btn primary" type="button" data-action="start-plan">Start Day 1</button>'
    : '<button class="btn primary" type="button" data-action="focus">Choose this day’s task and criterion</button>';

  plan.innerHTML = `<div class="panel">
    <div class="panel-head">
      <div><h2>30-day plan</h2><p class="intro">Up to 15 minutes a day</p></div>
      <span id="session-clock" class="clock" role="timer"></span>
    </div>
    <div class="metrics">
      <div>
        <div class="progress-line"><label for="daily-progress">Day ${slot + 1} activities</label><span id="daily-value"></span></div>
        <progress id="daily-progress" class="sr-only" max="4" value="0"></progress>
        <div class="progress-track" aria-hidden="true"><span></span></div>
      </div>
      <div>
        <div class="progress-line"><label for="course-progress">Days completed</label><span id="course-value"></span></div>
        <progress id="course-progress" class="sr-only" max="${STUDY_DAYS.length}" value="0"></progress>
        <div class="progress-track" aria-hidden="true"><span></span></div>
      </div>
    </div>
    ${state.started ? `<div class="day-line">
      <label for="day-picker" class="muted">${courseEnded ? "Review the plan" : "Study day"}</label>
      <select id="day-picker">${STUDY_DAYS.map((_, i) => `<option value="${i}" ${i === slot ? "selected" : ""} ${i > currentDay() ? "disabled" : ""}>Day ${i + 1}${i === currentDay() && !courseEnded ? " · today" : ""}</option>`).join("")}</select>
    </div>` : ""}
    ${!state.started || !selected ? `<p class="intro">${state.started ? "Choose a task and criterion to open the daily activities." : "Each day includes flashcards, two scored Writing examples, a short drill and one Speaking clip."}</p>
      <div class="actions">${nextStep}</div>` : `
      <div class="actions"><button type="button" class="btn primary" id="timer-button" data-action="start-timer" ${courseEnded ? "hidden" : ""}>Start 15-minute timer</button></div>
      <ol class="checklist">
        ${activity("review", "Review flashcards", 4, `<p>Review due cards first. Today’s focus is ${TASKS[day.task].name} · ${criterionName(day.task, day.criterion)}.</p>
          <button type="button" class="btn" data-action="daily-review">Review this day’s focus</button>`)}
        ${activity("samples", "Read two Writing samples", 4, samples)}
        ${activity("drill", "Write a short response", 4, `<p id="drill-prompt"><strong>${TASKS[day.task].name} · ${criterionName(day.task, day.criterion)}.</strong> ${escapeHTML(day.drill)}</p>
          <textarea id="writing-draft" aria-label="Your draft" aria-describedby="drill-prompt" placeholder="Write your response here">${escapeHTML(dayRecord().draft)}</textarea>`)}
        ${activity("speaking", "Watch a Speaking example", 3, `<div class="clip"><strong>Band ${day.video.band || "7–8"} · ${day.video.title}</strong>
          <p>${escapeHTML(day.video.listening)} Watch up to three minutes.</p>
          <div class="links">${externalLink(videoUrl, "Watch on YouTube")}</div></div>`)}
      </ol>`}
  </div>`;
  updateProgress();
  updateClocks();
}

function updateProgress(celebrate = false) {
  if (!$("daily-progress")) return;
  const completed = ACTIVITIES.filter(kind => dayRecord()[kind]).length;
  const days = Object.values(state.days).filter(record => ACTIVITIES.every(kind => record[kind])).length;
  const newlyComplete = celebrate && $("daily-progress").value < ACTIVITIES.length && completed === ACTIVITIES.length;
  for (const [id, value] of [["daily-progress", completed], ["course-progress", days]]) {
    const progress = $(id);
    progress.value = value;
    progress.nextElementSibling.firstElementChild.style.transform = "scaleX(" + value / progress.max + ")";
  }
  $("daily-value").textContent = completed + " / " + ACTIVITIES.length;
  $("course-value").textContent = days + " / " + STUDY_DAYS.length;
  if (newlyComplete) celebrateDay($("daily-value"));
}

function updateClocks() {
  const now = Date.now();
  const limit = sessionDeadline();
  const expired = limit !== null && limit <= now;
  const reviewExpired = reviewDeadline() !== null && reviewDeadline() <= now;
  if ($("session-clock")) $("session-clock").textContent = limit === null ? "" : expired ? "Time’s up" : clockText(limit - now);
  if ($("timer-button") && limit !== null) {
    $("timer-button").disabled = true;
    $("timer-button").textContent = expired ? "Session ended" : "Timer running";
  }
  if (expired || reviewExpired) {
    for (const button of document.querySelectorAll('[data-action="review"], [data-action="daily-review"]')) button.disabled = true;
    if ($("review-status")) $("review-status").textContent = expired ? "Today’s 15-minute session has ended." : "Today’s four-minute review has ended.";
  }
  if (round?.queue.length && (round.ends <= now || expired)) {
    finishReview(true);
  } else if (round?.queue.length && $("review-clock")) {
    $("review-clock").textContent = " · " + clockText(round.ends - now) + " left";
  }
}

function selectFocus(task, criterion, focusTarget) {
  picks[section] = { task, criterion };
  if (section === "practice") round = null;
  else {
    bankQuery = "";
    showRemoved = false;
  }
  renderPicker();
  renderSelection();
  renderPlan();
  if (focusTarget) document.querySelector(focusTarget)?.focus({ preventScroll: true });
}

function startTimer() {
  if (!state.started || elapsedDays() >= STUDY_DAYS.length || sessionDeadline() !== null) return;
  state.session = { date: localDate(), ends: Date.now() + STUDY_MINUTES * MINUTE };
  if (round?.queue.length) round.ends = Math.min(round.ends, state.session.ends);
  save();
  updateClocks();
}

function startReview(pointer) {
  const limit = sessionDeadline();
  const now = Date.now();
  if ((limit !== null && limit <= now) || (reviewDeadline() !== null && reviewDeadline() <= now)) return;
  const queue = reviewable(matchingCards(picks.practice)).slice(0, 4);
  if (limit !== null && reviewDeadline() === null && queue.length) {
    state.session.reviewEnds = Math.min(now + REVIEW_MINUTES * MINUTE, limit);
    save();
  }
  round = {
    queue,
    reviewed: 0,
    revealed: false,
    repeated: new Set(),
    day: viewedDay(),
    ends: reviewDeadline() ?? Math.min(now + REVIEW_MINUTES * MINUTE, limit ?? Infinity)
  };
  if (!round.queue.length) finishReview(false);
  else {
    renderReview();
    if (pointer) enterCard(0);
    document.querySelector('[data-action="reveal"]')?.focus({ preventScroll: true });
  }
}

function finishReview(timedOut) {
  const reviewed = round.reviewed;
  const finished = round.day === viewedDay();
  round = null;
  if (state.started && finished && (!timedOut || reviewed > 0)) {
    updateDay({ review: true });
    if ($("plan").querySelector('[data-activity="review"]')) $("plan").querySelector('[data-activity="review"]').checked = true;
    updateProgress(true);
  }
  $("announcement").textContent = timedOut ? "Review time is up. Remaining cards stay due." : "Review complete.";
  renderReview();
}

function rateCard(correct, pointer = false) {
  if (!round?.revealed || Date.now() >= round.ends) return;
  const outgoing = pointer && !reduceMotion.matches ? captureCard() : null;
  const card = round.queue.shift();
  const newBox = correct ? Math.min((state.prog[card.id]?.box ?? 0) + 1, INTERVALS.length - 1) : 0;
  state.prog[card.id] = { box: newBox, due: dueDate(INTERVALS[newBox]) };
  round.reviewed++;
  if (!correct && !round.repeated.has(card.id)) {
    round.repeated.add(card.id);
    round.queue.push(card);
  }
  save();
  renderPicker();
  round.revealed = false;
  if (round.queue.length) {
    renderReview();
    document.querySelector('[data-action="reveal"]')?.focus({ preventScroll: true });
  } else {
    finishReview(false);
    document.querySelector('[data-action="review"]')?.focus({ preventScroll: true });
  }
  if (outgoing) {
    const direction = correct ? 1 : -1;
    leaveCard(outgoing, direction);
    enterCard(-direction);
  }
}

function revealCard(pointer) {
  if (!round || round.revealed || Date.now() >= round.ends) return;
  const activeRound = round;
  const card = document.querySelector(".flashcard");
  const flip = pointer && !reduceMotion.matches && card?.animate;
  round.revealed = true;

  function showAnswer() {
    if (round !== activeRound || !card?.isConnected) return;
    renderReview();
    document.querySelector('[data-action="good"]')?.focus({ preventScroll: true });
    if (flip) {
      document.querySelector(".flashcard")?.animate([
        { transform: "perspective(1400px) rotateY(-90deg)" },
        { transform: "perspective(1400px) rotateY(0)" }
      ], { duration: 230, easing: glassSpring });
    }
  }

  if (flip) {
    const outgoing = card.animate([
      { transform: getComputedStyle(card).transform },
      { transform: "perspective(1400px) rotateY(90deg)" }
    ], { duration: 115, easing: "ease-in-out", fill: "forwards" });
    outgoing.onfinish = showAnswer;
  } else {
    showAnswer();
  }
}

function enterCard(direction) {
  const card = document.querySelector(".flashcard:not(.card-exit)");
  if (reduceMotion.matches || !card?.animate) return;
  card.animate([
    { transform: `translate(${direction * 26}px, ${direction ? 0 : 10}px) scale(.95)`, opacity: 0 },
    { transform: "none", opacity: 1 }
  ], { duration: 300, easing: glassSpring });
}

function captureCard() {
  const card = document.querySelector(".flashcard:not(.card-exit)");
  if (!card?.animate) return null;
  const copy = card.cloneNode(true);
  copy.classList.add("card-exit");
  copy.querySelector("#review-clock")?.removeAttribute("id");
  return { copy, top: card.offsetTop, height: card.offsetHeight, transform: getComputedStyle(card).transform };
}

function leaveCard({ copy, top, height, transform }, direction) {
  const flight = document.createElement("div");
  flight.className = "card-flight";
  flight.inert = true;
  flight.setAttribute("aria-hidden", "true");
  flight.style.top = top + "px";
  flight.style.height = height + 12 + "px";
  flight.append(copy);
  $("review")?.append(flight);
  const animation = copy.animate([
    { transform, opacity: 1 },
    { transform: `translateX(${direction * 100}%) rotate(${direction * 12}deg)`, opacity: 0 }
  ], { duration: 215, easing: easeOut, fill: "forwards" });
  animation.onfinish = () => flight.remove();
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
    const x = (i / 17 - .5) * 235;
    const y = 30 + Math.random() * 65;
    Object.assign(piece.style, { left: rect.x + rect.width / 2 + "px", top: rect.y + "px", background: colors[i % colors.length] });
    layer.append(piece);
    animations.push(piece.animate([
      { transform: "translate(0, 0) scale(.9)", opacity: 1 },
      { transform: `translate(${x * .6}px, ${-y}px) rotate(${x}deg)`, opacity: 1, offset: .42 },
      { transform: `translate(${x}px, ${y}px) rotate(${x * 2}deg)`, opacity: 0 }
    ], { duration: 740 + Math.random() * 220, easing: easeOut, fill: "forwards" }).finished);
  }
  Promise.allSettled(animations).then(() => layer.remove());
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const { task, criterion, action, visibility } = button.dataset;
  if (button.dataset.section) {
    if (section === button.dataset.section) return;
    section = button.dataset.section;
    for (const tab of document.querySelectorAll(".main-nav button")) tab.setAttribute("aria-pressed", tab === button);
    $("main").dataset.section = section;
    renderPicker();
    renderSelection();
    renderPlan();
    if (event.detail && !reduceMotion.matches) {
      for (const panel of document.querySelectorAll("#main .panel")) {
        if (panel.offsetWidth) panel.animate?.([{ opacity: 0, transform: "translateY(9px)" }, { opacity: 1, transform: "none" }], { duration: 280, easing: easeOut });
      }
    }
  } else if (task) {
    selectFocus(task, picks[section].task === task ? picks[section].criterion : undefined, `[data-task="${task}"]`);
  } else if (criterion) {
    selectFocus(picks[section].task, criterion, `[data-criterion="${criterion}"]`);
  } else if (visibility) {
    const restore = state.removed.includes(visibility);
    state.removed = restore ? state.removed.filter(id => id !== visibility) : [...state.removed, visibility];
    save();
    if (section === "bank") {
      renderBankResults();
      $("show-removed").focus({ preventScroll: true });
    } else if (round) {
      round.queue = round.queue.filter(card => card.id !== visibility);
      round.revealed = false;
      renderPicker();
      if (round.queue.length) renderReview();
      else finishReview(round.reviewed === 0);
    }
    $("announcement").textContent = restore ? "Card restored." : "Card removed. Restore it in the Word Bank.";
  } else if (action === "start-plan") {
    state.started = localDate();
    save();
    renderPlan();
    $("plan").querySelector("button")?.focus({ preventScroll: true });
  } else if (action === "focus" || action === "daily-review") {
    const day = STUDY_DAYS[viewedDay()];
    selectFocus(day.task, day.criterion, `[data-criterion="${day.criterion}"]`);
    if (action === "daily-review") {
      startTimer();
      startReview(event.detail > 0);
      $("review").scrollIntoView({ block: "nearest" });
    }
  } else if (action === "start-timer") {
    startTimer();
  } else if (action === "review") {
    if (state.started) startTimer();
    startReview(event.detail > 0);
  } else if (action === "reveal") {
    revealCard(event.detail > 0);
  } else if (action === "again" || action === "good") {
    rateCard(action === "good", event.detail > 0);
  }
});

let litSurface;
let lightFrame;
document.addEventListener("pointermove", event => {
  if (event.pointerType !== "mouse" || !mouseGlass.matches) return;
  const surface = event.target.closest(".flashcard:not(.card-exit), .panel");
  if (surface !== litSurface) {
    litSurface?.removeAttribute("data-lit");
    litSurface = surface;
  }
  cancelAnimationFrame(lightFrame);
  if (!surface) return;
  lightFrame = requestAnimationFrame(() => {
    const rect = surface.getBoundingClientRect();
    if (!rect.width) return;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    surface.style.setProperty("--light-x", x + "px");
    surface.style.setProperty("--light-y", y + "px");
    if (surface.matches(".flashcard") && !reduceMotion.matches) {
      surface.style.setProperty("--tilt-x", (0.5 - y / rect.height) * 6 + "deg");
      surface.style.setProperty("--tilt-y", (x / rect.width - 0.5) * 8 + "deg");
    }
    surface.setAttribute("data-lit", "");
  });
}, { passive: true });

document.addEventListener("pointerout", event => {
  if (event.relatedTarget) return;
  cancelAnimationFrame(lightFrame);
  litSurface?.removeAttribute("data-lit");
  litSurface = null;
}, { passive: true });

let swipe;
document.addEventListener("pointerdown", event => {
  if (event.pointerType !== "touch" || !event.isPrimary || event.target.closest("button, a")) return;
  const card = event.target.closest('.flashcard[data-face="back"]');
  if (card) swipe = { card, id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, dragging: false };
});

document.addEventListener("pointermove", event => {
  if (!swipe || event.pointerId !== swipe.id) return;
  const dx = event.clientX - swipe.x;
  const dy = event.clientY - swipe.y;
  if (!swipe.dragging) {
    if (Math.abs(dy) > 12 && Math.abs(dy) >= Math.abs(dx)) swipe = null;
    if (!swipe || Math.abs(dx) < 12) return;
    swipe.dragging = true;
    swipe.card.setPointerCapture(event.pointerId);
    swipe.card.dataset.dragging = "";
  }
  swipe.dx = dx;
  if (!reduceMotion.matches) {
    swipe.card.style.transform = `translateX(${dx}px) rotate(${dx * .055}deg)`;
  }
  swipe.card.dataset.swipe = Math.abs(dx) < 36 ? "" : dx > 0 ? "good" : "again";
}, { passive: true });

function endSwipe(event) {
  if (!swipe || event.pointerId !== swipe.id) return;
  const { card, dx, dragging } = swipe;
  swipe = null;
  if (card.isConnected && dragging && event.type === "pointerup" && Math.abs(dx) >= 80) {
    rateCard(dx > 0, true);
  }
  delete card.dataset.dragging;
  delete card.dataset.swipe;
  card.style.transform = "";
}

document.addEventListener("pointerup", endSwipe);
document.addEventListener("pointercancel", endSwipe);

document.addEventListener("change", event => {
  const input = event.target;
  if (input.id === "show-removed") {
    showRemoved = input.checked;
    renderBankResults();
  } else if (input.id === "day-picker") {
    dayOverride = Number(input.value) === currentDay() ? null : Number(input.value);
    round = null;
    renderPicker();
    renderSelection();
    renderPlan();
    $("day-picker").focus({ preventScroll: true });
  } else if (input.dataset.activity) {
    updateDay({ [input.dataset.activity]: input.checked });
    updateProgress(true);
  }
});

document.addEventListener("input", event => {
  if (event.target.id === "bank-search") {
    bankQuery = event.target.value;
    renderBankResults();
  } else if (event.target.id === "writing-draft") {
    updateDay({ draft: event.target.value });
  }
});

renderPicker();
renderSelection();
renderPlan();

let lastDate = localDate();
setInterval(() => {
  if (lastDate !== localDate()) {
    lastDate = localDate();
    dayOverride = null;
    round = null;
    renderPicker();
    renderSelection();
    renderPlan();
  }
  updateClocks();
}, 1000);
