"""Builds falahstudios.com: English at /, Arabic at /ar. Plain Python, nothing to install.
   Run:  python3 site-src/build.py      (from apps/web)"""
import html, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SRC = os.path.join(ROOT, "site-src")
SITE, MAIL, WA = "https://www.falahstudios.com", "contact.falahstudios@gmail.com", "https://wa.me/971507750133"
FS = "M15.2 0V-39.2H2.6V-49.6H15.2V-58.8Q15.2 -63.9 18.2 -67Q21.3 -70 26.2 -70H39.2V-59.6H30.6Q27.8 -59.6 27.8 -56.6V-49.6H40.8V-39.2H27.8V0ZM42 20 71.4 -70H84L54.6 20ZM110 1.4Q100.3 1.4 94.1 -2.8Q87.9 -7 86.6 -14.8L98.2 -17.8Q98.9 -14.3 100.6 -12.3Q102.2 -10.3 104.7 -9.4Q107.1 -8.6 110 -8.6Q114.4 -8.6 116.5 -10.2Q118.6 -11.7 118.6 -14Q118.6 -16.3 116.6 -17.6Q114.6 -18.8 110.2 -19.6L107.4 -20.1Q102.2 -21.1 97.9 -22.9Q93.6 -24.6 91 -27.7Q88.4 -30.8 88.4 -35.7Q88.4 -43.1 93.8 -47Q99.2 -51 108 -51Q116.3 -51 121.8 -47.3Q127.3 -43.6 129 -37.6L117.3 -34Q116.5 -37.8 114.1 -39.4Q111.6 -41 108 -41Q104.4 -41 102.5 -39.8Q100.6 -38.5 100.6 -36.3Q100.6 -33.9 102.6 -32.8Q104.6 -31.6 108 -31L110.8 -30.5Q116.4 -29.5 121 -27.9Q125.5 -26.2 128.2 -23.2Q130.8 -20.1 130.8 -14.9Q130.8 -7.1 125.2 -2.9Q119.5 1.4 110 1.4Z"
def mark(sw=2.2, hs=12, bg="#211611"):
    x0, y0, x1, y1 = -11, -88, 145.8, 26
    h = "".join(f'<rect x="{x-hs/2}" y="{y-hs/2}" width="{hs}" height="{hs}" fill="{bg}"/>' for x in (x0, x1) for y in (y0, y1))
    return f'<svg viewBox="-20 -97 174.8 132" aria-hidden="true" focusable="false"><g stroke="#E8541E" stroke-width="{sw}"><rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="none"/>{h}</g><path fill="#EFE7DA" d="{FS}"/></svg>'
H4 = "<i></i>" * 4
PTR = '<svg viewBox="-3 -3 46 64" aria-hidden="true"><path d="M0 0 L0 47 L11 37 L20 55 L29 51 L20 33 L36 33 Z" fill="#EFE7DA" stroke="#211611" stroke-width="4" paint-order="stroke"/></svg>'
PAGES = {"privacy": ("Privacy Policy", "سياسة الخصوصية"), "terms": ("Terms and Conditions", "الشروط والأحكام"), "refunds": ("Refunds and Cancellation", "الاسترداد والإلغاء"), "cookies": ("Cookie Policy", "سياسة ملفات الارتباط")}

