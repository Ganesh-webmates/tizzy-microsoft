
// phone country code + flag
const phoneCountries = [
  { name: "India", iso: "in", dial: "+91" },
  { name: "United States", iso: "us", dial: "+1" },
  { name: "United Kingdom", iso: "gb", dial: "+44" },
  { name: "United Arab Emirates", iso: "ae", dial: "+971" },
  { name: "Singapore", iso: "sg", dial: "+65" },
  { name: "Australia", iso: "au", dial: "+61" },
  { name: "Canada", iso: "ca", dial: "+1" },
  { name: "Germany", iso: "de", dial: "+49" },
  { name: "France", iso: "fr", dial: "+33" },
  { name: "Saudi Arabia", iso: "sa", dial: "+966" },
  { name: "Qatar", iso: "qa", dial: "+974" },
  { name: "Kuwait", iso: "kw", dial: "+965" },
  { name: "Bahrain", iso: "bh", dial: "+973" },
  { name: "Oman", iso: "om", dial: "+968" },
  { name: "Malaysia", iso: "my", dial: "+60" },
  { name: "Bangladesh", iso: "bd", dial: "+880" },
  { name: "Nepal", iso: "np", dial: "+977" },
  { name: "Sri Lanka", iso: "lk", dial: "+94" },
  { name: "Pakistan", iso: "pk", dial: "+92" },
  { name: "Indonesia", iso: "id", dial: "+62" },
  { name: "Philippines", iso: "ph", dial: "+63" },
  { name: "Thailand", iso: "th", dial: "+66" },
  { name: "Vietnam", iso: "vn", dial: "+84" },
  { name: "Hong Kong", iso: "hk", dial: "+852" },
  { name: "Japan", iso: "jp", dial: "+81" },
  { name: "South Korea", iso: "kr", dial: "+82" },
  { name: "China", iso: "cn", dial: "+86" },
  { name: "South Africa", iso: "za", dial: "+27" },
  { name: "Kenya", iso: "ke", dial: "+254" },
  { name: "Nigeria", iso: "ng", dial: "+234" },
  { name: "Egypt", iso: "eg", dial: "+20" },
  { name: "Netherlands", iso: "nl", dial: "+31" },
  { name: "Ireland", iso: "ie", dial: "+353" },
  { name: "Italy", iso: "it", dial: "+39" },
  { name: "Spain", iso: "es", dial: "+34" },
  { name: "Switzerland", iso: "ch", dial: "+41" },
  { name: "Sweden", iso: "se", dial: "+46" },
  { name: "New Zealand", iso: "nz", dial: "+64" },
  { name: "Brazil", iso: "br", dial: "+55" },
  { name: "Mexico", iso: "mx", dial: "+52" }
];

(function initPhoneCountry() {
  const field = document.getElementById("phone-field");
  const toggle = document.getElementById("phone-country-btn");
  const menu = document.getElementById("phone-country-menu");
  const list = document.getElementById("phone-country-list");
  const flag = document.getElementById("phone-flag");
  const dial = document.getElementById("phone-dial");
  const codeInput = document.getElementById("country-code");
  if (!field || !toggle || !menu || !list || !flag || !dial || !codeInput) return;

  let selectedIso = "in";
  let activeIndex = 0;

  function flagSrc(iso) {
    return "https://flagcdn.com/w40/" + iso + ".png";
  }

  function selectCountry(country) {
    selectedIso = country.iso;
    flag.src = flagSrc(country.iso);
    flag.alt = "";
    dial.textContent = country.dial;
    codeInput.value = country.dial;
    toggle.setAttribute("aria-label", "Country code, " + country.name + " " + country.dial);
    closeMenu();
  }

  function renderList() {
    const countries = phoneCountries;
    list.innerHTML = "";
    if (activeIndex < 0 || activeIndex >= countries.length) activeIndex = 0;
    countries.forEach(function (country, index) {
      const item = document.createElement("li");
      const option = document.createElement("button");
      option.type = "button";
      option.className = "phone-country-option" + (index === activeIndex ? " is-active" : "");
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", country.iso === selectedIso ? "true" : "false");
      option.innerHTML =
        '<img class="phone-flag" src="' + flagSrc(country.iso) + '" alt="" width="20" height="15">' +
        '<span class="phone-country-name">' + country.name + "</span>" +
        '<span class="phone-country-code">' + country.dial + "</span>";
      option.addEventListener("click", function () {
        selectCountry(country);
      });
      option.addEventListener("mouseenter", function () {
        activeIndex = index;
        highlightActive();
      });
      item.appendChild(option);
      list.appendChild(item);
    });
  }

  function highlightActive() {
    const options = list.querySelectorAll(".phone-country-option");
    options.forEach(function (option, index) {
      option.classList.toggle("is-active", index === activeIndex);
    });
    if (options[activeIndex]) {
      options[activeIndex].scrollIntoView({ block: "nearest" });
    }
  }

  function openMenu() {
    menu.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    const selectedIndex = phoneCountries.findIndex(function (country) {
      return country.iso === selectedIso;
    });
    activeIndex = selectedIndex > -1 ? selectedIndex : 0;
    renderList();
  }

  function closeMenu() {
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", function (event) {
    event.stopPropagation();
    if (menu.hidden) openMenu();
    else closeMenu();
  });

  document.addEventListener("click", function (event) {
    if (!field.contains(event.target)) closeMenu();
  });

  document.addEventListener("keydown", function (event) {
    if (menu.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      toggle.focus();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      activeIndex = Math.min(activeIndex + 1, phoneCountries.length - 1);
      highlightActive();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      activeIndex = Math.max(activeIndex - 1, 0);
      highlightActive();
    } else if (event.key === "Enter" && document.activeElement === toggle) {
      event.preventDefault();
      if (phoneCountries[activeIndex]) selectCountry(phoneCountries[activeIndex]);
    }
  });

  renderList();
})();