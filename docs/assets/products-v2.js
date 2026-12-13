const productLinks = Array.from(document.querySelectorAll("[data-product]"));
const offer = document.querySelector(".offer");
const title = document.querySelector("#product-name");
const description = document.querySelector("#product-description");
const primaryLink = document.querySelector("#product-link");
const calculatorLink = document.querySelector("#calculator-link");
const image = document.querySelector("#product-image");
const related = document.querySelector("#related");
const autoRelated = Array.from(related.children);

const products = {
  auto: {
    title: "ОСАГО онлайн",
    description: "Рассчитайте стоимость полиса для своего автомобиля.",
    action: "Подробнее об ОСАГО",
    calculator: "/calculators/osago-online/",
    asset: "auto.webp",
    related: autoRelated,
  },
  home: {
    title: "Страхование квартиры",
    description: "Выберите защиту для квартиры и домашнего имущества.",
    action: "Подробнее о жилье",
    calculator: "/calculators/apartment/",
    asset: "home.webp",
    related: [relatedLink("Страхование дачи", "/calculators/dacha-express/")],
  },
  mortgage: {
    title: "Ипотечное страхование",
    description: "Подберите полис для недвижимости или жизни заёмщика.",
    action: "Подробнее об ипотеке",
    calculator: "/calculators/e-ipoteki/",
    asset: "mortgage.webp",
    related: [relatedLink("Виды ипотечного страхования", "/strahovanie-fizicheskih-lic/ipotechnoe-strahovanie/")],
  },
  health: {
    title: "Здоровье и жизнь",
    description: "Подберите защиту на случай травмы или несчастного случая.",
    action: "Подробнее о здоровье",
    calculator: "/strahovanie-fizicheskih-lic/strahovanie-zhizni-i-zdorovja.php",
    calculatorLabel: "Условия на zettains.ru",
    asset: "health.webp",
    related: [
      relatedLink("Детям", "/calculators/shkolnik/"),
      relatedLink("Спортсменам", "/calculators/ns-sport/"),
      relatedLink("Антиклещ", "/calculators/antiklesh/"),
    ],
  },
};

function relatedLink(text, path) {
  const link = document.createElement("a");
  link.href = new URL(path, "https://zettains.ru/");
  link.append(text, " ");
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  link.append(arrow);
  return link;
}

for (const link of productLinks) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    for (const productLink of productLinks) productLink.removeAttribute("aria-current");
    link.setAttribute("aria-current", "true");

    const key = link.dataset.product;
    const product = products[key];
    title.textContent = product.title;
    description.textContent = product.description;
    primaryLink.textContent = product.action;
    primaryLink.href = link.href;
    calculatorLink.href = new URL(product.calculator, "https://zettains.ru/");
    calculatorLink.textContent = product.calculatorLabel ?? "Рассчитать на zettains.ru";
    image.src = new URL("assets/" + product.asset, document.baseURI);
    offer.classList.toggle("is-secondary", key !== "auto");
    related.replaceChildren(...product.related);
  });
}
