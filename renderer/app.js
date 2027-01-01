const $ = id => document.getElementById(id);
const formatBytes = bytes => {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 GB";
  const gb = bytes / (1024 ** 3);
  return `${gb.toFixed(gb >= 10 ? 0 : 1)} GB`;
};

async function loadSystemInfo() {
  $("status").textContent = "Refreshing system information…";
  $("refreshButton").disabled = true;
  try {
    const info = await window.computerBook.getSystemInfo();
    $("cpu").textContent = info.cpu || "Not detected";
    $("cpuCores").textContent = `${info.cpuCores} logical processor cores`;
    $("gpu").textContent = info.gpu || "Not detected";
    $("ram").textContent = formatBytes(info.ramTotal);
    $("ramAvailable").textContent = `${formatBytes(info.ramAvailable)} available`;
    $("os").textContent = info.os || "Unknown OS";
    $("arch").textContent = `${info.arch || "Unknown architecture"} • ${info.hostname || "PC"}`;

    const disks = info.disks || [];
    $("disks").innerHTML = "";
    if (!disks.length) {
      $("disks").textContent = "No storage volumes detected.";
    } else {
      for (const disk of disks) {
        const percent = disk.size > 0 ? Math.min(100, (disk.used / disk.size) * 100) : 0;
        const item = document.createElement("div");
        item.className = "disk-item";
        const name = document.createElement("span");
        name.className = "disk-name";
        name.textContent = disk.mount || "Drive";
        const track = document.createElement("div");
        track.className = "disk-track";
        const fill = document.createElement("div");
        fill.className = "disk-fill";
        fill.style.width = `${percent}%`;
        track.appendChild(fill);
        const size = document.createElement("span");
        size.className = "disk-size";
        size.textContent = `${formatBytes(disk.used)} used / ${formatBytes(disk.size)}`;
        item.append(name, track, size);
        $("disks").appendChild(item);
      }
    }
    $("status").textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
  } catch (error) {
    console.error(error);
    $("status").textContent = "Couldn't read system information. Try refreshing.";
  } finally {
    $("refreshButton").disabled = false;
  }
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("mcb-theme", theme);
  const dark = theme === "dark";
  $("themeIcon").textContent = dark ? "☀" : "☾";
  $("themeLabel").textContent = dark ? "Light mode" : "Dark mode";
}

const savedTheme = localStorage.getItem("mcb-theme");
setTheme(savedTheme === "dark" ? "dark" : "light");
$("themeToggle").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});
$("refreshButton").addEventListener("click", loadSystemInfo);
$("soundButton").addEventListener("click", () => window.computerBook.openSettings("sound"));
$("displayButton").addEventListener("click", () => window.computerBook.openSettings("display"));

loadSystemInfo();
