const videos = [
  { title: "The breathtaking beauty of Iceland | A journey through nature", channel: "Beauty of World", views: "1.2M views", age: "2 months ago", thumb: "p1.jpg", avatar: "1.jpg", duration: "12:48", category: "Nature" },
  { title: "Sunset in Kashmir — the most beautiful view you will ever see", channel: "Kashmir Diaries", views: "512K views", age: "2 months ago", thumb: "p16.jpg", avatar: "2.jpg", duration: "08:32", category: "Travel" },
  { title: "Inside a mountain road construction project", channel: "Road Builders", views: "1.6M views", age: "2 months ago", thumb: "p3.jpg", avatar: "3.jpg", duration: "15:20", category: "Technology" },
  { title: "Green mountains of Kashmir | 4K cinematic travel film", channel: "Tourism World", views: "962K views", age: "2 months ago", thumb: "p14.jpg", avatar: "4.jpg", duration: "10:05", category: "Travel" },
  { title: "Bugatti top speed test — unbelievable performance", channel: "SuperCar Motors", views: "2.2M views", age: "2 months ago", thumb: "p5.jpg", avatar: "5.jpg", duration: "09:17", category: "Cars" },
  { title: "I visited the Burj Khalifa — Dubai from above", channel: "Dubai Official", views: "1.4M views", age: "2 months ago", thumb: "p12.jpg", avatar: "6.jpg", duration: "13:41", category: "Travel" },
  { title: "A closer look at the incredible LaFerrari", channel: "Michael Official", views: "25.5K views", age: "2 months ago", thumb: "p7.jpg", avatar: "7.jpg", duration: "07:52", category: "Cars" },
  { title: "Burj Al Arab — inside the iconic luxury hotel", channel: "Dubai Official", views: "22K views", age: "2 months ago", thumb: "p10.jpg", avatar: "8.jpg", duration: "11:26", category: "Architecture" },
  { title: "Discover the famous landmarks of the United Kingdom", channel: "UK Official", views: "2M views", age: "2 months ago", thumb: "p9.jpg", avatar: "9.jpg", duration: "14:09", category: "Travel" },
  { title: "Lamborghini Huracan — an unforgettable driving experience", channel: "Supercar Dealership", views: "542K views", age: "2 months ago", thumb: "p8.jpg", avatar: "10.jpg", duration: "06:38", category: "Cars" },
  { title: "A peaceful ocean view in Dubai aboard a yacht", channel: "Digital Creator", views: "236K views", age: "2 months ago", thumb: "p11.jpg", avatar: "11.jpg", duration: "08:44", category: "Lifestyle" },
  { title: "Driving a Ferrari on the beautiful roads of Dubai", channel: "Digital Creator", views: "125K views", age: "2 months ago", thumb: "p6.jpg", avatar: "12.jpg", duration: "10:19", category: "Cars" },
  { title: "Beautiful mountain houses in Kashmir", channel: "Dubai Official", views: "4.9M views", age: "2 months ago", thumb: "p13.jpg", avatar: "13.jpg", duration: "16:02", category: "Architecture" },
  { title: "A look at beautiful Australian homes and porch designs", channel: "Digital Creator", views: "448K views", age: "2 months ago", thumb: "p4.jpg", avatar: "14.jpg", duration: "09:55", category: "Architecture" },
  { title: "A mountain mansion in winter — Kashmir edition", channel: "Digital Creator", views: "49.9K views", age: "2 months ago", thumb: "p15.jpg", avatar: "15.jpg", duration: "12:12", category: "Architecture" },
  { title: "Creative art ideas you can try at home", channel: "Creative Studio", views: "1.1M views", age: "2 months ago", thumb: "p2.jpg", avatar: "16.jpg", duration: "05:47", category: "Lifestyle" },
  { title: "Kashmir sunset — a peaceful evening in the mountains", channel: "Kashmir Diaries", views: "449K views", age: "2 months ago", thumb: "p16.jpg", avatar: "2.jpg", duration: "08:32", category: "Nature" },
  { title: "How mountain roads are built in difficult terrain", channel: "Road Builders", views: "785K views", age: "2 months ago", thumb: "p3.jpg", avatar: "3.jpg", duration: "15:20", category: "Technology" },
  { title: "Traditional mountain homes surrounded by nature", channel: "Dubai Official", views: "455K views", age: "2 months ago", thumb: "p13.jpg", avatar: "13.jpg", duration: "16:02", category: "Architecture" },
  { title: "Australian home design inspiration", channel: "Digital Creator", views: "133K views", age: "2 months ago", thumb: "p4.jpg", avatar: "14.jpg", duration: "09:55", category: "Architecture" },
  { title: "Winter escape to a beautiful mountain mansion", channel: "Digital Creator", views: "95.6K views", age: "2 months ago", thumb: "p15.jpg", avatar: "15.jpg", duration: "12:12", category: "Travel" },
  { title: "Ocean views and luxury yacht life in Dubai", channel: "Digital Creator", views: "10M views", age: "2 months ago", thumb: "p11.jpg", avatar: "11.jpg", duration: "08:44", category: "Lifestyle" },
  { title: "The ultimate Ferrari driving experience", channel: "Digital Creator", views: "1.6M views", age: "2 months ago", thumb: "p6.jpg", avatar: "12.jpg", duration: "10:19", category: "Cars" }
];

