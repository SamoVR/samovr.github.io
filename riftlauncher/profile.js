"use strict";

// RIFT Launcher's public profile page. The address and key are public by
// design: the database answers visitors only this one question, and only
// about players who turned their page on.
const SUPABASE = "https://ymicynuphdgtcqsvmdxr.supabase.co";
const KEY = "sb_publishable_Y3Xcdzw6FIcBVgMFa1Prrg_lrY2ZG8-";
const SILHOUETTE = "M12 12.5a4.75 4.75 0 1 0 0-9.5 4.75 4.75 0 0 0 0 9.5zM3.5 22c.6-5 4-7.5 8.5-7.5s7.9 2.5 8.5 7.5z";

// Same names and colours as the launcher (cosmetics.tsx).
const TIERS = [["Steel", "#b9bcc7", "#5b5e6b"], ["Bronze", "#e0a370", "#7a4a26"], ["Silver", "#e8edf5", "#8a94a6"], ["Gold", "#ffd978", "#a8741a"], ["Jade", "#7df0bf", "#17805a"], ["Sapphire", "#7fc4ff", "#1d5bb8"], ["Amethyst", "#cdaaff", "#6a35c2"], ["Crimson", "#ff8a9c", "#a81f3c"], ["Prism", "#a9f0ff", "#b16cff"], ["Radiant", "#fff4c2", "#ff7ad9"]];
const media = (bucket, path) => `${SUPABASE}/storage/v1/object/public/${bucket}/${path.split("/").map(encodeURIComponent).join("/")}`;

const username = new URLSearchParams(location.search).get("u");
const valid = !!username && /^[A-Za-z0-9_]{3,20}$/.test(username);
// No player named: RIFT Launcher has no public page yet, so this goes to
// the RIFT page's "Can I try it?" answer.
if (!valid) location.replace("/work/rift/#faq");

const $ = (id) => document.getElementById(id);
const text = (id, value) => { $(id).textContent = value ?? ""; };
const hours = (seconds) => `${Math.round((seconds || 0) / 360) / 10} h`;

function avatar(player) {
  const box = $("avatar");
  if (player.avatar_path) {
    const image = new Image();
    image.alt = "";
    image.src = media("profile-media", player.avatar_path);
    box.append(image);
    return;
  }
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", SILHOUETTE);
  svg.append(path);
  box.append(svg);
}

function render(player) {
  avatar(player);

  // A player's own colours replace the ones their level gives them, across the whole page.
  const tier = TIERS[Math.min(TIERS.length - 1, Math.floor((player.level || 0) / 10))];
  const page = $("profile");
  page.style.setProperty("--tier", player.colors?.a ?? tier[1]);
  page.style.setProperty("--tier2", player.colors?.b ?? tier[2]);
  if (player.colors) page.classList.add("coloured");

  // An equipped shop background wins over an uploaded banner, the same as in the launcher.
  const preset = (player.background ?? "").split(":")[1] ?? "";
  const cover = $("cover");
  cover.dataset.bg = preset;
  if (!preset && player.background_path) {
    const art = $("cover-art");
    art.src = media("profile-media", player.background_path);
    art.hidden = false;
    cover.classList.add("has-art");
  }

  text("name", player.display_name);
  text("handle", `@${player.username}`);
  text("status", player.status_text);
  text("bio", player.bio);
  text("level", player.level);
  text("tier", `${tier[0]} level`);

  const games = player.games || [], badges = player.badges || [];
  const stats = $("stats");
  for (const [label, value] of [["Play time", hours(player.play_seconds)], ["Games", games.length], ["Badges", badges.length], ["Friends", player.friend_count], ["Profile views", player.views], ["Member since", player.joined]]) {
    const wrap = document.createElement("div");
    const dt = document.createElement("dt"); dt.textContent = label;
    const dd = document.createElement("dd"); dd.textContent = value ?? "";
    wrap.append(dt, dd);
    stats.append(wrap);
  }

  if (player.favorite) {
    $("favorite-block").hidden = false;
    text("favorite-name", player.favorite.name);
    text("favorite-sub", player.favorite.subtitle);
    const art = $("favorite-art");
    if (player.favorite.hero_path) art.src = media("game-art", player.favorite.hero_path); else $("favorite").classList.add("no-art");
    if (player.favorite.logo_path) {
      const logo = $("favorite-logo");
      logo.src = media("game-art", player.favorite.logo_path);
      logo.alt = player.favorite.name;
      logo.hidden = false;
    }
    if (player.favorite.accent) {
      const block = $("favorite");
      block.style.setProperty("--game", player.favorite.accent);
      block.classList.add("themed");
    }
  }

  if (player.artwork?.length) {
    $("artwork-block").hidden = false;
    const wall = $("artwork");
    wall.dataset.count = player.artwork.length;
    for (const path of player.artwork) {
      const link = document.createElement("a");
      link.href = media("profile-media", path);
      link.target = "_blank";
      link.rel = "noopener";
      const image = new Image(); image.alt = ""; image.loading = "lazy"; image.src = link.href;
      link.append(image);
      wall.append(link);
    }
  }

  if (games.length) {
    $("games-block").hidden = false;
    const list = $("games");
    for (const game of games) {
      const row = document.createElement("li");
      if (game.cover_path) { const c = new Image(); c.alt = ""; c.src = media("game-art", game.cover_path); row.append(c); }
      const name = document.createElement("b"); name.textContent = game.name;
      const time = document.createElement("span"); time.textContent = hours(game.play_seconds);
      row.append(name, time);
      list.append(row);
    }
  }

  if (badges.length) {
    $("badges-block").hidden = false;
    const list = $("badges");
    for (const badge of badges) {
      const item = document.createElement("li");
      const name = document.createElement("b"); name.textContent = badge.name;
      const about = document.createElement("span"); about.textContent = badge.description;
      item.append(name, about);
      list.append(item);
    }
  }

  document.title = `${player.display_name} on RIFT Launcher`;
  $("loading").hidden = true;
  $("card").hidden = false;
  requestAnimationFrame(() => page.classList.add("ready"));
}

async function load() {
  document.title = `${username} on RIFT Launcher`;
  let player = null;
  try {
    const response = await fetch(`${SUPABASE}/rest/v1/rpc/public_profile_view`, {
      method: "POST",
      headers: { apikey: KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_username: username }),
    });
    if (response.ok) player = await response.json();
  } catch { /* shown as not found below */ }

  if (!player) {
    $("loading").hidden = true;
    $("missing").hidden = false;
    document.title = "No public page · RIFT Launcher";
    return;
  }
  render(player);
}

if (valid) document.addEventListener("DOMContentLoaded", load);
