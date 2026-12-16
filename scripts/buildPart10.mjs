import fs from 'fs';
import './buildPart9.mjs';

const p9 = JSON.parse(fs.readFileSync('./scripts/mapP9.json', 'utf8'));
const map = { ...p9 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 12. THRILLER (20 Roles)
// ==========================================
addRole('Thriller', 'Hostage Negotiator', [
  'Dark navy tactical softshell jacket with subtle subdued department lettering',
  'Reinforced charcoal tactical polo shirt with moisture-wicking and mic-loop tab',
  'Flexible covert cargo trousers with low-profile pockets for notebooks and pens',
  'Concealed level-IIIA lightweight ballistic vest worn invisibly beneath jacket',
  'Black leather tactical response boots with cushioned shock-absorbing soles'
], [
  'Acoustic communications headset connecting directly to the barricaded suspect phone line',
  'Ruggedized crisis management tablet displaying hostage family trees and floor plans',
  'Digital audio recording device capturing every word spoken during negotiations',
  'Laminated crisis psychological negotiation prompt cards and active-listening guides',
  'Thermos of hot black coffee and paper cups for building trust with suspects'
]);

addRole('Thriller', 'Undercover FBI Agent', [
  'Distressed black leather motorcycle jacket with worn elbows and authentic street patina',
  'Faded vintage graphic t-shirt over a concealed slim Kydex IWB holster',
  'Worn dark denim jeans with just enough stretch for high-mobility sprint and tackle',
  'Casual canvas skate sneakers with custom hidden razor shiv in the tongue',
  'Dark baseball cap pulled low over brow with generic sports team logo'
], [
  'Covert audio wire transmitter sewn into the lining of jacket collar',
  'Subcompact Glock 43X 9mm pistol loaded with federal hydrashok hollow-points',
  'Set of high-quality forged state driver licenses and counterfeit credit cards',
  'Encrypted burner smartphone with auto-wipe panic button sequence',
  'Pocket RFID keycard cloner for duplicating syndicate warehouse access fobs'
]);

addRole('Thriller', 'Bomb Squad Tech', [
  'Heavy eighty-pound EOD-9 bomb disposal blast suit with Kevlar collar and groin shield',
  'Integrated ballistic helmet with motorized clear polycarbonate face shield and defogger',
  'Flame-retardant Nomex undergarment with active liquid-cooling circulation tubes',
  'High-dexterity Kevlar-reinforced bomb disposal gloves with textured fingertips',
  'Heavy blast-resistant steel-shank safety boots designed to withstand shockwaves'
], [
  'Fiber-optic articulating snake camera with high-resolution LCD display monitor',
  'Non-magnetic beryllium-copper tool kit with insulated wire strippers and cutters',
  'Portable digital X-ray scanner panel for imaging sealed suspicious packages',
  'Remote-controlled tracked bomb disposal robot with pan-tilt camera and claw arm',
  'High-pressure water-jet disruption cannon for neutralizing improvised explosive devices'
]);

addRole('Thriller', 'Cyber Crime Analyst', [
  'Comfortable dark charcoal hoodie with high collar and thumbhole cuffs',
  'Fitted black technical trousers with dedicated pockets for hardware tokens and drives',
  'Anti-blue-light protective glasses with lightweight matte titanium frames',
  'Ergonomic memory-foam running sneakers designed for sixteen-hour workstation shifts',
  'Lightweight breathable zip-up fleece vest with internal phone charger cable routing'
], [
  'Military-grade encrypted laptop with hardware kill-switch and privacy screen filter',
  'Hardware write-blocker forensic bridge for safely imaging seized suspect hard drives',
  'Faraday signal-blocking forensic evidence bags for seized smartphones and tablets',
  'Hardware security YubiKey authentication token on a coiled wrist lanyard',
  'Handheld Wi-Fi packet sniffer and Bluetooth signal direction-finder scanner'
]);

addRole('Thriller', 'Profiler Detective', [
  'Tailored dark wool blazer with subtle elbow patches over an ironed Oxford dress shirt',
  'Crisp charcoal trousers with tailored fit over polished leather blucher shoes',
  'Dark leather trench coat with water-resistant coating and deep interior file pockets',
  'Classic leather watch with sweeping second hand for timing interview pauses',
  'Silk necktie in muted burgundy tied in a neat half-Windsor knot'
], [
  'Hardbound case analysis ledger filled with behavioral matrix charts and serial killer timelines',
  'High-resolution crime scene photographic dossier in a thick manila folder',
  'Audio voice-stress analyzer software running on a portable tablet computer',
  'Official FBI Behavioral Analysis Unit (BAU) gold badge in a flip-open leather wallet',
  'Fine rollerball pen with permanent black waterproof ink for marking victim dossiers'
]);

addRole('Thriller', 'Rogue Intelligence Officer', [
  'Chameleon-weave dark technical windbreaker with water-sealed storm zippers',
  'High-performance black merino wool crew-neck sweater with reinforced shoulder yokes',
  'Water-resistant dark cargo trousers with concealed passport pockets inside waistband',
  'Low-profile tactical urban sneakers with silent non-slip rubber outsoles',
  'Matte black polarized sunglasses with anti-reflective coating on both sides'
], [
  'Custom suppressed SIG Sauer P365 pistol with tritium night sights in appendix holster',
  'Solid-state encrypted hard drive containing leaked classified black-budget files',
  'Set of five authentic international diplomatic passports under different aliases',
  'Laser microphone listening device capable of reading window pane sound vibrations from 500 yards',
  'High-frequency miniature EMP jammer capable of disabling nearby security cameras'
]);

addRole('Thriller', 'Kidnapped VIP', [
  'Disheveled bespoke Italian silk suit stained with grime, sweat, and engine oil',
  'Ripped white French-cuff dress shirt with missing mother-of-pearl buttons',
  'Scuffed custom handmade leather dress oxfords missing their fine silk laces',
  'Tailored dress trousers with torn knees and dust marks from forced transport',
  'Loose-fitting silk tie hanging crookedly around an unbuttoned collar'
], [
  'Cracked Patek Philippe luxury gold wristwatch with shattered sapphire crystal',
  'Torn blindfold cloth stained with tears and road dust',
  'Rope burns and heavy zip-tie bruises visible around both wrists',
  'Concealed emergency micro-transponder pill secretly swallowed before abduction',
  'Handwritten ransom demand note dictated at gunpoint on crumpled hotel stationery'
]);

addRole('Thriller', 'International Fixer', [
  'Bespoke three-piece midnight navy wool suit tailored on Savile Row',
  'High-thread-count Egyptian cotton shirt with custom monogrammed gold cufflinks',
  'Heavy cashmere overcoat draped across shoulders with effortless sophistication',
  'Silk grenadine necktie pinned with a discreet platinum stickpin',
  'Custom handmade calfskin wholecut dress shoes shined to a mirror reflection'
], [
  'Dual encrypted satellite smartphones with dedicated secure lines to foreign embassies',
  'Solid carbon-fiber briefcase holding bearer bonds, offshore ledger keys, and cash',
  'Diplomatic passport pouch granting unrestricted international red-carpet transit',
  'Gold Montblanc Meisterstück fountain pen used for signing high-stakes settlements',
  'Encrypted hardware vault key containing kompromat files on global power brokers'
]);

addRole('Thriller', 'Black Ops Operative', [
  'Matte black Crye Precision G4 combat shirt with silent zip pockets and elbow pads',
  'Low-visibility black tactical plate carrier with high-speed magazine retention pouches',
  'Articulated combat trousers with integrated hard-shell knee caps and ankle cinches',
  'Matte black high-cut ballistic helmet with night vision shroud and IR beacon',
  'Gore-Tex waterproof combat assault boots with aggressive multi-directional tread'
], [
  'Suppressed MK18 MOD 1 short-barreled carbine with holographic sight and laser module',
  'GPNVG-18 quad-tube panoramic night vision goggles with extended battery pack',
  'Tanto-blade combat knife in a matte black Kydex sheath mounted on chest rig',
  'CTS 9-bang flashbang distraction grenade clipped to tactical vest MOLLE straps',
  'Encrypted tactical radio with bone-conduction throat microphone headset'
]);

addRole('Thriller', 'Witness in Hiding', [
  'Oversized nondescript gray fleece zip jacket with deep hood pulled low over face',
  'Washed faded denim jeans with no distinctive markings or tear patterns',
  'Plain neutral cotton t-shirt worn over a nervous rapid heartbeat',
  'Scuffed comfortable running shoes ready for an instant sprint at any noise',
  'Knitted wool beanie cap obscuring natural hair color and hairline'
], [
  'US Marshals Service emergency panic button transponder on a concealed keychain',
  'Envelope of emergency cash in small twenty-dollar bills for immediate flight',
  'Folded newspaper clipping of the crime trial where testimony is scheduled',
  'Prepaid disposable flip burner phone with only one emergency contact programmed',
  'Disguise kit containing hair dye, colored contact lenses, and fake glasses'
]);

addRole('Thriller', 'Crisis Manager', [
  'Tailored charcoal power blazer with structured shoulders over a crisp white blouse',
  'Sharp tailored cigarette trousers with clean vertical pleats and ankle crops',
  'High-end leather tote bag large enough for emergency legal binders and tablets',
  'Pointed-toe black leather designer pumps with comfortable walking height',
  'Minimalist platinum watch with sleek minimalist dial for precise media deadlines'
], [
  'High-speed tablet computer running real-time media sentiment tracking algorithms',
  'Dual smartphones constantly buzzing with incoming calls from news editors and PR teams',
  'Color-coded crisis response strategy binder detailing 24-hour containment steps',
  'Audio voice recorder for logging all on-the-record press statements',
  'Emergency press conference podium briefing notes on index cards'
]);

addRole('Thriller', 'Surveillance Specialist', [
  'Nondescript utility windbreaker in faded navy with plain contractor styling',
  'Dark khaki cargo trousers with deep pockets for spare lens caps and batteries',
  'Dark thermal long-sleeve shirt with rolled sleeves and comfortable stretch',
  'Black baseball cap with no logo worn low over eyes during long stakeouts',
  'Quiet cushioned walking sneakers allowing silent movement in apartment hallways'
], [
  'Professional DSLR camera with 600mm super-telephoto lens and image stabilizer',
  'Laser audio surveillance system capable of listening through glass windows',
  'Directional parabolic microphone dish with ultra-sensitive acoustic pickup',
  'GPS magnetic vehicle tracker pods in a padded pelican transport case',
  'Thermal infrared monocular scanner for detecting occupants through light walls'
]);

addRole('Thriller', 'Corrupt Senator', [
  'Hand-tailored navy wool suit with American flag enamel lapel pin on left lapel',
  'French-cuff blue broadcloth dress shirt with gold Senate seal cufflinks',
  'Silk presidential red power tie with subtle micro-geometric woven square pattern',
  'Tailored wool overcoat in deep camel with velvet top collar and horn buttons',
  'Hand-burnished cordovan leather dress oxfords shined to an immaculate gloss'
], [
  'Heavy gold Senate signet ring engraved with the official seal of the United States',
  'Leather briefing folder containing classified defense procurement committee files',
  'Encrypted Swiss bank account token with rotating six-digit authorization codes',
  'Solid 18k gold Parker fountain pen used for signing federal appropriation bills',
  'Fine crystal highball glass sweating with twenty-five-year-old single malt scotch'
]);

addRole('Thriller', 'Bioterrorism Expert', [
  'Pressurized level-A biohazard hazardous materials suit with self-contained breathing apparatus',
  'Chemical-resistant heavy butyl rubber gloves sealed to suit with airtight locking rings',
  'Full-face panoramic respirator with HEPA particulate and viral filter canisters',
  'High-visibility bright orange decontamination coveralls with biohazard logos',
  'Heavy molded Hazmat rubber overboots with chemical-resistant steel shanks'
], [
  'Handheld biological pathogen field detection scanner with microfluidic PCR cartridge',
  'Hermetically sealed stainless steel specimen containment vessel with pressure lock',
  'Motorized decontamination spray wand loaded with active antiviral disinfectant',
  'Digital environmental aerosol sampler with high-volume airflow collection intake',
  'Emergency autoinjector kit containing broad-spectrum nerve agent and biological antidotes'
]);

addRole('Thriller', 'Interpol Detective', [
  'Tailored European charcoal wool suit with sharp silhouette and modern cut',
  'High-collar tailored white shirt with mother-of-pearl buttons and slim black tie',
  'Dark gabardine trench coat with storm flaps and water-repellent finish',
  'Leather holster rig holding a service pistol snugly under the left armpit',
  'Polished black leather Italian dress shoes with durable Goodyear-welted soles'
], [
  'Official Interpol Red Notice fugitive warrant folder with stamped biometric seals',
  'Glock 19 Gen5 9mm service pistol with three high-capacity fifteen-round magazines',
  'Leather credential wallet displaying international police badge and ID card',
  'Encrypted smartphone connecting directly to the Interpol Lyon database mainframe',
  'Handheld passport fraud detection device with ultraviolet and infrared light modes'
]);

addRole('Thriller', 'Counter-Terrorist Specialist', [
  'Wolf-gray low-profile tactical assault uniform with flame-retardant Nomex panels',
  'Lightweight tactical armor carrier with integrated Level-IV ceramic plates',
  'Reinforced tactical cargo trousers with stretch crotch gussets and padded knee slots',
  'Ops-Core FAST ballistic high-cut helmet with integrated peltor comms headset',
  'High-traction Gore-Tex combat assault boots with reinforced toe protection'
], [
  'Suppressed SIG Sauer MCX Virtus carbine with red-dot sight and tactical illuminator',
  'High-output tactical entry strobe light with 1500-lumen disorienting flash frequency',
  'Pneumatic rapid door-breaching shotgun on a single-point tactical retention sling',
  'CTS 9-bang distraction flashbang grenades mounted across chest plate carrier',
  'Ruggedized tactical command tablet displaying real-time 3D building schematics'
]);

addRole('Thriller', 'Deep-Cover Mole', [
  'Meticulously chosen corporate casual outfit perfectly matching syndicate office dress codes',
  'Wrinkle-free blue button-down shirt with hidden sewn-in microfiber camera lens in button',
  'Tailored navy slacks with concealed USB data drive pocket in inner waistband',
  'Classic leather strap wristwatch with hidden audio recording microphone and chip',
  'Polished dark brown leather loafers with hollowed-out heel for microfilm escape'
], [
  'Micro-SD card adapter disguised as a standard ballpoint pen ink refill tube',
  'Biometric fingerprint cloner glove pad for bypassing executive office scanners',
  'Encrypted dead-drop transponder for signaling handler during weekly briefings',
  'Cyanide tooth capsule mounted on a dental crown for emergency capture scenarios',
  'Laser audio transmitter hidden inside a standard coffee mug base'
]);

addRole('Thriller', 'Forensic Accountant', [
  'Conservative two-piece charcoal gray wool suit with understated traditional cut',
  'Crisp light blue Oxford button-down shirt with gold collar bar and muted silk tie',
  'Classic tortoiseshell reading glasses with anti-glare lenses for analyzing spreadsheets',
  'Pressed wool trousers with neat cuffs over polished black leather wingtip shoes',
  'Stout leather legal briefcase with double brass combination locks'
], [
  'High-speed forensic audit laptop running specialized shell-company tracking software',
  'Massive ledger binder filled with complex wire transfer flowcharts and offshore shell networks',
  'High-magnification jeweler loupe for inspecting altered checks and forged signatures',
  'Certified public accountant gold seal stamp and forensic legal certification papers',
  'Pocket electronic financial calculator with sixteen-digit dual-line LCD display'
]);

addRole('Thriller', 'High-Risk Escort', [
  'Tailored dark charcoal tactical suit made of bullet-resistant Kevlar-aramid cloth',
  'High-collar storm coat with water-repellent coating and hidden weapon channels',
  'Concealed level-IIIA ballistic vest molded tightly to chest under dress shirt',
  'Dark polarized sunglasses with wide peripheral coverage and scratch resistance',
  'High-gloss black leather executive response boots with composite safety toes'
], [
  'Deployable Kevlar ballistic briefcase that snaps open into a three-foot body shield',
  'Subcompact Glock 43X 9mm pistol in a custom molded Kydex shoulder holster',
  'Clear acoustic coiled surveillance earpiece with collar-mounted push-to-talk button',
  'Heavy tactical aluminum flashlight with 50,000-volt stun contact bezel',
  'Laminated VIP motorcade security clearance pass on a breakaway neck lanyard'
]);

addRole('Thriller', 'Parole Officer', [
  'Navy blue department windbreaker with bold gold "STATE PAROLE" lettering across back',
  'Comfortable dark polo shirt with embroidered state department badge on chest',
  'Heavy-duty tactical cargo trousers with reinforced belt loops for duty gear',
  'Stout black leather duty belt loaded with handcuff case, pepper spray, and holster',
  'Durable black leather patrol boots with reinforced scuff-resistant toe caps'
], [
  'Glock 22 .40 caliber service pistol in a Level-3 retention duty holster',
  'Pair of nickel-plated peerless chain handcuffs with heavy-duty universal key',
  'Instant drug-screening urine test cup kit with temperature verification strip',
  'Leather-bound parolee case management binder with curfew checklists and violation warrants',
  'Electronic ankle-monitor calibration and tracking receiver with LCD map screen'
]);

console.log('Thriller loaded.');

// Export checkpoint
fs.writeFileSync('./scripts/mapP10.json', JSON.stringify(map, null, 2));