def shell(ar, path, title, desc, body, ld="", index=True):
    t = lambda e, a: a if ar else e
    b = "/ar" if ar else ""; home = b + "/" if ar else "/"; en_url, ar_url = SITE + ("/" + path if path else "/"), SITE + "/ar" + ("/" + path if path else "")
    here = ar_url if ar else en_url; other = ("/" + path if path else "/") if ar else "/ar" + ("/" + path if path else "")
    nav = [("services", "Services", "خدماتنا"), ("work", "Work", "أعمالنا"), ("os", "Falah OS", "فلاح OS"), ("how", "How it works", "كيف نشتغل"), ("team", "Team", "الفريق")]
    alts = f'<link rel="canonical" href="{here}">\n<link rel="alternate" hreflang="en" href="{en_url}">\n<link rel="alternate" hreflang="ar" href="{ar_url}">\n<link rel="alternate" hreflang="x-default" href="{en_url}">' if index else '<meta name="robots" content="noindex">'
    return f'''<!DOCTYPE html>
<html lang="{t("en","ar")}" dir="{t("ltr","rtl")}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{html.escape(desc)}">
{alts}
<meta name="theme-color" content="#211611">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{t("Falah Studios","فلاح ستوديوز")}">
<meta property="og:url" content="{here}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:image" content="{SITE}/assets/wf-og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{t("The Falah Studios logo, f/s inside an orange selection box","شعار فلاح ستوديوز، f/s داخل إطار تحديد برتقالي")}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/wf/{t("SpaceGrotesk","PlexArabic-Bold")}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/static/site.css">
{ld}</head>
<body>
<a class="skip" href="#main">{t("Skip to content","انتقل إلى المحتوى")}</a>
<header class="nav"><div class="wrap">
  <a class="brand" href="{home}">{mark(5,15)}<span>{t("Falah Studios","فلاح ستوديوز")}</span></a>
  <nav id="nav" aria-label="{t("Main","الرئيسية")}">{"".join(f'<a href="{home}#{i}">{t(e,a)}</a>' for i,e,a in nav)}</nav>
  <a class="lang" href="{other}" lang="{t("ar","en")}" hreflang="{t("ar","en")}">{t("عربي","English")}</a>
  <a class="btn sm" href="{home}#contact">{t("Send us your @","أرسل حسابك")}</a>
  <button class="menu" type="button" aria-label="{t("Menu","القائمة")}" aria-expanded="false" aria-controls="nav"><svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 5h18M1 10h18M1 15h18"/></svg></button>
</div></header>
<main id="main">
{body}
</main>
<footer><div class="wrap">
  <div class="f"><div class="l">{"".join(f'<a href="{b}/{k}">{t(*v)}</a>' for k,v in PAGES.items())}<button class="link cookie-set" type="button" hidden>{t("Cookie settings","إعدادات ملفات الارتباط")}</button></div>
  <div class="l"><a href="https://os.falahstudios.com">{t("Falah OS","فلاح OS")}</a><a href="https://instagram.com/falahstudios" rel="noopener">{t("Instagram","إنستغرام")}</a><a href="https://tiktok.com/@falahstudios" rel="noopener">{t("TikTok","تيك توك")}</a></div></div>
  <div class="f mono"><span>© 2027 {t("Falah Studios · Abu Dhabi, UAE","فلاح ستوديوز · أبوظبي، الإمارات")}</span><span>{t("فلاح ستوديوز","Falah Studios")}</span></div>
</div></footer>
<script src="/static/site.js" defer></script>
</body>
</html>
'''

