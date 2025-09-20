let activeBanner = banners.default;
let itemPool = activeBanner.pool;

function switchBanner() {
  const selected = document.getElementById("bannerSelect").value;
  activeBanner = banners[selected];
  itemPool = activeBanner.pool;
  document.getElementById("bannerName").textContent = activeBanner.name;
  updateBannerTimer();
}

function updateBannerTimer() {
  const now = new Date();
  const expiry = new Date(activeBanner.expires);
  const diff = expiry - now;

  if (diff <= 0) {
    document.getElementById("bannerTimer").textContent = "Expired";
    return;
  }

  const h = Math.floor(diff / 1000 / 60 / 60);
  const m = Math.floor((diff / 1000 / 60) % 60);
  const s = Math.floor((diff / 1000) % 60);
  document.getElementById("bannerTimer").textContent =
    `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function populateBannerSelect() {
  const select = document.getElementById("bannerSelect");
  for (let key in banners) {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = banners[key].name;
    select.appendChild(option);
  }
}
