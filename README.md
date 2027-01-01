# AI PromptForge & Persona Architecture

## Overview

**AI PromptForge / Persona Engine** is a modular prompt engineering and creative character synthesis platform for cinematic visual generation, narrative worldbuilding, and prompt composition—now with built-in **Cloudflare Workers AI** and **Pruna AI** image generation proxies supporting FLUX.1, FLUX.2, Leonardo Phoenix/Lucid, SDXL, DreamShaper, P-Image, P-Image Edit, P-Image 2, P-Image Ideogram, Z-Image Turbo, FLUX Klein 4B, Qwen Image, and Wan Image Small, including **reference image uploads** and **Folder Gallery picking** on FLUX.2 [klein] 9B and Pruna AI.

All prompt editing, block management, studio generators, and **Folder Gallery** browsing/filtering run anytime; optional live image generation, **AI Image Models**, editing image tags, and deleting saved images from `gallery/` remain hidden behind an **Enable Image Generation** software switch until unlocked with a server-verified password, and route through either `/api/cloudflare/*` (Node/Express `server.ts`) or `imagegen.php` (automatically copied into `dist/imagegen.php` for Apache/cPanel PHP hosting) using `CLOUDFLARE_ACCOUNT_ID`/`CLOUDFLARE_API_TOKEN` and/or `PRUNA_API_KEY`.

---

## How the Editor Works

The PromptForge Editor is structured around a non-destructive, block-based prompt construction methodology that lets creators assemble, refine, and version prompt architectures with precision.

