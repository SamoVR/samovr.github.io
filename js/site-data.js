/* ════════════════════════════════════════════════
   SITE DATA - everything shown on the website
   Edit it in admin.html, click Export, and replace this file with the
   downloaded one. (Hand-editing is fine too.) After adding, removing or
   renaming a project, run `node build-pages.mjs` so it gets its own page.
   ════════════════════════════════════════════════ */

// ── DEFAULT CONTENT ──
// Project fields: name, slug, icon / iconType / iconImg, accentColor, shortDesc,
// fullDesc (HTML), langs, tags, status ('complete' | 'wip'), link, images,
// tabs (systems). Optional extras: year, role, featured, videoUrl (YouTube
// showcase), highlights (bullet list), links (more buttons: [label, url]),
// aliases (old slugs that should still reach this project), demo ('samos'
// mounts an interactive replica).
// Systems (tabs) take: title, desc, images, videoUrl, and optionally slug,
// tagline, highlights, demo, latest (shown as "Latest release" on the page).
// Image paths may also point at .mp4 clips; they play inline, muted and looped.
const DEFAULT = {
  "projects": [
    {
      "name": "The Backrooms | AdySYNC",
      "slug": "the-backrooms-adysync",
      "icon": "🔦",
      "iconType": "image",
      "iconImg": "images/backroomslogo.webp",
      "accentColor": "#fbbf24",
      "shortDesc": "A Roblox horror game where I'm the systems programmer: power, lights, doors, protocols and the in-game terminal.",
      "fullDesc": "<p>An ongoing Roblox horror game. I'm the systems programmer, which means the backend is mine:</p><ul><li>a physics-based generator system with fuel consumption, fan physics and live status screens</li><li>a light system for global and area-specific blackouts, driven by CollectionService</li><li>a modular time door system</li><li>SAM-OS, an in-world terminal built on CMDR that runs remote door lockdowns and a protocol system with layered authorization</li></ul><p>Each system is modular and documented, so new features plug in without touching the core. The server checks every action, so a modified client can't fake one. The write-ups below go through how the systems work, and SAM-OS has a replica you can type into right here.</p>",
      "langs": "Lua, Roblox Studio",
      "tags": "Game Dev, UI",
      "status": "wip",
      "year": "2025 – now",
      "role": "Systems Programmer",
      "featured": true,
      "link": "https://www.roblox.com/games/10720776665/The-Backrooms-AdySYNC",
      "highlights": [
        "A SAM-OS replica you can try in your browser",
        "The server checks every action",
        "Terminal built on CMDR",
        "Generators with fuel and fan physics"
      ],
      "images": [
        "images/backrooms1.webp",
        "images/backrooms2.webp",
        "images/backrooms3.webp",
        "images/backrooms4.webp"
      ],
      "tabs": [
        {
          "title": "SAM-OS Terminal",
          "slug": "sam-os-terminal",
          "tagline": "The in-game terminal for doors, protocols and alerts",
          "desc": "<p>SAM-OS is the in-game terminal that runs the facility: door lockdowns, security protocols and site-wide alerts. It's a retro amber CRT terminal built on <b>CMDR</b>, which I restyled and extended for the game, down to a custom progress line.</p><h3>Three layers</h3><ul><li><b>The terminal</b> only draws things: output, a blinking cursor, an autocomplete dropdown. It has no idea what a door is.</li><li><b>CMDR</b> checks the typed command and its arguments, then runs the command's code on the server, so nobody can unlock doors by editing their own client.</li><li><b>The door and protocol systems</b> live in the map and know how to change state, with the right animation, sound and checks.</li></ul><blockquote>Each layer only talks to the one below it, through a tag, an attribute or an event name. Adding a door or a protocol is a data change; the code stays as it is.</blockquote><h3>Remote doors</h3><p>Doors are tagged <code>RemoteDoor</code> and looked up by their <code>Codename</code> attribute, which also feeds autocomplete. A dispatch table picks the handler from the door's <code>Type</code>: <b>Heavy</b> is a slab that lifts, <b>PPR</b> slides along its own facing, and <b>EmergencyBlast</b> splits into two halves with a bell, prelocks and flashing alarms.</p><p><code>lockdown * true</code> seals the whole facility, and every door gets its own progress bar. Doors that are busy, already in that state or marked <code>Broken</code> are skipped and listed in a summary. Each door keeps its state on itself, so any number of them can move in the same frame.</p><h3>Protocols and authorization</h3><p>Protocols are site-wide alert levels from Green to Contingency. Only one can be active, so activating a new one replaces the old one. Access has two layers: a whitelist (username, then team, then group rank) decides who can run <code>protocol</code> at all, and each protocol sets its own minimum rank on top of that. Activating one just writes a level number, and the directive screens around the map react to it on their own.</p><h3>Terminals in the world</h3><p>Any model tagged <code>Terminal</code> gets a proximity prompt automatically, even if it's tagged at runtime. The GUI is built fresh on every client instead of cloned, so each player gets live animations (scan sweep, pulsing status, session clock), and a single <code>THEME</code> table drives the whole look.</p>",
          "videoUrl": "https://youtu.be/IFKqM6eMltk",
          "demo": "samos",
          "highlights": [
            "CMDR checks every command, the server runs it",
            "Three door types behind one dispatch table",
            "Facility-wide lockdown with a progress bar per door",
            "Two layers of protocol authorization"
          ],
          "images": [
            "images/backrooms5.webp",
            "images/backrooms6.webp",
            "images/backrooms7.webp",
            "images/backrooms8.webp"
          ]
        },
        {
          "title": "Generator System",
          "slug": "generator-system",
          "tagline": "Area power, fuel and fan physics",
          "desc": "<p>Each area gets its power from generator objects tagged with attributes (<code>ID</code>, <code>Area</code>, <code>Enabled</code>, <code>FuelLevel</code>). Fuel burns faster the harder the fans are working, and the fans speed up and slow down smoothly instead of snapping.</p><p>Status screens show the fuel level in real time, colour-coded Normal, Danger or Critical. Players refuel with gas cans through their own refuel UI, and there's a dev dashboard for watching every generator live.</p>",
          "videoUrl": "https://youtu.be/K98QBrEiATU",
          "images": [
            "images/backrooms9.webp"
          ]
        }
      ]
    },
    {
      "name": "RIFT",
      "slug": "rift",
      "aliases": ["rift-render-engine"],
      "icon": "🎮",
      "iconType": "image",
      "iconImg": "images/rift-echo.webp",
      "accentColor": "#8b84ff",
      "shortDesc": "A game engine and editor for Windows that I'm building on my own in C++ and OpenGL. You script it in Lua, the way you would in Roblox Studio.",
      "fullDesc": "<p>RIFT is a game engine built around the workflow Roblox Studio made familiar: an Explorer, Properties, parts and Lua. You build in the editor, press Play to test as a client and a server, and turn the result into a game that runs by itself.</p><p>It started as a school project in 2025 and it's still a one-person project. I work on all of it, from the renderer and the editor to the networking and the scripting API.</p><h3>What it does</h3><ul><li><b>A Studio-style editor.</b> Move, rotate and scale with snapping, insert parts and ready-made pieces, edit every property, undo anything.</li><li><b>Lua scripting.</b> <code>workspace</code>, <code>Instance.new</code>, <code>Touched</code>, <code>TweenService</code>, <code>task.wait</code>: the API Roblox developers know, with errors that point at the line.</li><li><b>Client and server.</b> Scripts and LocalScripts, RemoteEvents and RemoteFunctions, live replication. Switch between the client's and the server's view while you play.</li><li><b>Online multiplayer.</b> One player hosts and others join by address, over the internet or a local network. Dedicated servers run with no window and no player of their own.</li><li><b>Physics.</b> Jolt Physics under the hood: falling, bouncing, welded models, moving platforms that carry players, raycasts.</li><li><b>GUI, sound and models.</b> ScreenGuis with buttons and images, positional sound, and 3D models imported from OBJ, FBX, glTF, GLB and MagicaVoxel.</li><li><b>Standalone builds.</b> Build Game packs a project into its own protected game. Players unzip it and play, with nothing else to install.</li><li><b>Git built in.</b> Every project can be a repository: commit, browse history, branch, and push to GitHub from inside the editor.</li><li><b>Sandboxed scripts.</b> No file system, no network, and a time limit on runaway loops. A place from someone else opens in safe mode until you trust it.</li></ul>",
      "langs": "C++, OpenGL, GLSL, Lua, Jolt Physics, Dear ImGui",
      "tags": "Graphics, Tools",
      "status": "wip",
      "year": "2025 – now",
      "role": "Solo developer, independent project",
      "link": "https://github.com/SamoVR/RiftEngine/blob/main/docs/SCRIPTING.md",
      "links": [
        ["Support on Ko-fi", "https://ko-fi.com/samovr"],
        ["Editor guide", "https://github.com/SamoVR/RiftEngine/blob/main/docs/GUIDE.md"],
        ["Changelog", "https://github.com/SamoVR/RiftEngine/blob/main/CHANGELOG.md"]
      ],
      "highlights": [
        "Explorer, Properties and Lua, like Roblox Studio",
        "Client and server, with online multiplayer",
        "Jolt physics, GUI, sound and model import",
        "Built games run on their own, with nothing to install"
      ],
      "images": [
        "images/rift-game-canyon.webp",
        "images/rift-editor.webp",
        "images/rift-scripting.webp",
        "images/rift-play.webp",
        "images/rift-game-first-light.webp",
        "images/rift-game-threshold.webp"
      ],
      "tabs": [
        {
          "title": "Lua Scripting",
          "slug": "scripting",
          "tagline": "The API Roblox developers already know",
          "desc": "<p>Scripts live in plain <code>.lua</code> files next to the scene, so they can be edited in RIFT or in VS Code. Errors show the script and the line, and one click takes you there. This one spins a coin and gives it to whoever touches it:</p><pre><code>-- Spins, and gives a coin to whoever touches it.\nlocal coin = script.Parent\nlocal Players = game:GetService(\"Players\")\n\ngame:GetService(\"RunService\").Heartbeat:Connect(function(dt)\n    coin.CFrame = coin.CFrame * CFrame.Angles(0, dt * 2, 0)\nend)\n\ncoin.Touched:Connect(function(hit)\n    local player = Players:GetPlayerFromCharacter(hit.Parent)\n    if not player then return end\n    local coins = player.leaderstats.Coins\n    coins.Value = coins.Value + 1\n    coin:Destroy()\nend)</code></pre><h3>What's there</h3><ul><li>Scripts on the server, LocalScripts on the client</li><li>RemoteEvents, RemoteFunctions and BindableEvents</li><li>TweenService, CollectionService, DataStoreService</li><li>CFrame, Vector3, Color3, UDim2, Enum and friends</li></ul>",
          "images": [
            "images/rift-scripting.webp"
          ]
        },
        {
          "title": "Version History",
          "slug": "history",
          "tagline": "From a school project to an engine",
          "desc": "<p>Dates are when each version was tagged.</p><ul><li><b>April 2025, a school project.</b> The first version was a scene editor and renderer in C++ and OpenGL.</li><li><b>October 2026, 0.1, the first beta.</b> RIFT moves into its own repository and becomes an engine: a Studio-style editor, Lua scripting, Jolt physics, characters, and games that run as a client and a server.</li><li><b>October 2026, 0.3.</b> Source control inside the editor: staging, diffs, branches and a history graph.</li><li><b>November 2026, 0.5.</b> Online multiplayer with dedicated servers. A world of 30,000 parts costs five times less to keep running when nothing moves.</li><li><b>November 2026, 0.6.</b> Games build into one encrypted file, bad network data can no longer crash a host, and the world gets clouds and weather.</li><li><b>November 2026, 0.7.</b> Fire, smoke and explosions that flow around parts, an effects workbench, a materials panel and inverse kinematics.</li><li><b>December 2026, 0.8.</b> A leaner engine: ledge grabs, fall damage, healing and sprinting move out of the core and into ready-made scripts.</li><li><b>December 2026, 0.8.6 to 0.8.9.</b> Badges, voxels you can carve and break, Build Game for Steam and for testers, and a redesigned editor.</li></ul>",
          "images": [
            "images/rift-editor.webp",
            "images/rift-game-first-light.webp"
          ]
        },
        {
          "title": "The First Version",
          "slug": "first-version",
          "aliases": ["scene-editor", "animation-timeline"],
          "tagline": "The render engine and scene editor it grew out of",
          "desc": "<p>RIFT started as a school project and kept growing until it was a full render engine with its own scene editor. I built it alone in C++, with OpenGL for rendering, ImGui for the interface, json for scene files and stb_image for textures.</p><p>It had a scene hierarchy, transform controls for position, rotation and scale, texture mapping, an animation timeline with keyframe curves, a property inspector, and scene saving and loading. I wrote every system myself, because the whole point was to learn how an engine works on the inside. Most of today's engine grew out of that code, with some major rewriting along the way.</p><h3>Scene editor</h3><p>An object list that showed the scene hierarchy, a 3D viewport and a property inspector. You could add, duplicate or remove objects while it ran, and each object kept its own name, transform and texture, all editable live.</p><h3>Animation timeline</h3><p>The timeline sat under the viewport. You keyed position, rotation and scale on X, Y and Z and previewed the result in real time. Each curve was drawn as a coloured spline with keyframe handles you could drag.</p><p><a href=\"https://github.com/SamoVR/SamosCircus2/tree/master/RenderEngine\" target=\"_blank\" rel=\"noopener noreferrer\">Source of the first version on GitHub</a></p>",
          "images": [
            "images/rift5.webp",
            "images/rift4.webp",
            "images/rift3.webp",
            "images/rift2.webp",
            "images/rift1.webp"
          ]
        },
        {
          "title": "Questions",
          "slug": "faq",
          "tagline": "Can I try it, is it free, is it made by Roblox?",
          "desc": "<h3>Can I try it?</h3><p>Not by yourself yet. RIFT installs and updates through a custom launcher I'm building next to it, and that isn't ready to show. If you'd like to try RIFT early, <a href=\"/#contact\">send me a message</a>.</p><h3>Is RIFT free?</h3><p>Yes. RIFT is free to use, and so are the games you make with it.</p><h3>Is it made by Roblox?</h3><p>No. RIFT is an independent engine whose editor and scripting API are modelled on Roblox Studio, so the skills carry over. It is not affiliated with or endorsed by Roblox Corporation, and it does not connect to Roblox.</p><h3>Is it multiplayer?</h3><p>Yes. Games run as a client and a server with RemoteEvents and replication, like Roblox. There are no servers to find or rent: someone has to host.</p><h3>Can games be played without RIFT?</h3><p>Yes. Players unzip a built game and play it. They need no installer, and no account to play on their own. During the closed beta, joining someone else's game online needs a free RIFT account.</p><h3>Does it run on Mac or Linux?</h3><p>Not yet. RIFT is made for Windows 10 and 11 (64-bit) with an OpenGL 3.3 graphics card, which almost every PC from the last decade has.</p>",
          "images": []
        }
      ]
    },
    {
      "name": "SCPF | Artemis",
      "slug": "scpf-artemis",
      "icon": "🧬",
      "iconType": "image",
      "iconImg": "images/artemislogo.webp",
      "accentColor": "#d4a017",
      "shortDesc": "Actor developer and one of the main programmers on a large SCP Foundation game on Roblox.",
      "fullDesc": "<p>I worked on Vistrim's SCPF: Artemis as an actor developer and one of the core programmers. I scripted and integrated a long list of SCP entities, SCP-610-1 (\"Flesh that Hates\") among them, and built or worked on the mining, infection, fire, fall damage, ambience, area and cloak systems.</p><p>Fall damage tracks how far your character drops on the Y axis, against configurable thresholds between 15 and 110 studs. The server decides the damage, so exploiters can't get around it, and a hard landing plays a kneeling animation on the client.</p>",
      "langs": "Lua, Roblox Studio",
      "tags": "Game Dev",
      "status": "complete",
      "year": "2023 – 2024",
      "role": "Actor Developer & Programmer",
      "link": "https://www.roblox.com/communities/16228589/Artemis-Special-Containment-Procedures-Foundation",
      "highlights": [
        "8 SCP entities scripted and integrated",
        "Fall damage decided on the server",
        "Mining, infection, fire and cloak systems"
      ],
      "images": [
        "images/artemis1.webp",
        "images/artemis2.webp",
        "images/artemis3.webp",
        "images/artemis4.webp"
      ],
      "tabs": [
        {
          "title": "SCP-610",
          "desc": "<p>SCP-610's main abilities, like its roar and its attack.</p><p>The models and animations for these entities were made by other people. The scripting is mine.</p>",
          "images": [
            "images/scp1.webp",
            "images/scp2.webp",
            "images/scp3.webp"
          ]
        }
      ]
    },
    {
      "name": "Innovation HQ 3.0",
      "slug": "innovation-hq",
      "icon": "🏢",
      "iconType": "image",
      "iconImg": "images/innohqlogo.webp",
      "accentColor": "#38bdf8",
      "shortDesc": "Lead programmer on an ongoing Roblox project, from small scripted events up to full game systems.",
      "fullDesc": "<p>I've been the lead programmer on Innovation HQ 3.0 since May 2024. The scripting architecture for the whole project is mine, from simple scripted events to complete systems like doors, infection and nametags.</p><p>The game is still in active development, so everything is built to be modular and easy to extend.</p>",
      "langs": "Lua, Roblox Studio",
      "tags": "Game Dev",
      "status": "wip",
      "year": "2024 – now",
      "role": "Lead Programmer",
      "link": "https://www.roblox.com/games/18489578811/Innovation-Inc-Reimagined-HQ-3-0",
      "highlights": [
        "Lead programmer since May 2024",
        "Door, infection and nametag systems",
        "Modular systems that are easy to extend"
      ],
      "images": [
        "images/innohq3.webp",
        "images/innohq1.webp",
        "images/innohq2.webp"
      ],
      "tabs": []
    },
    {
      "name": "Samo's Scripting Place",
      "slug": "samos-scripting-place",
      "icon": "💻",
      "iconType": "image",
      "iconImg": "images/sspicon.webp",
      "accentColor": "#ff5c6c",
      "shortDesc": "My Roblox sandbox for the systems I build in my free time.",
      "fullDesc": "<p>My personal Roblox place, where I put the systems and experiments I build in my free time, from gameplay mechanics to the more technical scripting.</p><p>The biggest thing in it right now is the reworked Soul System, plus a HUD that ties every system in the place together.</p>",
      "langs": "Lua, Roblox Studio",
      "tags": "Game Dev, Tools, UI",
      "status": "wip",
      "role": "Solo developer",
      "link": "https://www.roblox.com/games/16847910715/Samos-Scripting-Place",
      "highlights": [
        "Reworked soul and demon system with 4 abilities",
        "Place-wide HUD any script can plug into",
        "Raycast field-of-view visualizer",
        "Personal R&D sandbox"
      ],
      "images": [
        "images/soulsys3.webp",
        "images/soulsys2.webp",
        "images/ssp.webp",
        "images/soulsys.mp4",
        "images/vissys.mp4"
      ],
      "tabs": [
        {
          "title": "Soul System",
          "slug": "soul-system",
          "latest": true,
          "tagline": "Leave your body as a soul or a demon",
          "desc": "<p>Get torn out of your body as a <b>Soul</b> or a <b>Demon</b>. A glowing path leads back to your body, and the world fogs over the further you stray. Spirits can see each other and anything tagged <code>SoulObject</code>, and only they can stand on it.</p><p>This is a full rewrite of my old soul system: same idea, rebuilt from scratch so the old bugs can't come back.</p><h3>Demons</h3><ul><li><b>Devour</b> (hold R) a soul for Power. The victim gets a warning and can run.</li><li><b>Possess</b> (hold Q) an empty body. Its owner can hold E to tear you back out.</li><li>Four abilities unlock by tier as your Power grows. <b>Soul Chains</b> drags a soul to you and roots it, <b>Dread Howl</b> stuns nearby souls and scares the living with flickering lights, <b>Desecrate</b> drops a sigil that strips sacred objects of their Level, and <b>Manifest</b> makes you visible and solid, with a Rend attack.</li><li>Objects tagged <code>Sacred</code> burn demons and push them away, harder the higher their Level. While you're possessing someone, sacred ground loosens your grip on the body instead.</li></ul><h3>Fixed for good</h3><ul><li>Your character is never swapped or respawned during a transition. It turns into the spirit in place and gets every property back exactly; the body left behind is a clone.</li><li>Possession welds the stolen body onto the invisible spirit and mirrors your animation onto it, so leaving a body can't delete it or respawn you.</li><li>The ragdoll works on both Motor6D and the new avatar joint rigs. Joints are released instead of destroyed, limbs can't sink into the floor, and you never get stuck unable to move after getting up.</li></ul><h3>How it looks</h3><p>When you leave your body, a soft copy of you rises off it with spirals of light. When you possess one, the body convulses and gets hauled upright like a puppet. The demon aura grows with every tier and ends as a burning fallen angel with a halo. Die as a demon and a pentagram opens under you, chains drag you down and hell erupts. Every effect comes from a shared VFX library, recoloured to the theme: demon red, soul blue, holy gold.</p>",
          "videoUrl": "",
          "highlights": [
            "Soul or Demon, with a path back to your body",
            "Devour, possess, and 4 tiered demon abilities",
            "Sacred objects that burn and repel demons"
          ],
          "images": [
            "images/soulsys3.webp",
            "images/soulsys2.webp",
            "images/soulsys.mp4"
          ]
        },
        {
          "title": "Place HUD",
          "slug": "place-hud",
          "tagline": "One HUD for every system in the place",
          "desc": "<p>An always-on HUD for the whole place, built from one config module so every system can plug into it.</p><ul><li><b>Title panel</b> (top left) with the place name and a tag chip.</li><li><b>Status list</b> (top right): Vision, Spirit, and anything else that registers itself.</li><li><b>Notifications</b>: a shared feed under the status list, which the server can push to everyone.</li><li><b>Vitals</b> (bottom centre): health, plus Power and tier while you're a demon. It replaces the default Roblox health bar.</li><li><b>Keybind bar</b>: system keys like Vision and Reality Rift, plus the demon abilities and their cooldowns while you're a demon.</li></ul><p>When you're out of your body, the accent colour follows your form and the soul system's hold prompts sit right above the bar. Any script can use it with one line, like <code>PlaceHud.notify(\"Saved!\", \"Success\")</code>, or <code>Hud.notifyAll(\"Event starting!\", \"Warning\")</code> from the server.</p>",
          "videoUrl": "",
          "highlights": [
            "Status list, notifications, vitals and a keybind bar",
            "Follows your soul or demon form",
            "One-line API from any client or server script"
          ],
          "images": [
            "images/soulsys3.webp",
            "images/soulsys2.webp"
          ]
        },
        {
          "title": "Vision System",
          "slug": "vision-system",
          "tagline": "See exactly what another player sees",
          "desc": "<p>Press V, hover over a player and click them, and the system raycasts from their camera to draw exactly what they can see. It works in first and third person.</p><p>It's still a raw prototype, but it has plenty of possible uses, like checking whether a player can see you or whether something is blocking their view.</p>",
          "videoUrl": "",
          "images": [
            "images/vissys.mp4"
          ]
        }
      ]
    }
  ],
  "about": [
    {
      "label": "Background",
      "content": "I've been programming for over four years, in two worlds: native C++ with OpenGL, and Lua on Roblox. I'm studying Computer Science, where C++ is my main language and Kotlin is next. I like code that's fast, readable and documented, and I'd rather finish one system properly than start three.",
      "width": "full"
    },
    {
      "label": "What I focus on",
      "content": "Game systems for Roblox in Lua, real-time graphics, modular frameworks and low-level C++.",
      "width": "normal"
    },
    {
      "label": "What I use day to day",
      "content": "C++ with OpenGL, Lua in Roblox Studio, Git, Visual Studio and VS Code.",
      "width": "normal"
    }
  ],
  "skills": [
    {
      "title": "Languages",
      "skills": [
        { "name": "Lua", "level": 92, "color": "#7f77dd" },
        { "name": "C++", "level": 82, "color": "#7f77dd" },
        { "name": "PHP", "level": 77, "color": "#7f77dd" },
        { "name": "Python", "level": 71, "color": "#7f77dd" },
        { "name": "JavaScript", "level": 67, "color": "#7f77dd" },
        { "name": "GLSL", "level": 65, "color": "#7f77dd" },
        { "name": "C#", "level": 62, "color": "#7f77dd" },
        { "name": "Kotlin", "level": 42, "color": "#7f77dd" }
      ]
    },
    {
      "title": "Graphics and engines",
      "skills": [
        { "name": "Roblox Studio", "level": 95, "color": "#7f77dd" },
        { "name": "OpenGL", "level": 82, "color": "#7f77dd" },
        { "name": "Unity", "level": 60, "color": "#7f77dd" },
        { "name": "Unreal Engine", "level": 24, "color": "#7f77dd" }
      ]
    },
    {
      "title": "Tools",
      "skills": [
        { "name": "Visual Studio", "level": 90, "color": "#7f77dd" },
        { "name": "VS Code", "level": 86, "color": "#7f77dd" },
        { "name": "Git", "level": 85, "color": "#7f77dd" },
        { "name": "Autodesk Fusion", "level": 75, "color": "#7f77dd" }
      ]
    }
  ],
  "experience": [
    {
      "company": "The Backrooms | AdySYNC",
      "years": "2025 – now",
      "role": "Systems programmer, Roblox",
      "desc": "I design and build the core systems for a Roblox horror game: a physics-based generator system with fuel consumption and fan mechanics, a modular light system for area blackouts, time doors, a protocol system with layered authorization, and a terminal framework on top of the CMDR command library. Each one is modular, documented and easy to extend.",
      "tags": "Lua,Roblox Studio,Game Systems,CMDR,UI,Modular Architecture"
    },
    {
      "company": "Innovation HQ 3.0",
      "years": "May 2024 – now",
      "role": "Lead programmer, Roblox",
      "desc": "Lead programmer on an ongoing Roblox project. The scripting architecture is mine, from simple scripted events to full systems like doors, infection and nametags.",
      "tags": "Lua,Roblox Studio,Game Systems,Scripting"
    },
    {
      "company": "SCPF | Artemis",
      "years": "Jul 2023 – Mar 2024",
      "role": "Actor developer and programmer, Roblox",
      "desc": "Actor developer and one of the main programmers on Vistrim's SCPF: Artemis. I scripted and integrated SCP-457, SCP-662, SCP-610-1, SCP-610-2, SCP-610-4, SCP-963, SCP-034 and SCP-504, and worked on the core gameplay systems: mining, infection, fire, anomaly actors, ambience, areas, fall damage and cloaking.",
      "tags": "Lua,Roblox Studio,Actor Development,Game Systems"
    },
    {
      "company": "Personal projects",
      "years": "2022 – now",
      "role": "Systems and graphics programmer",
      "desc": "Native C++ applications, mostly real-time 3D graphics with OpenGL. The biggest is RIFT, which started as a school scene editor and grew into a game engine with a Studio-style editor, Lua scripting, physics and online multiplayer. Next to it sits Samo's Scripting Place, my sandbox of Roblox systems built for fun.",
      "tags": "C++,OpenGL,GLSL,ImGui,Visual Studio,Git,Lua,Roblox Studio"
    }
  ],
  "contact": [
    {
      "label": "Discord",
      "value": "samo_vr",
      "icon": "💬",
      "action": "copy"
    },
    {
      "label": "Email",
      "value": "samovr.main@gmail.com",
      "icon": "📧",
      "action": "copy"
    },
    {
      "label": "GitHub",
      "value": "https://github.com/SamoVR",
      "icon": "🐙",
      "action": "open"
    }
  ],
  "settings": {
    // Headings and short texts for each page section (Admin → Homepage)
    "sections": {
      "about": {
        "tag": "About",
        "title": "Who I am",
        "lede": "Where I come from and what I work on."
      },
      "projects": {
        "tag": "Work",
        "title": "Things I've built",
        "lede": "Every project has its own page with screenshots, videos and write-ups of the systems behind it. SAM-OS even runs in your browser."
      },
      "experience": {
        "tag": "Experience",
        "title": "Where I've worked",
        "lede": "Teams I've written systems for, newest first."
      },
      "skills": {
        "tag": "Skills",
        "title": "Languages and tools",
        "lede": "What I use, and how well I know it."
      },
      "terminal": {
        "tag": "Terminal",
        "title": "A small shell",
        "lede": "It's a real one, just tiny. Click it and type <code>help</code>."
      },
      "contact": {
        "tag": "Contact",
        "title": "Get in touch",
        "lede": "I'm open to freelance work and collaborations, and always happy to talk code."
      },
      "footer": {
        "note": "Systems & Graphics Programmer"
      }
    },
    "hero": {
      "eyebrow": "Systems & Graphics Programmer",
      "bio": "I build game systems in Lua for Roblox and graphics code in C++ with OpenGL. I've been at it for over four years, on Roblox games with millions of visits and on a game engine of my own.",
      "roles": [
        "write Lua by day.",
        "write C++ by night.",
        "keep game logic on the server.",
        "document what I build."
      ],
      "stats": [
        { "value": "4", "suffix": "+", "label": "Years programming" },
        { "value": "2.9", "suffix": "M+", "label": "Game visits" },
        { "auto": "projects", "label": "Projects" },
        { "auto": "systems", "label": "Systems written up" }
      ]
    },
    // Snippets typed out by the editor card in the hero. Short excerpts:
    // the RIFT one is the engine's own example script, the others are
    // simplified sketches of the systems described on the project pages.
    "heroCode": [
      {
        "file": "CoinScript.lua",
        "lang": "lua",
        "code": "-- RIFT: spins, and gives a coin to whoever touches it.\nlocal coin = script.Parent\nlocal Players = game:GetService(\"Players\")\n\ngame:GetService(\"RunService\").Heartbeat:Connect(function(dt)\n\tcoin.CFrame = coin.CFrame * CFrame.Angles(0, dt * 2, 0)\nend)\n\ncoin.Touched:Connect(function(hit)\n\tlocal player = Players:GetPlayerFromCharacter(hit.Parent)\n\tif not player then return end\n\tlocal coins = player.leaderstats.Coins\n\tcoins.Value = coins.Value + 1\n\tcoin:Destroy()\nend)"
      },
      {
        "file": "RemoteDoors.lua",
        "lang": "lua",
        "code": "-- SAM-OS: one Open/Close per door type, picked by attribute.\nlocal handlers = {\n\tHeavy = HeavyDoor,\n\tPPR = SlidingDoor,\n\tEmergencyBlast = BlastDoor,\n}\n\nlocal function setDoor(door, open)\n\tif door:GetAttribute(\"Broken\") then return \"skipped\" end\n\tlocal handler = handlers[door:GetAttribute(\"Type\")]\n\tif not handler then return \"unknown type\" end\n\treturn handler.set(door, open)\nend"
      },
      {
        "file": "Object.cpp",
        "lang": "cpp",
        "code": "// From RIFT's first version: draws one object\nvoid Object::draw(Shader& shader, Camera& camera) const {\n    shader.use();\n\n    const glm::mat4 modelMatrix = getGlobalTransform();\n    shader.setMat4(\"model\", modelMatrix);\n\n    if (texture && texture->isValid()) {\n        texture->bind();\n        shader.setInt(\"hasTexture\", 1);\n    }\n    else {\n        shader.setVec3(\"color\", color);\n        shader.setInt(\"hasTexture\", 0);\n    }\n\n    glBindVertexArray(VAO);\n    glDrawArrays(GL_TRIANGLES, 0, vertexCount);\n}"
      }
    ],
    "terminalEnabled": true,
    "terminalTitle": "guest@samo_vr: ~",
    "terminalLines": [
      {
        "type": "cmd",
        "text": "whoami"
      },
      {
        "type": "out",
        "text": "Samo_VR, programmer. Lua by day, C++ by night."
      },
      {
        "type": "comment",
        "text": "WHERE IS MY COFFEE?!!"
      },
      {
        "type": "cmd",
        "text": "cat skills.txt"
      },
      {
        "type": "out",
        "text": "C++, OpenGL, GLSL, Lua, Roblox Studio, Git"
      },
      {
        "type": "cmd",
        "text": "./build.sh --release"
      },
      {
        "type": "out",
        "text": "Compiling..."
      },
      {
        "type": "out",
        "text": "Compiled & Released!"
      }
    ],
    "cursorEffect": false,
    "lockdown": false,
    "lockdownMsg": "This portfolio is private for now. Check back soon.",
    "scrollReveal": true,
    "heroReveal": true,
    "progressBar": true,
    "cardImagePreview": true,
    "konamiEnabled": true,
    "currentlyBuilding": "Currently scripting",
    "statusBadgeEnabled": true,
    "notFound": {
      "title": "404",
      "heading": "Lost in the build folder.",
      "message": "There's nothing at this address. It might have been moved or renamed, or it never got built in the first place.",
      "buttonText": "Back to the homepage",
      "buttonLink": "/"
    }
  },
  passHash: 'ae525700ade5816c4f1f74dcd5988c4af7b1212e5535e21a518eaa7b8219d0df'
};