const grid = document.getElementById("videoGrid");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const emptyState = document.getElementById("emptyState");
const toast = document.getElementById("toast");
let activeCategory = "All";
let searchTerm = "";
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function renderVideos() {
  const filtered = videos.filter(video => {
    const matchesCategory = activeCategory === "All" || video.category === activeCategory;
    const haystack = `${video.title} ${video.channel} ${video.category}`.toLowerCase();
    return matchesCategory && haystack.includes(searchTerm.toLowerCase());
  });

  grid.innerHTML = filtered.map((video, index) => `
    <article class="video-card" style="animation-delay:${Math.min(index * 35, 280)}ms" data-title="${video.title.replaceAll('"', '&quot;')}">
      <div class="thumbnail-wrap">
        <img class="thumbnail" src="${video.thumb}" alt="${video.title}" loading="lazy"
          onerror="this.style.visibility='hidden'; this.parentElement.style.background='linear-gradient(135deg,#ddd,#999)'">
        <span class="duration">${video.duration}</span>
        <button class="card-menu" type="button" aria-label="More options" data-menu="${video.title.replaceAll('"', '&quot;')}">
          <span class="material-symbols-rounded">more_vert</span>
        </button>
      </div>
      <div class="video-info">
        <img class="channel-avatar" src="${video.avatar}" alt="${video.channel}" loading="lazy"
          onerror="this.src='https://placehold.co/80x80?text=+'">
        <div class="video-copy">
          <h2 class="video-title">${video.title}</h2>
          <p class="channel-name">${video.channel}<span class="material-symbols-rounded verified">check_circle</span></p>
          <p class="video-meta"><span>${video.views}</span><span>${video.age}</span></p>
        </div>
      </div>
    </article>
  `).join("");

  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  searchTerm = searchInput.value.trim();
  clearSearch.classList.toggle("visible", Boolean(searchTerm));
  renderVideos();
  if (searchTerm) showToast(`Search results for "${searchTerm}"`);
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim();
  clearSearch.classList.toggle("visible", Boolean(searchTerm));
  renderVideos();
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  searchTerm = "";
  clearSearch.classList.remove("visible");
  renderVideos();
  searchInput.focus();
});

document.getElementById("categoryBar").addEventListener("click", event => {
  const chip = event.target.closest(".category-chip");
  if (!chip) return;
  document.querySelectorAll(".category-chip").forEach(item => item.classList.remove("active"));
  chip.classList.add("active");
  activeCategory = chip.dataset.category;
  renderVideos();
});

document.getElementById("menuToggle").addEventListener("click", () => {
  if (window.matchMedia("(max-width: 520px)").matches) {
    document.body.classList.toggle("mobile-sidebar-open");
    showToast("Use the bottom navigation to explore");
    return;
  }
  document.body.classList.toggle("sidebar-collapsed");
});

document.getElementById("notificationButton").addEventListener("click", () => showToast("You're all caught up!"));
document.getElementById("createButton").addEventListener("click", () => showToast("Create video — demo action"));
document.getElementById("profileButton").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  showToast(document.body.classList.contains("dark") ? "Dark theme enabled" : "Light theme enabled");
});
document.getElementById("voiceButton").addEventListener("click", () => showToast("Voice search is not connected in this demo"));
document.getElementById("resetFilters").addEventListener("click", () => {
  activeCategory = "All";
  searchTerm = "";
  searchInput.value = "";
  clearSearch.classList.remove("visible");
  document.querySelectorAll(".category-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.category === "All"));
  renderVideos();
});

grid.addEventListener("click", event => {
  const menu = event.target.closest("[data-menu]");
  if (menu) {
    event.stopPropagation();
    showToast(`More options: ${menu.dataset.menu}`);
    return;
  }
  const card = event.target.closest(".video-card");
  if (card) showToast(`Opening: ${card.dataset.title}`);
});

document.querySelectorAll("[data-nav]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    document.querySelectorAll("[data-nav]").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    showToast(`${link.dataset.nav} selected`);
  });
});

renderVideos();
