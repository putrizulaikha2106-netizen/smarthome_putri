// Mengisi tahun saat ini secara otomatis pada bagian footer.
const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Mengubah tema dan menyimpan pilihan agar tetap dipakai saat halaman dibuka lagi.
const themeButton = document.querySelector(".theme-toggle");
const rootElement = document.documentElement;

function setTheme(theme) {
  const isDark = theme === "dark";
  rootElement.dataset.theme = isDark ? "dark" : "light";

  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.setAttribute("aria-label", isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap");
    themeButton.innerHTML = isDark ? "☀ <span>Mode terang</span>" : "☾ <span>Mode gelap</span>";
  }

  localStorage.setItem("nesta-theme", isDark ? "dark" : "light");
}

const savedTheme = localStorage.getItem("nesta-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  setTheme(savedTheme);
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  });
}

// Membuka dan menutup menu navigasi pada layar kecil.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#nav-links");

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Buka menu");
    navigation.classList.remove("is-open");
  };

  if (themeButton) {
    themeButton.addEventListener("click", closeMenu);
  }

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Buka menu" : "Tutup menu");
    navigation.classList.toggle("is-open", !isExpanded);
  });

  // Menu menutup setelah tautan dipilih atau tombol Escape ditekan.
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Pastikan menu seluler tertutup saat layar diperbesar.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      closeMenu();
    }
  });
}
