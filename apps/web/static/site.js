/* Falah Studios site behaviour. No tracking, no cookies. */
(() => {
  // Google Analytics stays off until an ID is set here. With an ID, the banner asks first and nothing loads before "Accept".
  const GA_ID = "";
  const root = document.documentElement, ar = root.lang === "ar";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], say = (en, a) => (ar ? a : en);
  root.classList.add("js");

  const nav = $(".nav"), menu = $(".menu");
  const setMenu = (on) => { nav.classList.toggle("open", on); menu.setAttribute("aria-expanded", on); };
  if (menu) {
    menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    $$(".nav nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); } });
  }

  /* contact: everything that leads here can fill the message */
  const form = $("#form"), chip = (v) => $(`.chips [data-v="${v}"]`);
  const prefill = (v, text) => { if (v && chip(v)) chip(v).setAttribute("aria-pressed", "true"); if (text) form.message.value = text; $("#contact").scrollIntoView(); form.handle.focus({ preventScroll: true }); };
  $$("[data-need]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); prefill(a.dataset.need, a.dataset.need === "full" && !form.message.value ? say("I'm interested in the full package.", "مهتم بالباقة الكاملة.") : ""); }));
  if (form) {
    $$(".chips button").forEach((b) => b.addEventListener("click", () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true")));
    const err = $(".err", form);
    const fail = (el, text) => { $$("[aria-invalid]", form).forEach((x) => x.removeAttribute("aria-invalid")); err.textContent = text; el.setAttribute("aria-invalid", "true"); el.focus(); };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = (n) => form[n].value.trim(), needs = $$(".chips [aria-pressed=true]").map((b) => b.textContent.trim());
      if (!v("handle")) return fail(form.handle, say("Add your @ or website so we know who to look at.", "اكتب حسابك أو موقعك عشان نعرف وين نشوف."));
      if (!form.agree.checked) return fail(form.agree, say("Tick the Privacy Policy box so we can reply to you.", "حدد مربع سياسة الخصوصية عشان نقدر نرد عليك."));
      err.textContent = ""; $$("[aria-invalid]", form).forEach((x) => x.removeAttribute("aria-invalid"));
      const text = [say("Hi Falah Studios!", "مرحباً فلاح ستوديوز!"), v("name") && say("I'm ", "أنا ") + v("name"), say("My page: ", "حسابي: ") + v("handle"), needs.length && say("I need: ", "أحتاج: ") + needs.join(say(", ", "، ")), v("message")].filter(Boolean).join("\n");
      const mail = e.submitter && e.submitter.value === "email", a = document.createElement("a");
      a.href = mail ? "mailto:contact.falahstudios@gmail.com?subject=" + encodeURIComponent(say("New project", "مشروع جديد")) + "&body=" + encodeURIComponent(text) : "https://wa.me/971507750133?text=" + encodeURIComponent(text);
      if (!mail) { a.target = "_blank"; a.rel = "noopener"; }
      a.click();
    });
  }

  /* app or website? */
  const quiz = $("#quiz");
  if (quiz) {
    const qs = JSON.parse(quiz.dataset.q), h = $("h3", quiz), yn = $(".yn", quiz), end = $(".end", quiz), bars = $$(".bar i", quiz); let i = 0, yes = 0;
    const draw = () => { bars.forEach((b, k) => b.classList.toggle("on", k < i)); const done = i === qs.length; yn.hidden = done; end.hidden = !done;
      h.textContent = done ? (yes === 3 ? say("3 yeses. Then let's talk about an app.", "٣ مرات نعم. خلنا نتكلم عن تطبيق.") : yes === 0 ? say("Then you need a great website, not an app.", "تحتاج موقع قوي، مو تطبيق.") : say("Start with a great website. Add an app when you outgrow it.", "ابدأ بموقع قوي، والتطبيق لما يكبر شغلك.")) : qs[i]; };
    $$("button", yn).forEach((b) => b.addEventListener("click", () => { yes += +b.value; i++; draw(); if (i === qs.length) $("a", end).focus({ preventScroll: true }); else $("button", yn).focus({ preventScroll: true }); }));
    $(".again", quiz).addEventListener("click", () => { i = yes = 0; draw(); $("button", yn).focus({ preventScroll: true }); });
    $("a", end).addEventListener("click", (e) => { e.preventDefault(); prefill(yes === 3 ? "app" : "site", say("I answered your three questions. Result: ", "جاوبت على الأسئلة الثلاثة. النتيجة: ") + h.textContent); });
    draw();
  }

  /* one selection box that glides to the card you point at */
  const selBox = (list) => {
    const li = [...list.children], box = document.createElement("li"); let cur = 0;
    box.className = "sel box"; box.setAttribute("aria-hidden", "true"); box.style.padding = box.style.margin = "0";
    box.innerHTML = "<i></i><i></i><i></i><i></i>" + $(".ptr svg").outerHTML; list.append(box);
    const move = (i) => { cur = i; li.forEach((x, k) => x.classList.toggle("on", k === i)); const e = li[i]; box.style.transform = `translate(${e.offsetLeft}px,${e.offsetTop}px)`; box.style.width = e.offsetWidth + "px"; box.style.height = e.offsetHeight + "px"; };
    li.forEach((e, i) => ["pointerenter", "click", "focusin"].forEach((n) => e.addEventListener(n, () => move(i))));
    new ResizeObserver(() => move(cur)).observe(list); move(0);
    return { li, move };
  };
  const touch = matchMedia("(hover:none)").matches;

  /* team: on a phone the box follows the scroll */
  const people = $("#people");
  if (people) {
    const { li, move } = selBox(people);
    if (touch) { const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && move(li.indexOf(x.target))), { rootMargin: "-45% 0px -45% 0px" }); li.forEach((e) => io.observe(e)); }
  }

  /* services: a scene plays only while its card is on screen; on a phone the cards swipe */
  const svc = $("#svc");
  if (svc) {
    const { li, move } = selBox(svc), dots = $("#dots"), hold = $("#hold");
    const io = new IntersectionObserver((es) => es.forEach((x) => x.target.classList.toggle("play", x.isIntersecting)), { threshold: 0.35 }); li.forEach((e) => io.observe(e));
    dots.innerHTML = "<i></i>".repeat(li.length); const d = [...dots.children]; d[0].className = "on";
    svc.addEventListener("scroll", () => { const m = svc.getBoundingClientRect().left + svc.clientWidth / 2, gap = (e) => { const r = e.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - m); }; const n = li.reduce((a, e, i) => (gap(e) < gap(li[a]) ? i : a), 0); if (!d[n].className) { d.forEach((x, k) => (x.className = k === n ? "on" : "")); move(n); } }, { passive: true });
    hold.hidden = false; hold.addEventListener("click", () => { hold.textContent = svc.classList.toggle("hold") ? say("Play animations", "شغّل الحركة") : say("Pause animations", "وقّف الحركة"); });
  }

  /* Falah OS editor sample */
  const item = $("#osItem");
  if (item) {
    const me = $(".it.me"), name = $("span", me), em = $("em", me), av = $("#osAv"), base = item.value;
    const upd = () => { name.textContent = item.value.trim() || base; me.classList.toggle("off", !av.checked); em.textContent = av.checked ? say("just now", "الآن") : say("sold out", "نفد"); };
    item.addEventListener("input", upd); av.addEventListener("change", upd);
  }

  /* the working view: the page shows its own construction */
  const work = $$("[data-w]"), size = $("#wsize"); let ro;
  const label = () => { work.forEach((e) => { const r = e.getBoundingClientRect(); e.dataset.l = `${e.dataset.w} ${Math.round(r.width)} × ${Math.round(r.height)}`; }); if (size) size.textContent = `${innerWidth} × ${innerHeight}`; };
  const toggle = $("#show"), set = (on) => { root.classList.toggle("working", on); toggle.setAttribute("aria-pressed", on); $("span", toggle).textContent = on ? say("Hide the working", "أخفِ الشغل") : say("Show the working", "شوف الشغل"); if (on) { label(); ro = new ResizeObserver(label); ro.observe(document.body); } else if (ro) ro.disconnect(); };
  if (toggle) { toggle.addEventListener("click", () => set(!root.classList.contains("working"))); $("#whide").addEventListener("click", () => { set(false); toggle.focus({ preventScroll: true }); }); addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("working")) set(false); }); }

  /* consent, only when analytics exists */
  if (GA_ID) {
    const mem = { get: () => { try { return localStorage.getItem("consent"); } catch (e) { return null; } }, set: (v) => { try { localStorage.setItem("consent", v); } catch (e) {} } };
    const load = () => { const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID; document.head.append(s); window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag("js", new Date()); gtag("config", GA_ID); };
    const ask = () => { if ($(".consent")) return; const d = document.createElement("section"); d.className = "consent"; d.setAttribute("aria-label", say("Cookie choice", "اختيار ملفات الارتباط"));
      d.innerHTML = `<h2>${say("Can we count visits?", "هل تسمح لنا بقياس الزيارات؟")}</h2><p>${say('We\'d like to use analytics to see which pages people visit. The site works the same if you decline. <a href="/cookies">Cookie Policy</a>', 'نرغب في استخدام أداة تحليل لمعرفة الصفحات التي يزورها الناس. يعمل الموقع بالشكل نفسه إذا رفضت. <a href="/ar/cookies">سياسة ملفات الارتباط</a>')}</p><div><button class="btn line" type="button" value="yes">${say("Accept", "موافق")}</button><button class="btn line" type="button" value="no">${say("Decline", "رفض")}</button></div>`;
      $$("button", d).forEach((b) => b.addEventListener("click", () => { const was = mem.get(); mem.set(b.value); d.remove(); if (b.value === "yes") { if (was !== "yes") load(); } else if (was === "yes") location.reload(); })); document.body.append(d); };
    const c = mem.get(); if (c === "yes") load(); else if (!c) ask();
    $$(".cookie-set").forEach((b) => { b.hidden = false; b.addEventListener("click", ask); });
  }
})();