# ---------- little looping scenes, one per service ----------
def scene(k, ar):
    t = lambda e, a: a if ar else e
    cells = lambda n: "<i></i>" * n
    return {
    "site": f'<div class="mb ltr"><div class="mb-bar">{cells(3)}<span>yourbrand.ae</span></div><div class="mb-body"><b class="mb-h"></b><b class="mb-s"></b><b class="mb-btn"></b><div class="mb-row"><b></b><b></b><b></b></div></div><svg class="cur" viewBox="0 0 24 30"><path d="M2 2l19 17h-9l5 9-5 2-5-9-5 6z"/></svg></div>',
    "app": f'<div class="phn"><div class="lock"><svg viewBox="0 0 24 24"><path d="M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3"/></svg><span></span></div><div class="appui"><div class="ap-top"><i></i><b></b></div><div class="ap-card"><b></b><b></b><b></b></div><span class="ap-pay">{t("Pay now","ادفع الآن")}</span></div></div><span class="toast">{t("Payment received","تم الدفع")}</span>',
    "social": f'<div class="phn"><div class="ap-top"><i></i><b></b></div><div class="posts">{cells(9)}</div></div><span class="heart"><svg viewBox="0 0 24 24"><path d="M12 20L3 11V6l3-2h3l3 3 3-3h3l3 2v5z"/></svg></span><span class="sched">{t("Scheduled · 9:00 AM","مجدول · ٩:٠٠ ص")}</span>',
    "ads": f'<div class="ad"><div class="ad-top"><i></i><span>{t("Sponsored","ممول")}</span></div><div class="ad-img"><i></i></div><div class="ad-cta">{t("Order now","اطلب الآن")}</div></div><div class="plats"><span>{t("Instagram","إنستغرام")}</span><span>{t("TikTok","تيك توك")}</span><span>{t("Google","جوجل")}</span></div><svg class="spark" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M2 36L20 30 36 32 52 20 68 22 84 10 98 4"/></svg>',
    "brand": f'<div class="mark ltr"><b>f</b><b>/</b><b>s</b><span class="sel">{H4}</span></div><div class="sw">{cells(3)}</div><span class="aa ltr">Aa</span>',
    "content": f'<div class="pics">{cells(2)}</div><div class="reel ltr"><span class="rec">REC</span><svg viewBox="0 0 24 24"><path d="M5 3l15 9-15 9z"/></svg><div class="prog"><i></i></div></div>',
    "ai": f'<span class="bot">{t("AI assistant","مساعد ذكي")}</span><div class="chat"><p class="ask-in">{t("Hi, do you deliver to Abu Dhabi?","مرحبا، توصلون لأبوظبي؟")}</p><div class="ans"><p class="typing">{cells(3)}</p><p class="ask-out">{t("Yes! Here is our menu. Order in one tap.","أكيد! هذي القائمة، اطلب بضغطة.")}</p></div></div>',
    "full": f'<div class="dash"><div class="dash-top"><span>{t("This month","هذا الشهر")}</span><span>{t("example","مثال")}</span></div><div class="bars ltr">{cells(7)}<svg viewBox="0 0 200 60" preserveAspectRatio="none"><path d="M4 50L36 38 68 44 100 26 132 31 164 15 196 4"/></svg></div></div>'}[k]

def rail(name, right): return f'<div class="rail"><span class="ltr">FALAH_STUDIOS / {name}</span><span>{right}</span></div>'

