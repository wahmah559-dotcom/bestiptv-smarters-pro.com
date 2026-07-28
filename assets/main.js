/* Shared behavior for index.html and blog.html.
   Centralizes the WhatsApp number so it only needs updating in one place. */
const WHATSAPP_NUMBER = "17867352904";
const DEFAULT_WA_MESSAGE = "Hi! I'm interested in IPTV Smarters Pro. Can I get a free IPTV test?";

function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function wireWhatsAppLinks(root = document) {
  root.querySelectorAll(".wa-link").forEach((el) => {
    const msg = el.getAttribute("data-msg") || DEFAULT_WA_MESSAGE;
    el.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });
}

function wireMobileMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!menuBtn || !mobileMenu) return;
  menuBtn.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.toggle("hidden");
    menuBtn.setAttribute("aria-expanded", String(!isHidden));
  });
  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuBtn.setAttribute("aria-expanded", "false");
  }));
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      mobileMenu.classList.add("hidden");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
}

function setFooterYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

/* Card linking out to the post's real static page in articles/.
   pathPrefix is "" from root pages (index.html, blog.html) and "../" from pages inside articles/. */
function postCardHTML(post, pathPrefix) {
  const href = `${pathPrefix}articles/${post.slug}.html`;
  return `
    <article class="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
      <a href="${href}" class="block aspect-video overflow-hidden bg-gray-100">
        <img src="${post.image}" alt="${post.title}" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out">
      </a>
      <div class="p-5">
        <div class="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span class="bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-full">${post.category}</span>
          <span>${post.readTime}</span>
        </div>
        <h3 class="font-bold mb-2"><a href="${href}" class="hover:text-blue-600">${post.title}</a></h3>
        <p class="text-sm text-gray-600 mb-4">${post.excerpt}</p>
        <div class="flex items-center justify-between text-xs text-gray-400">
          <span>${formatDate(post.date)}</span>
          <a href="${href}" class="font-bold text-blue-600 hover:text-blue-700">Read &rarr;</a>
        </div>
      </div>
    </article>`;
}

/* Large hero-style card for the single newest post. */
function featuredPostHTML(post, pathPrefix) {
  const href = `${pathPrefix}articles/${post.slug}.html`;
  return `
    <a href="${href}" class="group grid md:grid-cols-2 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
      <div class="aspect-video md:aspect-auto min-h-[220px] overflow-hidden bg-gray-100">
        <img src="${post.image}" alt="${post.title}" decoding="async" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out">
      </div>
      <div class="p-6 sm:p-8 flex flex-col justify-center">
        <div class="flex items-center gap-3 text-xs text-gray-400 mb-4">
          <span class="bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-full">${post.category}</span>
          <span>${post.readTime}</span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">${post.title}</h2>
        <p class="text-gray-600 mb-6">${post.excerpt}</p>
        <div class="flex items-center justify-between">
          <span class="text-sm text-gray-400">${formatDate(post.date)}</span>
          <span class="inline-flex items-center gap-1 text-sm font-bold text-blue-600">Read the article &rarr;</span>
        </div>
      </div>
    </a>`;
}

/* Renders the "Latest Blog Posts" section on index.html (top 3 newest). */
function renderLatestPosts() {
  const container = document.getElementById("latest-posts");
  if (!container || typeof BLOG_POSTS_SORTED === "undefined") return;
  container.innerHTML = BLOG_POSTS_SORTED.slice(0, 3).map((p) => postCardHTML(p, "")).join("");
}

/* Renders the single newest post as a large featured card on blog.html. */
function renderFeaturedPost() {
  const container = document.getElementById("featured-post");
  if (!container || typeof BLOG_POSTS_SORTED === "undefined") return;
  container.innerHTML = featuredPostHTML(BLOG_POSTS_SORTED[0], "");
}

/* Renders the full "All Items" article grid on blog.html. */
function renderBlogList() {
  const container = document.getElementById("blog-list");
  if (!container || typeof BLOG_POSTS_SORTED === "undefined") return;
  container.innerHTML = BLOG_POSTS_SORTED.map((p) => postCardHTML(p, "")).join("");
}

/* Renders a "Related Articles" strip on an article page inside articles/, excluding itself. */
function renderRelatedPosts(currentSlug, limit = 3) {
  const container = document.getElementById("related-posts");
  if (!container || typeof BLOG_POSTS_SORTED === "undefined") return;
  const related = BLOG_POSTS_SORTED.filter((p) => p.slug !== currentSlug).slice(0, limit);
  container.innerHTML = related.map((p) => postCardHTML(p, "../")).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderLatestPosts();
  renderFeaturedPost();
  renderBlogList();
  wireWhatsAppLinks();
  wireMobileMenu();
  setFooterYear();
});
