// File previews may disable persistent storage. Keep the app usable in memory.
const storage = (() => {
  try {
    return window.localStorage;
  } catch {
    const data = new Map();
    return {
      getItem: k => data.get(k) ?? null,
      setItem: (k,v) => data.set(k,v),
      removeItem(k) { data.delete(k); delete this[k]; }
    };
  }
})();
function imageUrl(id) {
  return './images/' + id + '.jpg';
}
const PAGE_SIZE = 12;
const $ = (s) => document.querySelector(s),
  dialog = $("dialog"),
  genre = $("#genre"),
  sort = $("#sort"),
  search = $("input");
for (const [id, key] of [
  ["genres", "filter"],
  ["searchBox", "search"],
  ["sorting", "sort"],
])
  $("#" + id).insertAdjacentHTML("afterbegin", icon(key));
for (const g of [...new Set(titles.map((t) => t.genre))].sort())
  genre.add(new Option(g, g));
let user = storage.noctaUser || "",
  page = 1,
  slide = 0,
  route,
  timer;
const key = () => "nocta:list:" + user,
  saved = () => JSON.parse(storage.getItem(key()) || "[]");
function mark(id, small = false) {
  const on = saved().includes(id),
    label = on ? "Remove from watchlist" : "Add to watchlist";
  return `<button class="${small ? "mark" : ""} ${on ? "on" : ""}" data-save="${id}" aria-label="${label} – ${titles[id].name}" aria-pressed="${on}">${icon("bookmark", on)}${small ? "" : on ? "In watchlist" : "Watchlist"}</button>`;
}
const meta = (t) =>
  `<div class="meta"><b>★ ${t.rating.toFixed(1)}</b><i></i>${t.year}<i></i>${t.type}<i></i>${t.genre}<i></i>${t.length}</div>`;
function hero() {
  let t = titles[[0, 1, 2][slide]],
    el = $("#hero");
  el.hidden = route !== "discover";
  el.style.backgroundImage = "url(" + imageUrl("hero"+slide) + ")";
  el.innerHTML = `<div class="tag">${icon("spark", true)} IN THE SPOTLIGHT</div><h1>${t.name}</h1>${meta(t)}<p>${t.story}</p><div class="actions"><button class="primary" data-id="${t.id}">${icon("info")} View details</button>${mark(t.id)}</div><div class="controls">${[0, 1, 2].map((n) => `<button class="dot ${slide === n ? "active" : ""}" data-slide="${n}" aria-label="Show ${titles[n].name}"></button>`).join("")}<button class="round" aria-label="Previous spotlight" data-slide="${(slide + 2) % 3}">${icon("left")}</button><button class="round" aria-label="Next spotlight" data-slide="${(slide + 1) % 3}">${icon("right")}</button></div>`;
}
// Filter and sort the complete catalogue before taking the current page.
function render() {
  const list = saved(),
    watch = route === "watchlist";
  $("#saved").innerHTML =
    icon("bookmark") +
    "<span>Watchlist" +
    (list.length ? " (" + list.length + ")" : "") +
    "</span>";
  $("#login").textContent = user ? "Log out" : "Log in";
  let matches = titles.filter(
    (t) =>
      (watch
        ? list.includes(t.id)
        : route === "discover" ||
          route === t.type.toLowerCase() + (t.type === "Movie" ? "s" : "")) &&
      (!genre.value || t.genre === genre.value) &&
      t.name.toLowerCase().includes(search.value.trim().toLowerCase()),
  );
  if (sort.value)
    matches.sort(
      (a, b) => (a.rating - b.rating) * (sort.value === "high" ? -1 : 1),
    );
  const count = Math.ceil(matches.length / PAGE_SIZE);
  page = Math.max(1, Math.min(page, count));
  $("#grid").innerHTML =
    matches
      .slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
      .map(
        (t) =>
          `<article><button class="card" data-id="${t.id}"><img class="poster" src="${imageUrl(t.id)}" alt=""><span class="row"><strong>${t.name}</strong><span class="rating">★ ${t.rating.toFixed(1)}</span></span><small>${t.year} · ${t.genre}</small></button>${mark(t.id, true)}</article>`,
      )
      .join("") ||
    `<div class="empty">${watch && !list.length ? '<h2>Your watchlist is empty</h2><p>Save a title using its bookmark.</p><a href="#discover">Explore titles →</a>' : "<h2>No matches found</h2><p>Try another title or genre.</p><button data-clear>Clear filters</button>"}</div>`;
  $("#pages").innerHTML =
    count < 2
      ? ""
      : [0, ...Array.from({ length: count }, (_, i) => i + 1), count + 1]
          .map(
            (n) =>
              `<button data-page="${!n ? page - 1 : n > count ? page + 1 : n}" ${(!n && page === 1) || (n > count && page === count) ? "disabled" : ""} ${n === page ? 'class="current" aria-current="page"' : ""} aria-label="${!n ? "Previous page" : n > count ? "Next page" : "Page " + n}">${!n ? icon("left") : n > count ? icon("right") : n}</button>`,
          )
          .join("");
}
function clearFilters() {
  search.value = genre.value = sort.value = "";
  page = 1;
  render();
}
function navigate() {
  if (dialog.open) dialog.close();
  route = location.hash.slice(1) || "discover";
  const name = new Map(
    Object.entries({
      discover: "Explore titles",
      movies: "Movies",
      series: "Series",
      anime: "Anime",
      watchlist: "My watchlist",
    }),
  ).get(route);
  $("main").hidden = !name;
  $("#error").hidden = !!name;
  document
    .querySelectorAll("header a")
    .forEach((a) => a.classList.toggle("active", a.hash === "#" + route));
  document.title = "Nocta • " + (name || "404");
  $(".bar h2").textContent = name || "";
  hero();
  clearFilters();
  window.scrollTo(0, 0);
}
window.onhashchange = navigate;
search.oninput =
  genre.onchange =
  sort.onchange =
    () => {
      page = 1;
      render();
    };