def home(ar):
    t = lambda e, a: a if ar else e
    sv = [("site","site","Websites","مواقع","Fast sites, from a simple page to full online ordering, that turn visits into orders.","مواقع سريعة، من صفحة بسيطة إلى طلبات أونلاين كاملة، تحوّل الزيارة إلى طلب."),
          ("app","app","Apps","تطبيقات","We tell you honestly if you need one, then build it around how you work.","نقول لك بصراحة إذا تحتاج تطبيق، وبعدها نبنيه حسب طريقة شغلك."),
          ("social","social","Social media","سوشال ميديا","Posts, Reels, captions and replies with a plan, in Arabic and English.","منشورات وريلز وكابشن وردود بخطة، بالعربي والإنجليزي."),
          ("ads","social","Paid ads","إعلانات ممولة","Ads aimed at real customers, not just the Boost button.","إعلانات توصل للزبائن الصح، مو بس زر الترويج."),
          ("brand","brand","Brand","هوية","A logo, colours and simple rules, so every post, cup and page looks like you.","شعار وألوان وقواعد بسيطة، عشان كل منشور وكوب وصفحة يشبهك."),
          ("content","social","Photos and video","صور وفيديو","Photos, videos, Reels and Stories made for your brand.","صور وفيديوهات وريلز وستوريز مصنوعة لعلامتك."),
          ("ai","ai","AI assistants","مساعد ذكي","Answers customers at 3 AM. It says it's an AI, and can pass the chat to you.","يرد على زبائنك الساعة ٣ الفجر. يوضّح أنه ذكاء اصطناعي، ويقدر يحوّل المحادثة لك."),
          ("full","full","Full package","الباقة الكاملة","Everything here, run by one team, with one plan.","كل اللي فوق، مع فريق واحد وخطة واحدة.")]
    cards = "".join(f'<li data-w="card"><div class="viz v-{k}" aria-hidden="true">{scene(k,ar)}</div><div class="txt"><h3>{t(n,na)}</h3><p>{t(d,da)}</p><a class="ask" href="#contact" data-need="{need}">{t("Ask about this","اسألنا عنها")}<span class="vh">: {t(n,na)}</span></a></div></li>' for k,need,n,na,d,da in sv)
    qs = t(["Do customers order from you every week?","Do they need an account, points or a login?","Do you need their phone's camera, GPS or notifications?"],["زباينك يطلبون منك كل أسبوع؟","يحتاجون حساب أو نقاط أو تسجيل دخول؟","تحتاج كاميرا جوالهم أو موقعهم أو الإشعارات؟"])
    team = [("f/a","Falah Alzeyoudi","فلاح الزيودي","Founder and CEO","المؤسس والرئيس التنفيذي","Leads the studio and builds the websites, apps and software.","يقود الاستوديو ويبني المواقع والتطبيقات والبرمجيات."),
            ("z/a","Zayed Alameeri","زايد الاميري","CFO, business strategy","المدير المالي، استراتيجية الأعمال","Keeps the studio focused, and keeps every project's plan and costs clear.","يحافظ على تركيز الاستوديو، ويخلي خطة كل مشروع وتكاليفه واضحة."),
            ("m/a","Mohamed Aldhaheri","محمد الظاهري","Head of Marketing, growth and brand","رئيس التسويق، النمو والعلامة التجارية","Leads campaigns, content and the partnerships that bring people in.","يقود الحملات والمحتوى والشراكات اللي تجيب الناس.")]
    needs = [("site","Website","موقع"),("app","App","تطبيق"),("brand","Brand","هوية"),("social","Social + ads","سوشال وإعلانات"),("ai","AI assistant","مساعد ذكي"),("os","Falah OS","فلاح OS")]
    hero = '<span class="hl">We design it.</span> <span class="hl">We build it.</span> <span class="show">We show you<br><span class="selw"><span class="sel" data-w="headline">the working.'+H4+'</span>@PTR@</span>' if not ar else '<span class="hl">نصمّم،</span> <span class="hl">نبني،</span> <span class="show"><span class="selw"><span class="sel" data-w="headline">ونوريك كيف.'+H4+'</span>@PTR@</span>'
    body = f'''
<section class="hero"><div class="wrap">
  <h1 aria-label="{t("We design it. We build it. We show you the working.","نصمّم، نبني، ونوريك كيف.")}">{hero}</span></h1>
  <div class="hero-b">
    <p class="lead" data-w="lead">{t("We make websites, apps, brands and Instagram pages for businesses in Abu Dhabi. You always see a working demo first.","نسوي مواقع وتطبيقات وهويات وصفحات إنستغرام للمشاريع في أبوظبي. ودايماً تشوف ديمو شغّال أول.")}</p>
    <div class="cta"><a class="btn" href="#contact" data-w="button">{t("Send us your @","أرسل لنا حسابك")}</a><a class="btn line" href="#work" data-w="button">{t("See our work","شوف أعمالنا")}</a></div>
  </div>
</div></section>

<section class="sec" id="services"><div class="wrap">{rail("SERVICES", t("8 layers","٨ طبقات"))}
  <div class="svc-h"><h2 data-w="title">{t("What we make","شو نسوي")}</h2><button class="link" id="hold" type="button" hidden>{t("Pause animations","وقّف الحركة")}</button></div>
  <ul class="svc" id="svc">{cards}</ul><div class="dots" id="dots" aria-hidden="true"></div>
</div></section>

<section class="sec" id="work"><div class="wrap">{rail("WORK", t("Case 01","دراسة حالة ٠١"))}
  <div class="shots" data-w="frame"><div class="sel"><img src="/assets/wf-trunkino.webp" width="1920" height="999" loading="lazy" alt="{t("The Trunkino Coffee website: a dark blue page with three coffee drip bags and the headline Café coffee. No machine.","موقع ترنكينو كوفي: صفحة زرقاء داكنة فيها ثلاثة أكياس قهوة مقطرة وعنوان بالإنجليزية معناه قهوة الكافيه بدون ماكينة.")}">{H4}</div>
  <img class="ph" src="/assets/wf-trunkino-phone.webp" width="560" height="844" loading="lazy" alt="{t("The same Trunkino page on a phone","صفحة ترنكينو نفسها على الجوال")}"></div>
  <div class="case-t"><div><h2>{t("Trunkino Coffee","ترنكينو كوفي")}</h2><p>{t("Drip bags, sold online. We built the website, where people pick their flavours and order.","أكياس قهوة مقطرة تنباع أونلاين. بنينا الموقع اللي يختار فيه الناس نكهاتهم ويطلبون.")}</p></div><a class="btn line" href="https://trunkinocoffee.com" rel="noopener">{t("Open the live site","افتح الموقع")}</a></div>
  <div class="rows"><a href="#os">{t("Falah OS","فلاح OS")}<span class="mono">{t("our own product","منتجنا الخاص")}</span></a><a class="dim" href="#contact">{t("Your business","مشروعك")}<span class="mono">{t("next","التالي")}</span></a></div>
</div></section>

<section class="sec" id="app-or-website"><div class="wrap">{rail("APP_OR_NOT", t("3 questions","٣ أسئلة"))}
  <div class="quiz"><div><h2 data-w="title">{t("Do you actually need an app?","صدق تحتاج تطبيق؟")}</h2><p class="lead">{t("Most businesses don't. Answer three questions and find out.","أغلب المشاريع ما تحتاج. جاوب على ثلاثة أسئلة وتعرف.")}</p></div>
  <div class="card q" id="quiz" data-w="card" data-q="{html.escape(json.dumps(qs, ensure_ascii=False))}"><div class="bar" aria-hidden="true"><i></i><i></i><i></i></div><h3 aria-live="polite">{qs[0]}</h3>
    <div class="yn"><button class="btn line" type="button" value="1">{t("Yes","نعم")}</button><button class="btn line" type="button" value="0">{t("No","لا")}</button></div>
    <div class="send end" hidden style="margin-top:auto"><a class="btn" href="#contact">{t("Send us the answer","أرسل لنا النتيجة")}</a><button class="btn line again" type="button">{t("Start again","من جديد")}</button></div></div></div>
</div></section>

<section class="sec" id="os"><div class="wrap">{rail("FALAH_OS", t("Product","منتج"))}
  <div class="os"><div><h2 data-w="title">{t('Your whole business. <span class="saf">One screen.</span>','كل مشروعك. <span class="saf">شاشة وحدة.</span>')}</h2><p class="lead">{t("Falah OS is the workspace we build for running your business day to day, in Arabic and English.","فلاح OS هو المكان اللي تدير منه شغلك كل يوم، بالعربي والإنجليزي.")}</p>
    <ul class="inside">{"".join(f'<li>{t(a,b)}<span class="mono">{t(c,d)}</span></li>' for a,b,c,d in [("Orders","الطلبات","every order, one list","كل الطلبات في قائمة"),("Bookings","الحجوزات","grouped by day","مرتبة حسب اليوم"),("Customers","العملاء","with their history","مع سجل طلباتهم"),("Website","الموقع","edit it yourself","عدّله بنفسك")])}</ul>
    <div class="send"><a class="btn" href="https://os.falahstudios.com" rel="noopener">{t("Open the live demo","جرّب الديمو")}</a><a class="btn line" href="#contact" data-need="os">{t("Ask about Falah OS","اسأل عن فلاح OS")}</a></div></div>
  <div data-w="editor"><p class="mono" style="margin-bottom:12px">{t("Try it: change your website without calling anyone","جرّب: عدّل موقعك بنفسك")}</p><div class="edit"><div class="ctl"><label class="field"><span>{t("New item","صنف جديد")}</span><input class="inp" id="osItem" maxlength="28" autocomplete="off" value="{t("Karak latte","كرك لاتيه")}"></label><label class="tick"><input type="checkbox" id="osAv" checked><span>{t("Available today","متوفر اليوم")}</span></label><p class="note">{t("This is a small sample. The live demo has the full workspace.","هذا مثال صغير. الديمو فيه كل الشاشات.")}</p></div>
    <div class="site"><div class="top"><span>{t("Your Café","مقهاك")}</span><span>{t("Menu","المنيو")}</span></div><div class="it me"><span>{t("Karak latte","كرك لاتيه")}</span><em>{t("just now","الآن")}</em></div><div class="it"><span>{t("Spanish latte","سبانش لاتيه")}</span></div><div class="it"><span>{t("Date cake","كيكة التمر")}</span></div></div></div></div></div>
</div></section>

<section class="sec" id="how"><div class="wrap">{rail("HOW_IT_WORKS", t("3 steps","٣ خطوات"))}
  <h2 data-w="title">{t("How it works","كيف نشتغل")}</h2>
  <ol class="steps"><li data-w="step"><h3>{t("Talk","نسمع منك")}</h3><p>{t("Tell us what you sell and who buys it. No long forms, just a chat.","قل لنا شو تبيع ومن يشتري. بدون نماذج طويلة، بس سوالف.")}</p></li><li data-w="step"><h3>{t("Demo","نبني ديمو")}</h3><p>{t("We build a working demo first, so you can see it before you decide.","نبني ديمو شغّال أول، عشان تشوفه قبل ما تقرر.")}</p></li><li data-w="step"><h3>{t("Launch","نطلق")}</h3><p>{t("We launch it, then show you how to run it without calling anyone.","نطلقه، وبعدها نعلمك كيف تديره بنفسك.")}</p></li></ol>
</div></section>

<section class="sec" id="team"><div class="wrap">{rail("TEAM", t("Abu Dhabi","أبوظبي"))}
  <div class="team-h"><h2 data-w="title">{t("Who you'll work with","مع من بتشتغل")}</h2><p class="lead">{t("Falah Studios is a creative technology studio in Abu Dhabi. Send a message and you talk to the people doing the work.","فلاح ستوديوز ستوديو تقني إبداعي في أبوظبي. أرسل رسالة وتتكلم مع اللي يشتغلون على مشروعك.")}</p></div>
  <ul class="team" id="people">{"".join(f'<li data-w="person"><span class="ini ltr" aria-hidden="true">{i}</span><h3>{t(n,na)}</h3><p class="role">{t(r,ra)}</p><p>{t(d,da)}</p></li>' for i,n,na,r,ra,d,da in team)}</ul>
  <ul class="why">{"".join(f'<li>{t(a,b)}<span>{t(c,d)}</span></li>' for a,b,c,d in [("You see it working","تشوفه شغّال","before you decide.","قبل ما تقرر."),("Arabic and English","عربي وإنجليزي","built in from day one.","من أول يوم."),("From design to launch","من التصميم للإطلاق","with the same people all the way.","مع نفس الناس من البداية للنهاية.")])}</ul>
</div></section>

<section class="sec" id="contact" style="padding-bottom:clamp(72px,9vw,120px)"><div class="wrap">{rail("CONTACT", t("Let's talk","خلنا نسولف"))}
  <div class="contact"><div><h2>{t('Send us <span class="hl">your @</span>','أرسل لنا <span class="hl">حسابك</span>')}</h2><p class="lead">{t("We'll look at your page and reply with one honest idea. No sales pitch.","نشوف صفحتك ونرد عليك بفكرة وحدة صادقة. بدون كلام مبيعات.")}</p>
    <div class="ways"><a href="{WA}" rel="noopener"><span class="soft">{t("WhatsApp","واتساب")}</span><b class="ltr">+971 50 775 0133</b></a><a href="mailto:{MAIL}"><span class="soft">{t("Email","البريد")}</span><b class="ltr">{MAIL}</b></a><a href="https://instagram.com/falahstudios" rel="noopener"><span class="soft">{t("Instagram","إنستغرام")}</span><b class="ltr">@falahstudios</b></a><div><span class="soft">{t("Based in","المقر")}</span><b>{t("Abu Dhabi, UAE","أبوظبي، الإمارات")}</b></div></div></div>
  <form class="card" id="form" novalidate data-w="form">
    <div class="field"><label for="handle">{t("Your @ or website","حسابك أو موقعك")}</label><input class="inp" id="handle" name="handle" autocomplete="off" autocapitalize="off" spellcheck="false" required aria-describedby="err" placeholder="@yourbusiness" dir="ltr"{' style="text-align:right"' if ar else ''}></div>
    <div class="field"><label for="name">{t("Your name (optional)","اسمك (اختياري)")}</label><input class="inp" id="name" name="name" autocomplete="name"></div>
    <fieldset><legend>{t("What do you need?","شو تحتاج؟")}</legend><div class="chips">{"".join(f'<button type="button" aria-pressed="false" data-v="{k}">{t(e,a)}</button>' for k,e,a in needs)}</div></fieldset>
    <div class="field"><label for="message">{t("Anything else? (optional)","شي ثاني؟ (اختياري)")}</label><textarea class="inp" id="message" name="message"></textarea></div>
    <label class="tick"><input type="checkbox" name="agree" aria-describedby="err"><span>{t('I agree to the <a href="/privacy">Privacy Policy</a>','أوافق على <a href="/ar/privacy">سياسة الخصوصية</a>')}</span></label>
    <p class="err" id="err" role="alert"></p>
    <div class="send"><button class="btn" type="submit" value="wa">{t("Send on WhatsApp","أرسل عبر واتساب")}</button><button class="btn line" type="submit" value="email">{t("Send by email","أرسل بالبريد")}</button></div>
    <p class="note">{t("This opens WhatsApp or your email app with the message ready. You press send.","يفتح واتساب أو تطبيق البريد ورسالتك جاهزة، وأنت تضغط إرسال.")}</p>
  </form></div>
</div></section>
<div class="cols" aria-hidden="true">{"<i></i>"*12}</div>
<div class="wbar"><span>{t("working view","working view")}</span><span id="wsize"></span><button type="button" id="whide">{t("Hide","إخفاء")}</button></div>'''
    # the cursor and its button sit on the corner of the selection box
    ptr = f'<span class="ptr">{PTR}<button type="button" id="show" aria-pressed="false"><span>{t("Show the working","شوف الشغل")}</span></button></span>'
    body = body.replace("@PTR@", ptr, 1)
    ld = {"@context":"https://schema.org","@type":"ProfessionalService","@id":SITE+"/#studio","name":"Falah Studios","alternateName":"فلاح ستوديوز","url":SITE,"logo":SITE+"/apple-touch-icon.png","image":SITE+"/assets/wf-og.png","description":"Falah Studios makes websites, apps, brands, social media and AI assistants for businesses in Abu Dhabi.","email":MAIL,"telephone":"+971507750133","address":{"@type":"PostalAddress","addressLocality":"Abu Dhabi","addressCountry":"AE"},"areaServed":{"@type":"City","name":"Abu Dhabi"},"founder":{"@type":"Person","name":"Falah Alzeyoudi"},"knowsLanguage":["en","ar"],"sameAs":["https://instagram.com/falahstudios","https://tiktok.com/@falahstudios"],"makesOffer":[{"@type":"Offer","itemOffered":{"@type":"Service","name":s[0]}} for s in sv]}
    return shell(ar, "", t("Falah Studios · Websites, apps and brands in Abu Dhabi","فلاح ستوديوز · مواقع وتطبيقات وهويات في أبوظبي"), t("We design it, we build it, and we show you the working. Websites, apps, brands, social media and AI assistants for businesses in Abu Dhabi.","نصمّم، نبني، ونوريك كيف. مواقع وتطبيقات وهويات وسوشال ومساعدات ذكية للمشاريع في أبوظبي."), body, f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n')

def md(s):
    inl = lambda x: re.sub(r"`([^`]+)`", r"<code>\1</code>", re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', re.sub(r"(?<![\w.])(contact\.falahstudios@gmail\.com)", r"[\1](mailto:\1)", html.escape(x, quote=False)))))
    out = []
    for b in re.split(r"\n\s*\n", s.strip()):
        ls = b.split("\n")
        if b.startswith("#"): n = len(b) - len(b.lstrip("#")); out.append(f"<h{n}>{inl(b.lstrip('# '))}</h{n}>")
        elif b.startswith("|"):
            rows = [[inl(c.strip()) for c in l.strip("|").split("|")] for l in ls if not re.match(r"^\|[-| ]+\|$", l)]
            out.append('<div class="tw" tabindex="0"><table><thead><tr>' + "".join(f"<th scope=\"col\">{c}</th>" for c in rows[0]) + "</tr></thead><tbody>" + "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows[1:]) + "</tbody></table></div>")
        elif re.match(r"^- ", b): out.append("<ul>" + "".join(f"<li>{inl(l[2:])}</li>" for l in ls) + "</ul>")
        elif re.match(r"^\d+\. ", b): out.append("<ol>" + "".join(f"<li>{inl(re.sub(r'^[0-9]+[.] ', '', l))}</li>" for l in ls) + "</ol>")
        else: out.append("<p>" + "<br>".join(inl(l) for l in ls) + "</p>")
    return "\n".join(out)

def legal(k, ar):
    b = "/ar" if ar else ""; src = open(f"{SRC}/legal/{k}-{'ar' if ar else 'en'}.md", encoding="utf-8").read()
    assert "FALAH TO FILL" not in src and "—" not in src, k
    title = PAGES[k][ar]; side = "".join(f'<a href="{b}/{j}"{" aria-current=page" if j == k else ""}>{v[ar]}</a>' for j, v in PAGES.items())
    return shell(ar, k, f'{title} · {"فلاح ستوديوز" if ar else "Falah Studios"}', f'{title}. {"فلاح ستوديوز، أبوظبي." if ar else "Falah Studios, Abu Dhabi."}', f'<div class="wrap doc"><aside><nav aria-label="{"السياسات" if ar else "Policies"}">{side}</nav></aside><article>{md(src)}</article></div>')

def put(p, s):
    p = os.path.join(ROOT, p); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, "w", encoding="utf-8").write(s)
if __name__ == "__main__":
    for ar in (False, True):
        pre = "ar/" if ar else ""
        put(pre + "index.html", home(ar))
        for k in PAGES: put(f"{pre}{k}/index.html", legal(k, ar))
    put("404.html", shell(False, "", "Page not found · Falah Studios", "This page doesn't exist.", '<div class="wrap lost"><p class="mono">404</p><h1>This layer is <span class="hl">missing.</span></h1><p class="lead">The page you opened doesn\'t exist. <span lang="ar" dir="rtl">هذه الصفحة غير موجودة.</span></p><a class="btn" href="/">Go to the homepage</a></div>', index=False))
    put("favicon.svg", mark(7, 18).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ').replace('viewBox="-20 -97 174.8 132"', 'viewBox="-28 -126.4 190.8 190.8"').replace("<g stroke", '<rect x="-28" y="-126.4" width="190.8" height="190.8" fill="#211611"/><g stroke', 1))
    put("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
    urls = [""] + list(PAGES)
    put("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"  <url><loc>{SITE}{p}{'/' + u if u else ('/' if not p else '')}</loc></url>\n" for u in urls for p in ("", "/ar")) + "</urlset>\n")
    print("built")