```
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│                                   PROMPTFORGE WORKSPACE                                  │
├──────────────────────────┬────────────────────────────────────┬──────────────────────────┤
│    NAVIGATION & MODES    │        CENTRAL PROMPT CANVAS       │      VAULT & HISTORY     │
├──────────────────────────┼────────────────────────────────────┼──────────────────────────┤
│  [Layout]  Editor        │  • Dynamic Resizing Text Editor    │  • Saved Prompt Vault    │
│  [User]    Persona Forge │  • 1-Click Copy with Feedback      │  • Recent Prompt History │
│  [Moon]    Surrealism    │  • Save Prompt to Block Library    │  • One-Click Restoration │
│  [Mount]   Landscape     │  • Real-Time Character & Word Count│  • Permanent Storage     │
│  [Rabbit]  Nature        │  • Dice Randomizer / Shuffler      │                          │
│  [Rocket]  Sci-Fi        ├────────────────────────────────────┴──────────────────────────┤
│  [Nav]     Drone FPV     │                     QUICK CANVAS ACTIONS                      │
│  [Shield]  Marvel/Heroes │  [Copy to Clipboard]  [Save as Block]  [Save to Vault]        │
│  [Clapper] Film Sets     │                                                               │
│  [Shirt]   Costumes      │                                                               │
│  [Scan]    Char Sheet    │                                                               │
│  [Wrench]  Props         │                                                               │
│  [Repeat]  Loop Batch    │                                                               │
├──────────────────────────┴───────────────────────────────────────────────────────────────┤
│                                  MODULAR BLOCK LIBRARY                                   │
│  • Seeded Default Library: Camera Choreography + 20 Characters, 20 Places, 20 Styles     │
│  • Categorized Folder Taxonomy & Full-Text Search                                         │
│  • Additive / Subtractive 1-Click Prompt Insertion & Duplicate Prevention                 │
│  • Custom Snippet Creation, Starred Favorites, and JSON Export / Import                  │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

### 1. Workspace Navigation & Studio Modes

The left navigation rail allows instant toggling between the core editor and specialized thematic generation studios:

- **Editor Mode (`Layout`)**: The master prompt composition environment with full access to the prompt canvas and block library.
- **Persona Forge (`UserCircle`)**: The deep character design suite featuring 20 genres, 400 bespoke roles, tailored attire, unique props, 16 physical trait dimensions, and a **Text / JSON** output switcher for generating either a clean plain-text prompt or a structured JSON Persona schema.
- **Surrealism Studio (`Moon`)**: Dedicated generator for metaphysical concepts, non-Euclidean architectures, and dreamlike lighting.
- **Landscape Studio (`Mountain`)**: Biome synthesizers, atmospheric lighting, terrain morphologies, and weather conditions.
- **Nature Studio (`Rabbit`)**: Macro flora, wildlife behaviors, dynamic habitats, and botanical photography styles.
- **Sci-Fi Studio (`Rocket`)**: Cyberpunk mega-structures, deep-space orbital stations, hard sci-fi tech, and extraterrestrial biosystems.
- **Drone FPV Studio (`Navigation`)**: Aerial choreography, flight trajectories, camera gimbal pitches, and speed profiles.
- **Marvel & Superhero Studio (`Shield`)**: Hero archetypes, comic-accurate suits, kinetic energy FX, and superpower signatures.
- **Sets Studio (`Clapperboard`)**: Modeled on the Landscape generator for actor-free film sets, soundstage backdrops, and dressed locations with practical props across 12 film genres (Noir & Crime, Sci-Fi & Cyberpunk, Period & Historical, Horror & Gothic, Western, Fantasy & Mythic, Action & Thriller, Drama & Contemporary, Space Opera, Post-Apocalyptic, Mystery & Detective, and Musical & Retro), with an **Empty Set Locked** toggle that keeps actors and people out of the prompt.
- **Costumes Generator (`Shirt`)**: Modeled on Persona to construct headless 3-column full-length film costume reference sheet prompts (`FRONT`, `SIDE`, `BACK` at identical scale, with `@image1` skin tone and optional hair-color matching). Reuses Persona's 20 genres, 400 roles, role-specific outfits/props, heights, builds, and skin tones alongside dedicated blocks for main garment, collar (auto-adds the empty dark opening clause), armour/layers, waist, cape/extra layer, footwear, gloves, weapon/prop placement, 3–4 color palette, wear/texture, and per-panel visibility. Includes live placeholder counter, Randomize, Reset, Copy, Save Block, and Editor sync.
- **Character Sheet Generator (`ScanFace`)**: Modeled on Persona to construct collarbone-up 3-column character reference sheet prompts (`FRONT`, left-profile `SIDE`, `BACK` at identical scale with bare neck/shoulders/collarbones). Reuses Persona's origins, skin tones, face shapes, eye colors, hair colors, hair textures, and hair lengths alongside dedicated blocks for age, opening label (`YOUNG WOMAN`/`YOUNG MAN`, etc.), eyebrows, nose, lips, expression, detailed hair/accessories, tattoo style/placement (with a No Tattoos toggle), and per-panel visibility. Includes live open-slot counter, Randomize, Reset, Copy, Save Block, and Editor sync.
- **Prop Forge (`Wrench`)**: Modeled on Persona with all 20 Persona genres and **20 curated hero props per genre (400 props total)**, live search across all 400 props, **Isolated Prop Locked** guardrails (`no hands, no people, no characters, no logos`), presentation/turnaround framing, materials, wear/patina, backdrop, lighting, photographic styles, and **Text / JSON** output with Randomize, Reset, Copy, Save Block, and Editor sync.
- **Loop Batch (`Repeat`)**: Automated batch generator across all 11 studio sections (`Persona`, `Surrealism`, `Landscape`, `Nature`, `Sci-Fi`, `Drone FPV`, `Marvel`, `Film Sets`, `Costumes`, `Char Sheet`, and `Props`). Set the number of items (`1–50`), pick one or multiple sections (in order or randomized pool, with `+` to repeat a section and arrows to reorder), configure model/aspect ratio/pause/tags (with automatic section + genre tagging and optional stop-on-error), preview randomized prompts before unlocking, and run sequential image generation straight into `gallery/` with live progress, stop control, and a click-to-view output grid.

Each generator outside the Editor updates its prompt in real time as you click pill buttons—clicking a pill adds its snippet to the prompt immediately, and clicking an already active pill removes it (with no Combine button needed). Every section also features a **Randomize** button that selects and highlights random tags across every category to build the prompt or schema instantaneously. Any prompt generated outside the Editor automatically populates the main **Editor** prompt canvas so you can continue editing, refine with library blocks, or generate images right away.

---

### 2. Central Prompt Canvas & Controls

The central workspace provides a responsive, distraction-free environment for drafting and refining prompts:

- **Dynamic Auto-Resizing Textarea**: Expands seamlessly as prompts grow, maintaining clean readability with a monospace display font.
- **Live Character & Word Telemetry**: Displays real-time character count and word density counters.
- **1-Click Clipboard Copying (`Copy`)**: Uses native textarea selection copy (matching manual highlight + copy) with Clipboard API and auto-selected manual copy fallbacks, stripping any URL-encoded sequences (`%20`, `%2520`, `%3A`) and formatting text or JSON schemas cleanly.
- **Canvas Save as Block (`BookmarkPlus`)**: Converts the current canvas text into a categorized, reusable Block in your library with one click.
- **Save to Vault (`Save`)**: Bookmarks current prompt state into persistent storage.
- **Activity & Vault Drawer (`History`)**: Quick access to saved prompts and recent compositions.
- **Clear & Reset (`RotateCcw`)**: Instantly resets the prompt canvas.

---

### 3. AI Image Models (Cloudflare Workers AI & Pruna AI), Password Switch & Folder Gallery

All image generation tools—the quick generation bar inside the **Editor**, the **AI Image Models** studio, and adding/editing tags or deleting saved images inside **Folder Gallery**—stay hidden by default behind a software switch, while **Folder Gallery** itself stays always accessible for browsing, viewing, searching/filtering by tags, copying URLs, and downloading saved images:

- **Enable / Disable Image Generation Switch**: Click **Enable Image Generation** in the **Editor** bar or left navigation rail to open the unlock dialog. Once unlocked, a **Disable** switch appears in both the Editor generation bar and the sidebar so you can hide all generation, tag-editing, and delete controls and clear the active session immediately.
- **Password Verification**: Unlocking issues an in-memory signed session token verified on the server (`/api/cloudflare/*` in Node or `imagegen.php` on PHP) before allowing image generation, tag edits, or deleting files in `gallery/`. You can supply the password ahead of time via `IMAGE_GEN_PASSWORD` (env / `cloudconfig.php`), or set your chosen password directly in the first-run **Enable Image Generation** dialog (stored salted and hashed on the server).

Once unlocked, choose from 18 curated image models across two providers:

**Cloudflare Workers AI (9 models):**
- **Black Forest Labs**: FLUX.1 [schnell], FLUX.2 [dev], FLUX.2 [klein] 4B, FLUX.2 [klein] 9B (up to 4 reference images)
- **Leonardo.Ai**: Leonardo Phoenix 1.0, Leonardo Lucid Origin
- **Stability AI / ByteDance / Lykon**: SDXL Base 1.0, SDXL Lightning, DreamShaper 8 LCM

**Pruna AI (9 models via `https://api.pruna.ai/v1/predictions`):**
- **P-Image** (`p-image`, auto-routes to `p-image-edit` when up to 5 reference images are attached), **P-Image Edit** (`p-image-edit`, 1–5 reference images required), **P-Image 2** (`p-image-2`, up to 10 reference images), **P-Image Ideogram** (`p-image-ideogram`)
- **Z-Image Turbo** (`z-image-turbo`), **FLUX Klein 4B** (`flux-klein-4b`)
- **Qwen Image** (`qwen-image`), **Qwen Image Fast** (`qwen-image-fast`), **Wan Image Small** (`wan-image-small`)

Each model card exposes only the controls it supports, including 10 **Aspect Ratio** presets defaulting to **16:9** (`1280×720`, alongside `1:1`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3`, `4:5`, `21:9`, and fast `512×512`), **Reference Images** on supported models (drag-and-drop / upload PNG, JPEG, or WebP files or pick existing images from **Folder Gallery** with clickable `#tag` filter pills and search, click any thumbnail to view full size, reorder slots, and clear all; auto-resized to `≤512px` for **FLUX.2 [klein] 9B** via `input_image_0..3`, and uploaded server-side to Pruna `POST /v1/files` for `@image1`, `@image2`… composition on **P-Image**, **P-Image Edit**, and **P-Image 2**), optional **Tags** (comma-separated with live tag chips, quick-add suggestions from existing gallery tags, and automatic saving on creation), inference steps, guidance scale, negative prompt, and seed. Clicking any generated image thumbnail in the **Editor** or **AI Image Models** studio (or clicking **View**) opens a full-size image viewer lightbox with keyboard navigation, download, copy prompt, and quick links to the Editor or **Folder Gallery**. Pruna models use `Try-Sync: true` with safe status polling fallback and download the resulting image server-side into `gallery/`; **P-Image** and **P-Image Edit** explicitly send `aspect_ratio: "custom"` with exact `width`/`height` dimensions (clamped to `256`–`1440`, multiples of `16`), while other Pruna models map presets directly or infer the nearest standard ratio from `width`/`height`. Every generated image is automatically saved into the server's **`gallery/`** folder alongside a companion `.json` metadata file recording the actual output pixel dimensions and custom tags, and **Folder Gallery** renders full uncropped thumbnails with search (matching prompts, tags, models, seeds, and filenames), model/tag/resolution/date filters, password-gated inline & lightbox tag adding/editing (`+ Tag` / `Edit Tags`), multi-select checkboxes, **Select All / Deselect All** for filtered results, **Download Selected** and **Download All / Filtered as ZIP** (client-side ZIP bundling compatible with both Node and PHP hosts), **Copy URL** (copies the full direct URL to the image inside `gallery/` on both Node and PHP hosts), lightbox viewing, single-file download, and password-gated delete controls.

**Automatic Node / PHP Proxy Routing:**
- On Node (`server.ts`), requests route through `/api/cloudflare/auth/status`, `/api/cloudflare/auth/setup`, `/api/cloudflare/auth/unlock`, `/api/cloudflare/models`, `/api/cloudflare/generate`, `/api/cloudflare/gallery`, `/api/cloudflare/gallery/:filename/tags`, and `/api/cloudflare/gallery/:filename`, saving images into `./gallery/`.
- On static Apache / cPanel hosting (`main.yml` → FTP upload of `dist/`), `public/imagegen.php` is bundled as `dist/imagegen.php` (`/public_html/imageblocks/imagegen.php`), saving generated images into `/public_html/imageblocks/gallery/` and serving auth, tag-editing, and gallery endpoints automatically via `imagegen.php?action=...`.

**Server Setup (required for live generation):**
- **Node / AI Studio:** Set the provider key(s) you want to use—plus optional `IMAGE_GEN_PASSWORD`—in server environment variables (or `.env.local`; see `.env.example`):
  ```env
  CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
  CLOUDFLARE_API_TOKEN=your_workers_ai_api_token
  PRUNA_API_KEY=your_pruna_api_key
  IMAGE_GEN_PASSWORD=your_unlock_password
  ```
- **Apache / cPanel PHP (`imagegen.php`):** Either set the environment variables above, or create `cloudflare-config.php`, `cloudconfig.php`, or `pruna-config.php` safely **above** `public_html` (for example `/home/<your-cpanel-user>/cloudconfig.php`), or inside `/public_html/imageblocks/cloudconfig.php` if your host restricts parent directory access (`open_basedir`):
  ```php
  <?php
  return [
      'account_id'         => 'your_cloudflare_account_id',
      'api_token'          => 'your_workers_ai_api_token',
      'pruna_api_key'      => 'your_pruna_api_key',
      'image_gen_password' => 'your_unlock_password', // optional; omit to set on first run
  ];
  ```
Make sure `/public_html/imageblocks/` (or `gallery/`) is writable by PHP so generated images and the hashed auth store (when using first-run password setup) can be saved. Credentials remain strictly server-side and are never exposed to the browser or committed to `dist/`. Prompt composition, randomizing, and block storage continue to work cleanly while image generation is disabled.

---

### 4. Modular Block Library & Tag Taxonomy

The Block Library ships pre-populated with a curated library organized into folders (`Camera`, `Characters` [20], `Places` [20], `Styles` [20]) for immediate one-click composition:

- **Seeded Default Packs**: Includes camera movement blocks, 20 character archetypes, 20 atmospheric places/environments, and 20 cinematic/artistic visual styles.
- **Hierarchical Tag Folders**: Automatically groups snippets into collapsible folders (`Camera`, `Characters`, `Places`, `Styles`, and any custom tags you create).
- **Additive / Subtractive Toggle Engine**:
  - Clicking any block snippet inserts it into the active prompt with clean comma separation.
  - Clicking an active snippet automatically detects its presence, cleanly removes it from the prompt, and handles surrounding punctuation.
- **Smart Duplicate Prevention**: Regex-powered matching prevents redundant duplicate inserts.
- **Search & Filter**: Real-time filtering across titles, content, sub-tags, and primary categories, with automatic folder expansion on search.
- **Starred Favorites (`Heart`)**: Mark essential blocks as favorites for instant access.
- **Custom Block Creation (`Plus`)**: Add custom reusable blocks with custom titles, content, tags, and sub-tags.
- **Export & Import (`Download` / `Upload`)**: Full JSON import/export capability for backing up your personal library or sharing block packs with collaborators.

---

### 5. Creative Shuffling & Dice Randomizer (`Dices`)

Clears the existing prompt text, picks 1 random snippet from each category folder in the library, and cleanly assembles them into the prompt canvas.

---

### 6. Vault, History & Activity Drawer

The slide-out Vault drawer provides session persistence and prompt versioning:

- **Prompts Vault**: Stores bookmarked prompts with thumbnail previews of attached visual references and timestamps. Clicking any saved prompt restores it instantly to the canvas.
- **Directing Plans**: Preserves multi-scene music video scripts and action plans for review or continuation.
- **Recent History**: Automatic logging of enhanced, scripted, and generated prompts for quick recovery.

---

## How the Persona System Works

```
┌────────────────────────┐
│  1. Hollywood Genre    │ (e.g. Cyberpunk, Sci-Fi, Fantasy, Noir, Solar Punk)
└───────────┬────────────┘
            │ Filters available character roles
            ▼
┌────────────────────────┐
│  2. Character Role     │ (e.g. Netrunner, Grey Alien Infiltrator, Archmage)
└───────────┬────────────┘
            │ Unlocks segregated Attire and Props lists
            ▼
┌────────────────────────┬────────────────────────┐
│  3. Attire & Outfits   │  4. Props & Gear       │
│  (Tailored Wardrobes)  │  (Tailored Tools/Gear) │
└───────────┬────────────┴───────────┬────────────┘
            │                        │
            └───────────┬────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────┐
│  5. Physical Traits & Background                │ (16 Categorized trait dimensions: Heritage, Age,
│                                                 │  Build, Skin, Hair, Eyes, Face, Markings, Posture,
│                                                 │  Alien & Extraterrestrial Anatomy...)
└───────────────────────┬─────────────────────────┘
                        │ Multi-select chips & custom traits
                        ▼
┌─────────────────────────────────────────────────┐
│  6. Visual Style                                │ (Cinematic 35mm, Unreal Engine 5, Pixar 3D, etc.)
└───────────────────────┬─────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────┐
│  7. Output Format: Text or JSON Schema          │ (Live plain-text prompt or JSON schema + Save)
└─────────────────────────────────────────────────┘
```

### 1. Genre Selection
Selecting a genre scopes the creative universe and dynamically configures the available character roles, outfits, and contextual props.

### 2. Dynamic Role Resolution
Each genre contains 20 curated character roles representing historical, speculative, and cinematic characters (total 400 specialized roles).

#### Master Directory of All Roles by Genre:
1. **Action**: Navy SEAL, MMA Fighter, Stunt Driver, Assassin, SWAT Commander, Bounty Hunter, Vigilante, Mercenary, Secret Agent, Parkour Runner, Martial Artist, Demolitionist, Fighter Pilot, Samurai Agent, Underground Pit Fighter, Special Forces Medic, Street Racer, Bodyguard, Rogue Spy, Navy Captain.
2. **Sci-Fi**: Starship Captain, Grey Alien Infiltrator, Xenomorph Hive Queen, Reptilian Ambassador, Insectoid Swarm Commander, Bioluminescent Cephalopod Alien, Silicon Crystalline Nomad, Cybernetic Extraterrestrial, Plasma Energy Entity, Martian Terraform Pioneer, Void Walker Extraterrestrial, Xenobiologist, Cyber-Technician, Warp Engineer, AI Supervisor, Space Marine, Android Pilot, Cyborg Mercenary, Planetary Scout, Astro-Navigator.
3. **Fantasy**: Archmage, High Knight, Forest Ranger, Holy Paladin, Shadow Rogue, High Druid, Dread Necromancer, Wandering Bard, Temple Cleric, Berserker Barbarian, Grand Alchemist, Coven Witch, High King, Sovereign Queen, Ascetic Monk, Viking Warlord, Blade Master Samurai, Master Blacksmith, Elite Assassin, Dragon Rider.
4. **Horror**: Final Survivor, Cultist High Priest, Demonic Exorcist, Ghost Hunter, Shadowy Serial Killer, Vampire Hunter, Asylum Psychiatrist, Sanitarium Patient, Cold Case Detective, Haunted Farmer, Midnight Nurse, Grave Undertaker, Dark Occultist, Monster Hunter, Parish Priest, Cemetery Gravedigger, Asylum Escapee, Spirit Medium, Hooded Executioner, Cursed Victim.
5. **Noir**: Private Eye, Femme Fatale, Crooked Cop, Jazz Singer, Street Snitch, Hardboiled Detective, Syndicate Gangster, Police Chief, Speakeasy Club Owner, Crime Reporter, Old Butler, Getaway Driver, Safe Cracker, Syndicate Hitman, Lounge Singer, Blackmailer, District Attorney, Drunken Barfly, Pawn Shop Owner, Shadowy Informant.
6. **Western**: Gunslinger, Sheriff, Outlaw, Saloon Girl, Prospector, Cavalry Officer, Bounty Hunter, Native Scout, Rancher, Bank Robber, Blacksmith, Schoolteacher, Undertaker, Preacher, High-Stakes Gambler, Wagon Master, Telegraph Operator, Saloon Bartender, Stable Hand, Mountain Hermit.
7. **Cyberpunk**: Netrunner, Street Samurai, Ripperdoc, Corporate Agent, Tech Decker, Street Fixer, Tech-Noir Detective, Cyber Courier, Street Urchin, Combat Borg, Elite Hacker, Media Anchor, Cyber Gang Leader, Heavy Mercenary, Black Market Data Broker, Drone Pilot, Synthwave Musician, Mega-Club Owner, Neon Rebel, Cyber SWAT Officer.
8. **Steampunk**: Airship Captain, Clockwork Engineer, Royal Inventor, Gentleman Explorer, Lady Aviator, Clockwork Automaton, Academy Professor, Sky Mechanic, Sky Pirate, Master Clockmaker, Gaslight Detective, Royal Botanist, Relic Archaeologist, Tech Artificer, Victorian Noble, Air Courier, Beast Hunter, Brass Soldier, Alchemical Apothecary, Deep-Sea Steam Diver.
9. **Space Opera**: Galactic Emperor, Starfighter Pilot, Alien Diplomat, Smuggler Captain, Space Monk, Orbital Princess, Galactic Bounty Hunter, Space Pirate, Solar Mercenary, Warp Navigator, Starbase Commander, Chief Science Officer, Xeno-Hunter, Cosmic Diva, Fleet Technician, Rebel Commando, Cyborg Assassin, Imperial High Admiral, Asteroid Prospector, Shadow Infiltrator.
10. **Post-Apoc**: Wasteland Scavenger, Road Warlord, Field Medic, Scrap Mechanic, Mutant Hunter, Vault Scholar, Desert Nomad, Settlement Guard, Pit Brawler, Wasteland Sniper, Doomsday Cultist, Caravan Trader, Courier Runner, Wasteland Prophet, Radiation Savage, Ex-Military Veteran, Scrap Gadgeteer, Waste Wanderer, Lone Wolf, Bunker Architect.
11. **Adventure**: Treasure Hunter, Relic Archaeologist, Alpine Mountain Climber, Jungle Expedition Guide, Deep Sea Diver, Wilderness Survivalist, Master Cartographer, Caravan Leader, Wildlife Photographer, High-Alpine Skier, Desert Nomad, Cavern Spelunker, Safari Hunter, Shipwreck Castaway, Hang Glider Pilot, High-Peak Mountaineer, Tribal Scout, Antiquities Dealer, Temple Relic Guardian, Adventurous Heiress.
12. **Thriller**: Undercover Operative, Forensic Ballistics Analyst, Crisis Hostage Negotiator, Black-Hat Hacker, Paranoia Specialist, Protected Witness, Double Agent, Clean-Up Hitman, Escape Artist, High-Tech Surveillance Expert, FBI Behavioral Profiler, Government Whistleblower, Corrupt Politician, Escaped Convict, Black-Ops Interrogator, Secret Courier, Master Safe Cracker, Masked Vigilante, Suspicious Neighbor, Kidnapped Hostage.
13. **Historical**: Roman Centurion, High Egyptian Priestess, Victorian Gentleman, Medieval Peasant, Renaissance Artist, Feudal Samurai, Caribbean Pirate, Civil War Cavalry Officer, Roman Gladiator, Viking Raider, Aztec Jaguar Warrior, Knight Templar, Royal Musketeer, French Aristocrat, Old West Outlaw, Ancient Athenian Philosopher, Holy Inquisitor, Tokugawa Shogun, Egyptian Pharaoh, Silk Road Explorer.
14. **Superhero**: Armored Vigilante, Alien Refugee, Tech Genius Inventor, Mutant Outsider, Mystical Sorcerer Guardian, Lightning Speedster, Heavy Brawler Juggernaut, Telepathic Mind Master, Master Gadgeteer, Metamorphic Shapeshifter, Elemental Pyromancer, Lethal Anti-Hero, Loyal Sidekick, Mastermind Supervillain, Chaos Bringer, Powered Exosuit Pilot, Umbral Shadow Manipulator, Chrono Time Traveler, Celestial Cosmic Entity, Masked Justice Enforcer.
15. **War**: Frontline Infantry Soldier, Armored Tank Commander, Elite Scout Sniper, Combat Field Medic, Combat Fighter Pilot, Trench Raider, Guerrilla Partisan, Company Officer, Airborne Paratrooper, Field Radio Operator, Combat Demolition Sapper, Frontline Deserter, War Correspondent, Captured POW, Counter-Intelligence Spy, Battlefield General, Resistance Partisan Fighter, Urban Rebel, Siege Ballistics Engineer, Forward Recon Scout.
16. **Mystery**: Homicide Detective, Private Investigator, Chief Forensic Pathologist, Amateur Sleuth, Archival Librarian, Secret Informant, Mysterious Stranger, Manor Butler, Femme Fatale Suspect, Prime Suspect, Crime Scene Cleaner, Historical Archivist, Cryptography Codebreaker, Investigative Journalist, Night Watchman, Gossiping Neighbor, Key Eye-Witness, Yard Police Inspector, County Coroner, Crime Victim.
17. **Musical**: Broadway Lead Star, Symphony Orchestra Conductor, Soulful Jazz Singer, Grand Opera Diva, Arena Rock Legend, Busking Street Performer, Principal Ballet Dancer, Medieval Troubadour, Global Pop Icon, Classical Piano Prodigy, Rock Drummer, Backstage Stage Manager, Master Composer, Passionate Groupie Fanatic, Lead Choreographer, Prima Donna Diva, Hit Songwriter, Studio Music Producer, Speakeasy Lounge Singer, Production Stagehand.
18. **Samurai**: Wandering Ronin, Feudal Shogun, Provincial Daimyo, Shadow Ninja Assassin, Kyoto Geisha, Onna-musha Warrior, Zen Buddhist Monk, Humble Rice Peasant, Silk Merchant, Master Katana Swordsmith, Castle Gate Guard, Imperial Courier Messenger, Kyudo Master Archer, Mounted Samurai Cavalry, Imperial Executioner, Shogunate Court Advisor, Infiltration Shinobi Spy, Bamboo Villager, Mountain Bandit, Legendary Kensei Sword Saint.
19. **Cosmic Horror**: Eldritch Cultist, Insane Forbidden Researcher, Void Deep-Sea Explorer, Innsmouth Alien Hybrid, Occult Paranormal Investigator, Prophet of Azathoth, Mad Symbolist Artist, Keeper of Forbidden Tomes, Hallucinating Visionary, Shadow Lurker, Abyssal Void Entity, High Priest Cult Leader, Ancient One Cultist, Lost Arkham Traveler, Fragmented Soul, Eldritch Harbinger, Blind Seer, Miskatonic Scribe, Sanity Guardian, Cosmic Abomination.
20. **Solar Punk**: Vertical Urban Gardener, Clean Renewable Engineer, Living Eco-Architect, Green Community Organizer, Bio-Reactor Algae Farmer, Circular Upcycler, Open-Source Bio-Hacker, Botanical Seed Curator, Permaculture Compost Specialist, Cargo Bicycle Mechanic, Urban Apiarist Beekeeper, Solar Water Purifier, Mycology Spore Cultivator, Solar Oven Chef, Natural Fabric Weaver, Wind Turbine Rigging Tech, Living Bio-Artist, Open-Mesh Civic Hacker, Heirloom Seed Librarian, Biome Terrarium Maker.

### 3. Segregated Attire & Outfits
Selecting a role unlocks a dedicated section of tailored attire and wardrobe options (suits, tactical armor, robes, stealth cloaks, flight uniforms, exosuits, etc.).

### 4. Segregated Props, Tools & Gear
Selecting a role unlocks a separate dedicated section of specialized weapons, devices, diagnostic equipment, and thematic handheld gear.

### 5. Categorized Physical Traits & Background
Physical traits are grouped into 16 collapsible anatomical and aesthetic categories, including:
- Ethnic / Ancestral Background
- Age
- Height
- Body Build
- Skin Tone
- Hair Texture
- Hair Length
- Hair Color
- Eye Color
- Facial Structure
- Distinct Facial Features
- Facial Hair
- Physical Markings
- Posture & Movement
- Overall Appearance
- **Alien & Extraterrestrial Anatomy** (Bioluminescent skin, reptilian scales, neural tentacles, chitinous carapace, etc.)

### 6. Real-Time Text or JSON Output & Randomize
Clicking any Genre, Role, Attire, Prop, Physical Trait, or Visual Style pill immediately updates the live output—and clicking an active pill removes it. Use the **Text | JSON** switcher in the output panel header to choose between a clean plain-text prompt (zero JSON syntax) or the structured JSON Schema without losing your active selections. Clicking **Randomize** selects and highlights random tags across all categories and updates whichever format is active instantaneously:

**Plain-Text Prompt (`Text` mode):**
```text
Sci-Fi Starship Captain, of Northern European descent, a young adult, athletic build, high cheekbones, wearing Fleet Command Officer Uniform, Gold-Trimmed Bridge Jacket, carrying Pulse Laser Pistol, Holographic Datapad, cinematic film still, 35mm lens, shallow depth of field
```

**JSON Schema (`JSON` mode):**
```json
{
  "persona": {
    "genre": "Sci-Fi",
    "role": "Starship Captain",
    "attire": [
      "Fleet Command Officer Uniform",
      "Gold-Trimmed Bridge Jacket"
    ],
    "character_props": [
      "Pulse Laser Pistol",
      "Holographic Datapad"
    ],
    "physical_traits": [
      "of Northern European descent",
      "a young adult",
      "athletic build",
      "high cheekbones"
    ],
    "aesthetic_style": "cinematic film still, 35mm lens, shallow depth of field"
  },
  "metadata": {
    "engine": "PersonaForge",
    "format": "json_schema",
    "schema_version": "2.6.0"
  }
}
```

---

## TypeScript Data Interfaces

```typescript
export interface CharacterSubBlock {
  id: string;
  type: 'genre' | 'role' | 'traits' | 'environment' | 'props' | 'attire';
  label: string;
  text: string;
  category?: string;
  isCustom?: boolean;
}

export interface RoleData {
  outfits: string[];
  props: string[];
}
```