function modal(html, cls = "") {
  dialog.className = cls;
  dialog.innerHTML =
    '<button class="round close" aria-label="Close" data-close>' +
    icon("close") +
    "</button>" +
    html;
  if (!dialog.open) dialog.showModal();
}
function toast(message) {
  clearTimeout(timer);
  $("#notice").textContent = message;
  timer = setTimeout(() => ($("#notice").textContent = ""), 2200);
}
// Event delegation keeps dynamically rendered cards interactive.
document.onclick = (e) => {
  const b = e.target.closest("button");
  if (
    e.target === dialog &&
    !e.target.closest("section,form") &&
    (e.clientX < dialog.getBoundingClientRect().left ||
      e.clientX > dialog.getBoundingClientRect().right)
  )
    dialog.close();
  if (!b) return;
  const d = b.dataset;
  if ("close" in d) dialog.close();
  if ("slide" in d) {
    slide = +d.slide;
    hero();
  }
  if ("clear" in d) clearFilters();
  if ("page" in d) {
    page = +d.page;
    render();
    $("#catalog").scrollIntoView();
  }
  if ("id" in d) {
    const t = titles[d.id];
    modal(
      `<section><img src="${imageUrl(t.id)}" alt=""><div><div class="tag">${t.type.toUpperCase()}</div><h2 id="heading">${t.name}</h2>${meta(t)}<p>${t.story}</p>${mark(t.id)}</div></section>`,
      "detail",
    );
  }
  if ("save" in d) {
    let id = +d.save,
      list = saved(),
      remove = list.includes(id);
    storage.setItem(
      key(),
      JSON.stringify(remove ? list.filter((n) => n !== id) : [...list, id]),
    );
    hero();
    render();
    if (dialog.open) {
      b.outerHTML = mark(id);
      $("dialog [data-save]").focus();
    } else toast(remove ? "Removed from watchlist" : "Added to watchlist");
  }
  if (b.id === "login") {
    if (user) {
      user = "";
      storage.removeItem("noctaUser");
      hero();
      clearFilters();
      toast("Logged out");
    } else auth(false);
  }
  if ("switch" in d) auth(d.switch === "signup");
};
function auth(signup) {
  const title = signup ? "Sign up" : "Log in";
  modal(
    `<form><h2 id="heading">${title}</h2><p>Demo accounts and watchlists stay in this browser. Use a unique demo password.</p><input type="email" autocomplete="email" placeholder="Email address" aria-label="Email address" required><input type="password" minlength="8" placeholder="Password (8+ characters)" aria-label="Password" autocomplete="${signup ? "new" : "current"}-password" required><output role="alert"></output><button class="primary">${title}</button><button class="link" type="button" data-switch="${signup ? "login" : "signup"}">${signup ? "Already registered? Log in" : "New to Nocta? Sign up"}</button></form>`,
  );
  const form = $("form");
  form.onsubmit = async (e) => {
    e.preventDefault();
    const email = form.elements[0].value.trim().toLowerCase(),
      account = "nocta:account:" + email,
      button = form.querySelector(".primary");
    button.disabled = true;
    try {
      let record = JSON.parse(storage.getItem(account) || "null");
      if (signup && record)
        throw Error("This email is registered. Try logging in.");
      if (!signup && !record)
        throw Error("No local account found. Sign up first.");
      const salt = record?.salt || crypto.randomUUID(),
        hash = await derive(form.elements[1].value, salt);
      if (!dialog.open || !form.isConnected) return;
      if (!signup && hash !== record.hash)
        throw Error("Incorrect password. Try again.");
      if (signup) {
        storage.setItem(account, JSON.stringify({ salt, hash }));
        storage.setItem("nocta:list:" + email, JSON.stringify(saved()));
        storage.removeItem(key());
      }
      storage.noctaUser = user = email;
      dialog.close();
      hero();
      clearFilters();
      toast(signup ? "Account created" : "Welcome back");
    } catch (err) {
      form.querySelector("output").textContent = err.message;
      button.disabled = false;
    }
  };
}
navigate();
