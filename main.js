// content.js의 내용을 각 페이지에 그려 주는 파일입니다. 고치지 않으셔도 됩니다.

// 요소를 간단히 만드는 도구
function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children.filter(Boolean));
  return node;
}

function link(href, text, newTab) {
  const a = el("a", "", text);
  a.href = href;
  if (newTab) {
    a.target = "_blank";
    a.rel = "noopener";
  }
  return a;
}

// 페이지는 html 폴더 안에 있어서, 이미지와 PDF는 한 단계 위에서 찾습니다.
const fromRoot = (path) => (/^https?:/.test(path) ? path : `../${path}`);

// 이미지가 없거나 파일을 찾지 못하면 빈칸을 보여 줍니다.
function picture(src, alt) {
  if (!src) return el("div", "placeholder", "Image to come");
  const img = el("img");
  img.src = fromRoot(src);
  img.alt = alt || "";
  img.addEventListener("error", () => img.replaceWith(el("div", "placeholder", `Image not found: ${src}`)));
  return img;
}

// 이미지를 누르면 크게 보여 주는 창
let dialog;
function openDetail({ image, name, text }) {
  if (!dialog) {
    const close = el("button", "", "Close");
    dialog = el("dialog", "", close, el("div", "detail"));
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    document.body.append(dialog);
  }
  dialog.setAttribute("aria-label", name);
  dialog.querySelector(".detail").replaceChildren(
    picture(image, name),
    el("h2", "", name),
    ...(text ? [el("p", "", text)] : [])
  );
  dialog.showModal();
  dialog.scrollTop = 0;
}

// 누를 수 있는 이미지 목록
function gallery(items, className, showCaption = true) {
  return el("ul", `grid ${className}`, ...items.map((item) => {
    const button = el("button", "tile", picture(item.image, item.name));
    button.type = "button";
    if (showCaption) button.append(el("span", "title", item.name));
    if (showCaption && item.text) button.append(el("span", "meta", item.text));
    if (!showCaption) button.setAttribute("aria-label", `Enlarge ${item.name}`);
    button.addEventListener("click", () => openDetail(item));
    return el("li", "", button);
  }));
}

const pages = {
  home(main) {
    const items = [
      ["Collection", "collection.html", site.home.collection],
      ["Brand Analysis", "brand-analysis.html", site.home.brandAnalysis],
      ["Archive", "archive.html", site.home.archive],
      ["Profile", "profile.html", site.home.profile],
    ];
    main.append(
      el("div", "lead", picture(site.home.image, "")),
      el("ul", "grid two landscape", ...items.map(([name, href, image]) => {
        const a = link(href, "");
        a.className = "tile";
        a.replaceChildren(picture(image, ""), el("span", "title", name));
        return el("li", "", a);
      }))
    );
  },

  collection(main) {
    const c = site.collection;
    main.append(
      el("div", "intro", el("h2", "", c.title), el("p", "meta", c.info), el("p", "large", c.concept)),
      gallery(c.looks, "three portrait"),
      el("nav", "onward", link("process.html", "Process"), link("lookbook.html", "Lookbook"))
    );
    main.querySelector(".onward").setAttribute("aria-label", "More from this collection");
  },

  process(main) {
    main.append(...site.process.map((step) => el("section", "step",
      el("div", "step-text", el("h2", "", step.title), el("p", "", step.text)),
      gallery(step.images.map((image, i) => ({ image, name: `${step.title} ${i + 1}` })), "two portrait", false)
    )));
  },

  lookbook(main) {
    const slides = site.lookbook.map((look) => el("li", "", picture(look.image, look.name), el("span", "meta", look.name)));
    const strip = el("ul", "strip", ...slides);
    strip.tabIndex = 0;
    strip.setAttribute("aria-label", "Looks, scroll sideways");
    const prev = el("button", "", "Previous");
    const next = el("button", "", "Next");
    const count = el("span");
    main.append(strip, el("div", "controls", prev, next, count));

    const center = (slide) => slide.offsetLeft + slide.offsetWidth / 2 - strip.clientWidth / 2;
    const current = () => slides.reduce((best, slide, i) =>
      Math.abs(center(slide) - strip.scrollLeft) < Math.abs(center(slides[best]) - strip.scrollLeft) ? i : best, 0);
    const go = (step) => {
      const target = slides[Math.max(0, Math.min(slides.length - 1, current() + step))];
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      strip.scrollTo({ left: center(target), behavior: calm ? "auto" : "smooth" });
    };
    const update = () => {
      const i = current();
      count.textContent = `${i + 1} of ${slides.length}`;
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
    };
    prev.addEventListener("click", () => go(-1));
    next.addEventListener("click", () => go(1));
    document.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      go(event.key === "ArrowRight" ? 1 : -1);
    });
    strip.addEventListener("scroll", update);
    addEventListener("resize", update);
    update();
  },

  brands(main) {
    main.append(...site.brands.map((brand) => el("section", "brand",
      el("div", "brand-text",
        el("div", "", el("h2", "", brand.name), el("p", "meta", brand.info)),
        el("div", "",
          el("p", "large", brand.summary),
          el("ul", "points", ...brand.points.map((point) => el("li", "", point))),
          brand.pdf && el("p", "", link(fromRoot(brand.pdf), "Open the full analysis (PDF)", true))
        )
      ),
      gallery(brand.pages.map((image, i) => ({ image, name: `${brand.name}, page ${i + 1}` })), "two slide", false)
    )));
  },

  archive(main) {
    main.append(gallery(site.archive.map((item) => ({ ...item, text: item.credit })), "three square"));
  },

  profile(main) {
    const p = site.profile;
    main.append(
      el("div", "profile",
        el("div", "portrait", picture(p.image, "Portrait of Keum Yihyeon")),
        el("div", "",
          el("p", "large", p.intro),
          p.resume && el("p", "resume", link(fromRoot(p.resume), "Open résumé (PDF)", true)),
          ...p.sections.map((section) => el("section", "facts",
            el("h2", "", section.title),
            el("ul", "", ...section.items.map((item) => el("li", "",
              el("span", "", item.when),
              el("span", "", el("strong", "", item.what), item.where && el("span", "where", item.where))
            )))
          ))
        )
      )
    );
  },
};

function contact() {
  const box = document.getElementById("contact-details");
  const { email, instagram } = site.contact;
  if (email) box.append(el("p", "", link(`mailto:${email}`, email)));
  if (instagram) box.append(el("p", "", link(`https://www.instagram.com/${instagram}/`, `Instagram: ${instagram}`, true)));
  if (!email && !instagram) box.append(el("p", "", "Contact details to come."));
}

const content = document.getElementById("content");
if (typeof site === "undefined") {
  // content.js에 따옴표나 쉼표가 빠지면 이 문장이 나옵니다.
  content.append(el("p", "large", "content.js could not be read. Check for a missing quote or comma."));
} else {
  pages[document.body.dataset.page](content);
  contact();
}
