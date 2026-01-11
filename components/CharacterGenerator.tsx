
import React, { useState, useEffect, useMemo } from 'react';
import { User, Sparkles, Save, RotateCcw, Shield, MapPin, Palette, Briefcase, Loader2, Check, Shirt, Plus, X, Wand2, Tv, Video, Clapperboard, Gamepad2, Camera } from 'lucide-react';
import { generateCharacterDescription } from '../services/gemini';
import { getCharacterSnippets, saveCharacterSnippet, deleteCharacterSnippet } from '../services/storage';
import { BlockFormData, CharacterSubBlock } from '../types';

interface CharacterGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// ==========================================
// STATIC DATA: TOP 20 HOLLYWOOD GENRES
// ==========================================
const DEFAULT_GENRES: Omit<CharacterSubBlock, 'id'>[] = [
  { type: 'genre', label: 'Action', text: 'Action' },
  { type: 'genre', label: 'Sci-Fi', text: 'Sci-Fi' },
  { type: 'genre', label: 'Fantasy', text: 'Fantasy' },
  { type: 'genre', label: 'Horror', text: 'Horror' },
  { type: 'genre', label: 'Noir', text: 'Noir' },
  { type: 'genre', label: 'Western', text: 'Western' },
  { type: 'genre', label: 'Cyberpunk', text: 'Cyberpunk' },
  { type: 'genre', label: 'Steampunk', text: 'Steampunk' },
  { type: 'genre', label: 'Space Opera', text: 'Space Opera' },
  { type: 'genre', label: 'Post-Apoc', text: 'Post-Apoc' },
  { type: 'genre', label: 'Adventure', text: 'Adventure' },
  { type: 'genre', label: 'Thriller', text: 'Thriller' },
  { type: 'genre', label: 'Historical', text: 'Historical' },
  { type: 'genre', label: 'Superhero', text: 'Superhero' },
  { type: 'genre', label: 'War', text: 'War' },
  { type: 'genre', label: 'Mystery', text: 'Mystery' },
  { type: 'genre', label: 'Musical', text: 'Musical' },
  { type: 'genre', label: 'Samurai', text: 'Samurai' },
  { type: 'genre', label: 'Cosmic Horror', text: 'Cosmic Horror' },
  { type: 'genre', label: 'Solar Punk', text: 'Solar Punk' },
];

// ==========================================
// DEFAULT VISUAL STYLES
// ==========================================
const DEFAULT_STYLES = [
  { label: 'Cinematic', icon: <Clapperboard size={14} />, text: 'cinematic film still, 35mm lens, shallow depth of field, dramatic lighting, high production value, professional color grading' },
  { label: 'Animation', icon: <Video size={14} />, text: 'high-quality 3d animation, pixar style, vibrant colors, expressive character features, soft global illumination, clean textures' },
  { label: 'TV', icon: <Tv size={14} />, text: 'high-definition television broadcast style, multi-cam setup, natural studio lighting, 16:9 aspect ratio look, clear details' },
  { label: 'Documentary', icon: <Camera size={14} />, text: 'verite documentary photography, handheld camera feel, natural lighting, raw and authentic, candid moment, grainy texture' },
  { label: 'Videogame', icon: <Gamepad2 size={14} />, text: 'unreal engine 5 render, high fidelity game asset, ray-traced shadows, 4k textures, intricate character mesh, immersive environment' },
];

// ==========================================
// DYNAMIC CONTENT MAP (20 Items Each)
// ==========================================
const GENRE_MAP: Record<string, { roles: string[], envs: string[], props: string[] }> = {
  'Action': {
    roles: ['Special Ops', 'Stunt Driver', 'Mercenary', 'Bounty Hunter', 'Martial Artist', 'Parkour Expert', 'Demolitionist', 'Bodyguard', 'Vigilante', 'Rogue Agent', 'Assault Specialist', 'Street Racer', 'Sky Diver', 'Underwater Commando', 'Sniper', 'Infiltrator', 'Field Commander', 'Brawler', 'Escapologist', 'Swat Team Leader'],
    envs: ['Urban Warzone', 'Speeding Train', 'Exploding SkyScraper', 'Docklands Chase', 'High-Tech Bunker', 'Desert Canyon', 'Cargo Plane Interior', 'Underground Tunnel', 'Rooftop Helipad', 'Container Yard', 'Police Precinct', 'Luxury Casino', 'Nightclub Backstage', 'Sewers', 'Abandoned Factory', 'Suspension Bridge', 'Submarine Dock', 'Airport Tarmac', 'Mountain Pass', 'Bank Vault'],
    props: ['Tactical Vest', 'Grappling Hook', 'Modified Sidearm', 'Smoke Grenades', 'Flashlight', 'Parachute', 'Wrist Communicator', 'Kevlar Gloves', 'Thermal Goggles', 'Medkit', 'Breaching Charge', 'Stun Baton', 'Holstered Knife', 'Earpiece', 'Ballistic Shield', 'Explosive Remote', 'Combat Boots', 'Night Vision', 'Motorcycle Helmet', 'Zip Ties']
  },
  'Sci-Fi': {
    roles: ['Starship Captain', 'Xenobiologist', 'Cyber-Technician', 'Warp Engineer', 'Colonist', 'AI Supervisor', 'Quantum Physicist', 'Droid Repairer', 'Space Marine', 'Orbital Surveyor', 'Clone Trooper', 'Stellar Cartographer', 'Energy Miner', 'Time Traveler', 'Mech Pilot', 'Bio-hacker', 'Telepath', 'Neural Architect', 'Cryo-Technician', 'Deep Space Medic'],
    envs: ['Holographic Lab', 'Space Station Deck', 'Nebula Vista', 'Alien Biosphere', 'Cryo-Chamber', 'Asteroid Mine', 'Quantum Core', 'Hydroponics Bay', 'Docking Pylon', 'Data Fortress', 'Surface of Mars', 'Interstellar Library', 'Void of Space', 'Terraforming Facility', 'Orbital Ring', 'Engine Room', 'Observation Deck', 'Futuristic Colony', 'Wormhole Event Horizon', 'Stasis Pod Room'],
    props: ['Neural Interface', 'Plasma Cutter', 'Holographic Map', 'Scanner Array', 'Jetpack', 'Translator Device', 'Energy Shield', 'Cryo-Chamber Key', 'Magnetized Boots', 'Oxygen Tank', 'Data Pad', 'Pulse Rifle', 'Bio-metric ID', 'Gravity Boots', 'Sonic Screwdriver', 'Portable Warp Gate', 'Nanite Swarm Control', 'Omni-tool', 'Circuit Breaker', 'Neuralizer']
  },
  'Fantasy': {
    roles: ['Archmage', 'Ranger', 'Paladin', 'Necromancer', 'Druid', 'Blacksmith', 'Bard', 'Dragon Rider', 'Alchemist', 'Thief', 'King', 'Valkyrie', 'Squire', 'Warlock', 'Oracle', 'Monk', 'Templar', 'Beast Tamer', 'Merchant', 'Hermit'],
    envs: ['Ancient Ruins', 'Dragon\'s Lair', 'Enchanted Forest', 'Crystal Cave', 'Floating Island', 'Stonehenge', 'Royal Throne Room', 'Medieval Market', 'Dungeon Cell', 'Wizard\'s Tower', 'Misty Moor', 'Underground Kingdom', 'Celestial Palace', 'Volcano Forge', 'Hidden Village', 'Cursed Swamp', 'Astral Plane', 'Elven Grove', 'Glacier Fortress', 'Arena of Valor'],
    props: ['Staff of Power', 'Enchanted Sword', 'Crystal Ball', 'Leather Armor', 'Potion Vials', 'Ancient Scroll', 'Runic Amulet', 'Longbow', 'Shield of Faith', 'Iron Mace', 'Spellbook', 'Ring of Invisibility', 'Quiver of Arrows', 'Artifact Map', 'Holy Grail', 'Gauntlet of Strength', 'Cloak of Shadows', 'Lyre', 'Talisman', 'Wand']
  },
  'Cyberpunk': {
    roles: ['Netrunner', 'Street Samurai', 'Chrome Doctor', 'Fixer', 'Corporate Suit', 'Courier', 'Scavenger', 'Decker', 'Ripperdoc', 'Info-Broker', 'Merc', 'Night City Nomad', 'Techie', 'Media Reporter', 'Lawman', 'Joytoy', 'Solo Specialist', 'Synthetic Human', 'Memory Dealer', 'Gutterpunk'],
    envs: ['Neon-lit Alley', 'Slum Mega-Structure', 'High-Rise Penthouse', 'Underground Rave', 'Data Haven', 'Body Shop', 'Rain-Slicked Street', 'Virtual Reality Node', 'Capsule Hotel', 'Industrial Sector', 'Hacker Den', 'Black Market', 'Corpo Plaza', 'Dockside Shipyard', 'Floating Market', 'Waste Disposal Zone', 'Night Market', 'Server Room', 'Augmentation Clinic', 'Rooftop Bar'],
    props: ['Cyberdeck', 'Neon Katana', 'Neural Plug', 'Smart Glasses', 'Chrome Arm', 'Data Chip', 'Stim Injector', 'Optical Camo', 'Internal Radio', 'Synthetic Organs', 'LED Jacket', 'Modular Pistol', 'Portable Decrypter', 'Neural Link', 'Subdermal Armor', 'Voice Modulator', 'Interface Cable', 'Glitch Grenade', 'AR Visor', 'Bionic Eyes']
  },
  'Horror': {
    roles: ['Survivor', 'Cultist', 'Ghost Hunter', 'Gravedigger', 'Psychiatrist', 'Exorcist', 'Serial Killer', 'Victim', 'Mad Scientist', 'Demonic Vessel', 'Occultist', 'Scream Queen', 'Final Girl', 'Priest', 'Medium', 'Undead', 'Vampire Hunter', 'Shape-Shifter', 'Doll Maker', 'Nightmare Stalker'],
    envs: ['Asylum Ward', 'Abandoned Cabin', 'Foggy Graveyard', 'Dark Basement', 'Gothic Mansion', 'Cursed Woods', 'Old Carnival', 'Empty Hospital', 'Sewage Plant', 'Isolated Lighthouse', 'Mirror Maze', 'Catacombs', 'Ritual Chamber', 'Quiet Suburbia', 'Blood-stained Kitchen', ' Attic', 'Cornfield', 'Morgue', 'Dilapidated Orphanage', 'Haunted School'],
    props: ['Bloody Cleaver', 'Ouija Board', 'Rusty Lantern', 'Silver Cross', 'Flashlight', 'Cameras', 'Old Diary', 'Holy Water', 'Pentagram Amulet', 'Voodoo Doll', 'Broken Mirror', 'Syringes', 'Handcuffs', 'Skull', 'Candlestick', 'Rope', 'Axe', 'Mask', 'Salt Circle', 'Record Player']
  },
  'Noir': {
    roles: ['Private Eye', 'Femme Fatale', 'Crooked Cop', 'Jazz Singer', 'Snitch', 'District Attorney', 'Mob Boss', 'Henchman', 'Nightclub Owner', 'Drifter', 'Reporter', 'Forger', 'Boxer', 'Widow', 'Clerk', 'Informant', 'Thug', 'Lawyer', 'Driver', 'Photographer'],
    envs: ['Shadowy Office', 'Rainy City Street', 'Smoky Nightclub', 'Foggy Pier', 'Dimly Lit Warehouse', 'Gritty Back Alley', 'Cheap Hotel Room', 'Late Night Diner', 'Police Station', 'Courtroom Hallway', 'Luxurious Penthouse', 'Underground Speakeasy', 'Busy Train Station', 'Subway Platform', 'Secluded Park Bench', 'Shadows of a Bridge', 'Abandoned Tunnel', 'Windy Rooftop', 'City Morgue', 'Cold Basement'],
    props: ['Grey Fedora', 'Trench Coat', 'Snub-nose Revolver', 'Lit Cigarette', 'Branded Matchbook', 'Silver Flask', 'Heart Locket', 'Confidential Ledger', 'Flashlight', 'Vintage Camera', 'Typewriter', 'Leather Notepad', 'Brass Badge', 'Steel Handcuffs', 'Folded Newspaper', 'Magnifying Glass', 'Pocket Watch', 'Black Umbrella', 'Skeleton Key', 'Emerald Ring']
  },
  'Western': {
    roles: ['Gunslinger', 'Sheriff', 'Outlaw', 'Rancher', 'Native Warrior', 'Prospector', 'Saloon Girl', 'Preacher', 'Bounty Hunter', 'Cavalry Officer', 'Banker', 'Blacksmith', 'Undertaker', 'Scout', 'Stagecoach Driver', 'Bandit', 'Settler', 'Lawman', 'Tracker', 'Gambler'],
    envs: ['Arid Desert', 'Rowdy Saloon', 'Dusty Main Street', 'Rugged Canyon', 'Cattle Ranch', 'Abandoned Mine', 'Railway Track', 'Frontier Outpost', 'Desert Mesa', 'Wide River', 'Snowy Mountain', 'Rolling Prairie', 'Town Jail', 'Old Church', 'Horse Stable', 'Trading Post', 'Ghost Town', 'Lonely Campfire', 'Deep Gorges', 'High Badlands'],
    props: ['Colt 45', 'Winchester Rifle', 'Leather Stetson', 'Iron Spurs', 'Lasso', 'Gun Holster', 'Gold Nuggets', 'Whisky Bottle', 'Poker Cards', 'Red Bandana', 'Leather Saddle', 'Sheriff Badge', 'Bullwhip', 'Metal Canteen', 'Harmonica', 'Stick of Dynamite', 'Horseshoes', 'Chewing Tobacco', 'Iron Pan', 'Coiled Rope']
  },
  'Steampunk': {
    roles: ['Victorian Aviator', 'Mad Inventor', 'Clockwork Automaton', 'Aristocrat', 'Aether Explorer', 'Airship Captain', 'Brass Mechanist', 'Scavenger', 'Royal Alchemist', 'Street Urchin', 'Air-Merchant', 'Diplomat', 'Clock-Scholar', 'Steam Guard', 'Pilot', 'Surgeon', 'Aether Smuggler', 'Deep Diver', 'Cartographer', 'Air-Lookout'],
    envs: ['Brass Laboratory', 'Airship Deck', 'Steam Factory', 'Victorian Library', 'Clock Tower Interior', 'Sky City Plaza', 'Underground Tunnel', 'Iron Greenhouse', 'Hangar', 'Gear Workshop', 'Observatory', 'Submarine Engine Room', 'Steam Port', 'Gothic Cathedral', 'Brass Market', 'Royal Palace', 'Ancient Ruins', 'City Sewers', 'Grand Train Station', 'Cobblestone Street'],
    props: ['Brass Goggles', 'Mechanical Compass', 'Clockwork Limb', 'Walking Cane', 'Gold Pocket Watch', 'Heavy Wrench', 'Lace Parasol', 'Ray Gun', 'Rolled Blueprint', 'Pulsing Tesla Coil', 'Top Hat', 'Steel Corset', 'Magnifying Lens', 'Aether Map', 'Glass Flask', 'Leather Satchel', 'Master Key', 'Rotary Gear', 'Copper Pipes', 'Pressure Gauge']
  },
  'Space Opera': {
    roles: ['Galactic Diplomat', 'Saber Knight', 'Shadow Lord', 'Smuggler', 'Interstellar Empress', 'Rebel Pilot', 'Alien Mercenary', 'Protocol Droid', 'Alien Prince', 'Starship Captain', 'Grand Admiral', 'Stellar Scout', 'Elite Assassin', 'Void Priest', 'Hangar Mechanic', 'Imperial Senator', 'Trade Merchant', 'Escapee', 'Clone Trooper', 'Telepathic Seer'],
    envs: ['Galactic Throne Room', 'Starship Bridge', 'Alien Jungle', 'High-Tech Space Port', 'Arid Desert Planet', 'Ice Moon Surface', 'Asteroid Belt', 'Ancient Star-Ruins', 'Floating Cloud City', 'Orbiting Space Station', 'Glowy Nebula', 'Hyperspace Tunnel', 'Ancient Temple', 'Starfighter Hangar', 'Cantina Bar', 'Council Chamber', 'Planetary Battlefield', 'Moon Base', 'Dimensional Portal', 'Reactor Core'],
    props: ['Laser Sword', 'Energy Shield', 'Heavy Blaster', 'Hologram Projector', 'Comlink', 'Royal Medallion', 'Cyber-augment', 'Flowing Cape', 'Jagged Crown', 'Floating Robot', 'Hand Scanner', 'Stellar Map', 'Rebreather Mask', 'Ceramic Armor', 'Ancient Staff', 'Glowy Potion', 'Starship Key', 'Electronic Data Pad', 'Imperial Badge', 'Signet Ring']
  },
  'Post-Apoc': {
    roles: ['Wasteland Scavenger', 'Road Warlord', 'Rust Mechanic', 'Desert Nomad', 'Raider', 'Field Healer', 'Tech-Priest', 'Radioactive Mutant', 'Vault Survivor', 'Settlement Guard', 'Slaver', 'Elite Tracker', 'Scrap Hunter', 'Silent Drifter', 'Barter Merchant', 'Scout', 'Village Leader', 'Rebel Fighter', 'Hermit', 'Resource Thief'],
    envs: ['Ruined Megacity', 'Deserted Highway', 'Metal Junk Yard', 'Scrap Fortress', 'Underground Vault', 'Radioactive Crater', 'Hidden Oasis', 'Fortified Settlement', 'Collapsed Bridge', 'Subway Tunnel', 'Decaying Power Plant', 'Abandoned Mall', 'Petrified Forest', 'Tidal Shore', 'Mountain Path', 'Combat Arena', 'Rusting Hangar', 'Dirt Farm', 'Makeshift Clinic', 'High-Security Laboratory'],
    props: ['Old Gas Mask', 'Rusty Machete', 'Spiked Shoulder Armor', 'Dented Canteen', 'Crumbled Map', 'Geiger Counter', 'Binoculars', 'Heavy Backpack', 'Iron Crowbar', 'Flaming Torch', 'Old Medkit', 'Metal Scraps', 'Ancient Compass', 'Welding Goggles', 'Bloodied Bandages', 'Survival Knife', 'Signal Flare', 'Transistor Radio', 'Heavy Key', 'Can of Fuel']
  },
  'Adventure': {
    roles: ['Archaeologist', 'Treasure Hunter', 'Jungle Guide', 'Navigator', 'Pilot', 'Mercenary', 'Wildlife Photographer', 'Scholar', 'Smuggler', 'Aristocrat', 'Expedition Soldier', 'Detective', 'Frontier Scout', 'Outlaw', 'Questing Knight', 'Merchant', 'Sailor', 'Hero', 'Villain', 'Loyal Sidekick'],
    envs: ['Dense Jungle', 'Ancient Tomb', 'Desert Ruins', 'Hidden Temple', 'Tropical Island', 'Ship Deck', 'Crystal Cave', 'Jagged Mountain Top', 'Bustling Market', 'City Streets', ' Dusty Library', 'Royal Museum', 'Busy Harbor', 'Airship Hangar', 'Medieval Castle', 'Remote Village', 'Rushing River', 'Lush Forest', 'Hidden Valley', 'Grassy Plain'],
    props: ['Bullwhip', 'Fedora', 'Old Map', 'Brass Compass', 'Torch', 'Hunting Knife', 'Binoculars', 'Leather Satchel', 'Golden Idol', 'Stone Key', 'Diary Journal', 'Revolver', 'Metal Canteen', 'Coiled Rope', 'Matchbox', 'Magnifying Lens', 'Honor Medal', 'Signet Ring', 'Leather Boots', 'Worn Hat']
  },
  'Thriller': {
    roles: ['Field Agent', 'Professional Assassin', 'Target', 'Deep-Cover Spy', 'Master Hacker', 'Detective', 'Key Witness', 'Victim', 'Criminal Mastermind', 'Getaway Driver', 'Bodyguard', 'Sniper', 'Politician', 'Investigative Reporter', 'Prosecutor', 'Doctor', 'Security Guard', 'Clerical Worker', 'Civilian', 'Police Officer'],
    envs: ['Safe House', 'Corporate High-rise', 'Underground Lab', 'Subway Station', 'Parking Garage', 'Luxury Hotel', 'Airport Terminal', 'Cold Server Room', 'Dark Alleyway', 'Windy Rooftop', 'Bank Vault', 'Hospital Corridor', 'Command Center', 'Moving Train', 'Speedboat', 'City Street', 'Modern Office', 'Apartment', 'Night Forest', 'Empty Warehouse'],
    props: ['Suppressed Pistol', 'Sleek Laptop', 'Wireless Earpiece', 'Fake Passport', 'Burner Phone', 'Silver Briefcase', 'Magnetic Keycard', 'Vial of Poison', 'Fiber Wire', 'Folding Knife', 'Binoculars', 'Digital Watch', 'Police Badge', 'Dark Sunglasses', 'Leather Gloves', 'Map', 'Lighter', 'Syringe', 'Duct Tape', 'Secret File']
  },
  'Historical': {
    roles: ['Armored Knight', 'Queen', 'King', 'Peasant', 'Viking Raider', 'Gladiator', 'Feudal Samurai', 'Golden-Age Pirate', 'Monk', 'Ancient Pharaoh', 'Roman Citizen', 'Trade Merchant', 'Roman Soldier', 'Priest', 'Artisan', 'Explorer', 'Scholar', 'Castle Guard', 'Slave', 'Noble'],
    envs: ['Stone Castle', 'Ancient Temple', 'Bloody Battlefield', 'Rural Village', 'Market Square', 'Grand Palace', 'Port Harbor', 'Wooden Ship', 'Gothic Cathedral', 'Overgrown Ruins', 'Roman Forum', 'Colosseum Arena', 'Monastery', 'Library Archive', 'Ploughed Farm', 'Endless Desert', 'Ancient Forest', 'Riverbank', 'Mountain Fortress', 'Isolated Island'],
    props: ['Steel Sword', 'Wooden Shield', 'Golden Crown', 'Full Plate Armor', 'Royal Scepter', 'Papyrus Scroll', 'Gold Coin', 'Runic Amulet', 'Wooden Staff', 'Silk Robe', 'Silver Goblet', 'Ancient Map', 'Embroidered Flag', 'Wax Seal', 'Iron Key', 'Honor Medal', 'Gold Ring', 'Jewelry', 'Bound Book', 'Farm Tool']
  },
  'Superhero': {
    roles: ['Cape Hero', 'Super Villain', 'Masked Vigilante', 'Sidekick', 'Mutant', 'Cyborg', 'Alien Entity', 'Demi-God', 'Tech-Genius', 'Secret Identity', 'Masked Hunter', 'Earth Guardian', 'Avenger', 'Protector', 'Anti-hero', 'Henchman', 'Civilian', 'Gov Agent', 'Lead Scientist', 'Field Commander'],
    envs: ['Futuristic Metropolis', 'Secret Volcano Lair', 'Command Center', 'Orbiting Space Station', 'Hi-Tech Lab', 'City Rooftop', 'Dark Alley', 'Alien Battlefield', 'Alien World', 'Hidden Dimension', 'City Street', 'Public Park', 'Art Museum', 'Modern School', 'Military Base', 'Headquarters', 'Universal Void', 'Clear Sky', 'Ocean Floor', 'Bat Cave'],
    props: ['Mask', 'Cape', 'Super Suit', 'Power Gauntlets', 'Holographic Visor', 'Team Emblem', 'Energy Shield', 'Custom Weapon', 'Utility Belt', 'High-Tech Gadget', 'Serum Vial', 'Energy Core', 'Space Gem', 'Power Staff', 'Power Ring', 'Activation Device', 'Remote Control', 'Tablet', 'Body Armor', 'Key Card']
  },
  'War': {
    roles: ['Frontline Soldier', 'Commander', 'Sniper', 'Combat Medic', 'Fighter Pilot', 'Recon Scout', 'Tank Driver', 'Combat Engineer', 'General', 'Recruit', 'Veteran', 'Spy', 'Partisan', 'Checkpoint Guard', 'War Hero', 'Prisoner', 'Civilian', 'Officer', 'Military Chaplain', 'Courier'],
    envs: ['Muddy Trench', 'Battlefield', 'Command Post', 'Ruined Town', 'Concrete Bunker', 'Airfield Hangar', 'Dense Forest', 'Beach Landing', 'Snowy Mountain', 'Arid Desert', 'Steamy Jungle', 'Strategic Bridge', 'Field Hospital', 'Military Camp', 'Runway', 'Supply Depot', 'Harbor', 'Main Road', 'Remote Village', 'Warship'],
    props: ['Rifle', 'Steel Helmet', 'Tactical Vest', 'Dog Tags', 'Tactical Map', 'Field Radio', 'Binoculars', 'Frag Grenade', 'Combat Knife', 'Metal Canteen', 'Medkit', 'Flashlight', 'Whistle', 'Signal Flare', 'Unit Badge', 'Shovel', 'Duffel Bag', 'Compass', 'Wrist Watch', 'Repair Tool']
  },
  'Mystery': {
    roles: ['Lead Detective', 'Inspector', 'Eye Witness', 'Prime Suspect', 'Butler', 'Maid', 'Family Doctor', 'Lawyer', 'Journalist', 'Nosy Neighbor', 'Rival', 'Stranger', 'Victim', 'Relative', 'Partner', 'Enemy', 'Expert', 'Informant', 'Guard', 'Driver'],
    envs: ['Old Manor House', 'Study Room', 'Grand Library', 'Overgrown Garden', 'Night Train', 'Ocean Liner', 'Hotel Lobby', 'Small Town', 'Office', 'Foggy Street', 'Crime Scene', 'Police Station', 'Lab', 'Hospital', 'Attic', 'Basement', 'Courtroom', 'Theater', 'Public Park', 'Social Club'],
    props: ['Magnifying Glass', 'Tobacco Pipe', 'Leather Notebook', 'Ink Pen', 'Evidence Clue', 'Old Photograph', 'Skeleton Key', 'Letter Opener', 'Vial of Poison', 'Sealed Letter', 'Legal Document', 'Watch', 'Jewelry', 'Drinking Glass', 'Black Umbrella', 'Bowler Hat', 'Glove', 'Evidence Bag', 'Street Map', 'Flashlight']
  },
  'Musical': {
    roles: ['Lead Singer', 'Dancer', 'Maestro', 'Diva', 'Starlet', 'Chorus Member', 'Choreographer', 'Director', 'Wealthy Patron', 'Rival', 'Lover', 'Super Fan', 'Musician', 'Composer', 'Stagehand', 'Critic', 'Manager', 'Agent', 'Busker', 'Artist'],
    envs: ['Grand Stage', 'Backstage', 'Rehearsal Room', 'Jazz Club', 'Opera House', 'Street Corner', 'Ballroom', 'Nightclub', 'Recording Studio', 'Public Park', 'Rooftop', 'Cafe', 'Diner', 'Apartment', 'Theater', 'Alleyway', 'Plaza', 'Fountain', 'Beach', 'Bridge'],
    props: ['Microphone', 'Tuxedo', 'Silk Gown', 'Baton', 'Sheet Music', 'Instrument', 'Top Hat', 'Cane', 'Bouquet', 'Mirror', 'Spotlight', 'Costume', 'Script', 'Vinyl Record', 'Poster', 'Ticket', 'Jewelry', 'Hand Fan', 'Mask', 'Dance Shoes']
  },
  'Samurai': {
    roles: ['Ronin', 'Daimyo', 'Ninja', 'Monk', 'Peasant', 'Merchant', 'Castle Guard', 'Assassin', 'Samurai', 'Geisha', 'Scholar', 'Blacksmith', 'Archer', 'Messenger', 'Bandit', 'Villager', 'Sensei', 'Student', 'Hermit', 'Warrior'],
    envs: ['Training Dojo', 'Bamboo Forest', 'Castle Tower', 'Zen Garden', 'Rice Paddy', 'Village Street', 'Mountain Temple', 'Riverbank', 'Battlefield', 'Tea House', 'Stone Bridge', 'Rocky Shore', 'Forest Path', 'Main Gate', 'Waterfall', 'Shrine', 'Market', 'Stable', 'Cave', 'Meadow'],
    props: ['Steel Katana', 'Wakizashi', 'Lacquered Armor', 'Kabuto Helmet', 'Long Bow', 'Arrow', 'Folding Fan', 'Scroll', 'Kimono', 'Sandals', 'Mask', 'Tea Set', 'Banner', 'Lantern', 'Tobacco Pipe', 'Ink Brush', 'Ink', 'Rice Paper', 'Bell', 'Coin']
  },
  'Cosmic Horror': {
    roles: ['Professor', 'Investigator', 'Cultist', 'Victim', 'Outsider', 'Dreamer', 'Artist', 'Sailor', 'Explorer', 'Scientist', 'Librarian', 'Doctor', 'Ancient One', 'Priest', 'Writer', 'Recluse', 'Wanderer', 'Guard', 'Witness', 'Child'],
    envs: ['Ancient Temple', 'Dark Library', 'Sunken City', 'Remote Island', 'Antarctic Base', 'Space Void', 'Dreamscape', 'Cursed Woods', 'Dusty Archive', 'Crypt', 'Laboratory', 'Lighthouse', 'Attic', 'Basement', 'Cave', 'Shore', 'Foggy Street', 'Dimension', 'Portal', 'Void'],
    props: ['Eldritch Book', 'Idol', 'Amulet', 'Telescope', 'Lantern', 'Diary', 'Map', 'Potion', 'Mask', 'Skull', 'Rune', 'Compass', 'Lens', 'Organ', 'Tentacle', 'Artifact', 'Key', 'Candle', 'Scroll', 'Mirror']
  },
  'Solar Punk': {
    roles: ['Gardener', 'Architect', 'Engineer', 'Artist', 'Community Leader', 'Teacher', 'Student', 'Healer', 'Artisan', 'Farmer', 'Pilot', 'Scout', 'Merchant', 'Inventor', 'Scientist', 'Baker', 'Weaver', 'Musician', 'Child', 'Elder'],
    envs: ['Vertical Forest', 'Solar Farm', 'Green City', 'Rooftop Garden', 'Eco-Village', 'Public Plaza', 'Library', 'Greenhouse', 'Workshop', 'River Park', 'Floating Island', 'Marketplace', 'School', 'Shared Kitchen', 'Community Center', 'Wind Farm', 'Coastal Town', 'Forest Path', 'Hub', 'Balcony'],
    props: ['Glass Jar', 'Tool', 'Seed', 'Potted Plant', 'Solar Panel', 'Sketchbook', 'Tablet', 'Woven Bag', 'Recycled Gear', 'Drone', 'Bike', 'Map', 'Flask', 'Badge', 'Hat', 'Scarf', 'Instrument', 'Lantern', 'Compass', 'Key']
  },
};

// ==========================================
// IMPROVED PHYSICAL TRAITS (47 MODULAR ITEMS)
// ==========================================
const DEFAULT_TRAITS: Omit<CharacterSubBlock, 'id'>[] = [
  // --- ETHNICITY (10) ---
  { type: 'traits', label: 'East Asian', text: 'of East Asian descent' },
  { type: 'traits', label: 'South Asian', text: 'of South Asian descent' },
  { type: 'traits', label: 'Caucasian', text: 'of Caucasian / Northern European descent' },
  { type: 'traits', label: 'African', text: 'of African / Black descent' },
  { type: 'traits', label: 'Middle Eastern', text: 'of Middle Eastern descent' },
  { type: 'traits', label: 'Hispanic', text: 'of Hispanic / Latino descent' },
  { type: 'traits', label: 'Indigenous', text: 'of Indigenous / Native American descent' },
  { type: 'traits', label: 'Pacific Islander', text: 'of Pacific Islander descent' },
  { type: 'traits', label: 'SE Asian', text: 'of Southeast Asian descent' },
  { type: 'traits', label: 'Mixed-race', text: 'of mixed-race / multiracial background' },

  // --- AGE RANGES (5) ---
  { type: 'traits', label: 'Child', text: 'a child around 10 years old' },
  { type: 'traits', label: 'Teenager', text: 'a teenager in their mid-teens' },
  { type: 'traits', label: 'Young Adult', text: 'a young adult in their 20s' },
  { type: 'traits', label: 'Middle-aged', text: 'a middle-aged adult in their late 40s' },
  { type: 'traits', label: 'Elderly', text: 'an elderly person in their late 70s' },

  // --- GENDER (2) ---
  { type: 'traits', label: 'Male', text: 'male gender' },
  { type: 'traits', label: 'Female', text: 'female gender' },

  // --- WEIGHT RANGES (5) ---
  { type: 'traits', label: 'Very Slender', text: 'very slender, rail-thin physique' },
  { type: 'traits', label: 'Athletic', text: 'lean, athletic, and toned physique' },
  { type: 'traits', label: 'Average Build', text: 'average build and weight' },
  { type: 'traits', label: 'Heavy-set', text: 'heavy-set, plus-size physique' },
  { type: 'traits', label: 'Robust', text: 'robust, stocky, and powerfully built' },

  // --- HEIGHT RANGES (5) ---
  { type: 'traits', label: 'Petite', text: 'very short, petite height' },
  { type: 'traits', label: 'Short', text: 'short height' },
  { type: 'traits', label: 'Average Height', text: 'average height' },
  { type: 'traits', label: 'Tall', text: 'tall height' },
  { type: 'traits', label: 'Towering', text: 'towering, giant height' },

  // --- HAIR COLORS (5) ---
  { type: 'traits', label: 'Raven Black', text: 'pitch-black raven hair' },
  { type: 'traits', label: 'Platinum Blonde', text: 'platinum-blonde hair' },
  { type: 'traits', label: 'Fiery Red', text: 'fiery ginger-red hair' },
  { type: 'traits', label: 'Chestnut Brown', text: 'warm chestnut-brown hair' },
  { type: 'traits', label: 'Silver/Grey', text: 'steely silver-grey hair' },

  // --- EYE COLORS (5) ---
  { type: 'traits', label: 'Piercing Blue', text: 'piercing ice-blue eyes' },
  { type: 'traits', label: 'Emerald Green', text: 'deep emerald-green eyes' },
  { type: 'traits', label: 'Warm Amber', text: 'warm amber-golden eyes' },
  { type: 'traits', label: 'Dark Brown', text: 'dark chocolate-brown eyes' },
  { type: 'traits', label: 'Heterochromia', text: 'heterochromatic eyes (one blue, one brown)' },

  // --- FACIAL HAIR (5) ---
  { type: 'traits', label: 'Clean-shaven', text: 'completely clean-shaven face' },
  { type: 'traits', label: 'Light Stubble', text: 'five-o-clock shadow stubble' },
  { type: 'traits', label: 'Mustache', text: 'neat, well-groomed mustache' },
  { type: 'traits', label: 'Short Beard', text: 'short, boxed beard' },
  { type: 'traits', label: 'Heavy Beard', text: 'thick, heavy full beard' },

  // --- HAIR LENGTH (5) ---
  { type: 'traits', label: 'Bald', text: 'completely bald, shaved head' },
  { type: 'traits', label: 'Buzz Cut', text: 'very short buzz-cut hair' },
  { type: 'traits', label: 'Chin-length', text: 'chin-length bob hair' },
  { type: 'traits', label: 'Shoulder-length', text: 'shoulder-length hair' },
  { type: 'traits', label: 'Long/Flowing', text: 'waist-length flowing hair' },
];

const FALLBACK_ROLES = ['Adventurer', 'Professional', 'Warrior', 'Thinker', 'Artist', 'Leader', 'Outcast', 'Citizen', 'Specialist', 'Nomad', 'Worker', 'Guardian', 'Sage', 'Trickster', 'Ruler', 'Student', 'Merchant', 'Soldier', 'Wanderer', 'Icon'];
const FALLBACK_ENVS = ['Open Field', 'City Center', 'Natural Habitat', 'Inside Room', 'Wilderness', 'Abstract Space', 'Industrial Area', 'Historical Site', 'Modern Facility', 'Mystical Realm', 'Vast Desert', 'High Mountain', 'Deep Water', 'Quiet Library', 'Busy Street', 'Lush Garden', 'Forgotten Ruins', 'Liminal Space', 'Sunset Beach', 'Crowded Market'];
const FALLBACK_PROPS = ['Travel Bag', 'Basic Tool', 'Document', 'Light Source', 'Simple Garment', 'Protective Gear', 'Personal Keepsake', 'Writing Implement', 'Communication Device', 'Utility Belt', 'Headwear', 'Footwear', 'Ornament', 'Handheld Item', 'Belt Accessory', 'Outerwear', 'Sturdy Gloves', 'Eye Protection', 'Wallet/Pouch', 'Medallion'];

export const CharacterGenerator: React.FC<CharacterGeneratorProps> = ({ onSaveBlock }) => {
  const [inputs, setInputs] = useState({
    genre: '',
    role: '',
    traits: '',
    props: '',
    environment: '',
    style: ''
  });
  
  const [customSnippets, setCustomSnippets] = useState<CharacterSubBlock[]>([]);
  const [result, setResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);

  // Snippet Modal State
  const [isSnippetModalOpen, setIsSnippetModalOpen] = useState(false);
  const [snippetType, setSnippetType] = useState<CharacterSubBlock['type']>('traits');
  const [snippetLabel, setSnippetLabel] = useState('');
  const [snippetText, setSnippetText] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    loadCustomSnippets();
  }, []);

  const loadCustomSnippets = async () => {
    try {
      const data = await getCharacterSnippets();
      setCustomSnippets(data);
    } catch (e) {
      console.error("Failed to load snippets", e);
    }
  };

  const currentGenreData = useMemo(() => {
    return GENRE_MAP[inputs.genre] || null;
  }, [inputs.genre]);

  const dynamicRoles = useMemo(() => {
    const base = currentGenreData?.roles || FALLBACK_ROLES;
    return base.map(text => ({ type: 'role' as const, label: text, text }));
  }, [currentGenreData]);

  const dynamicEnvs = useMemo(() => {
    const base = currentGenreData?.envs || FALLBACK_ENVS;
    return base.map(text => ({ type: 'environment' as const, label: text, text }));
  }, [currentGenreData]);

  const dynamicProps = useMemo(() => {
    const base = currentGenreData?.props || FALLBACK_PROPS;
    return base.map(text => ({ type: 'props' as const, label: text, text }));
  }, [currentGenreData]);

  const dynamicTraits = useMemo(() => {
      return DEFAULT_TRAITS;
  }, []);

  const handleGenerate = async () => {
    if (!inputs.genre || !inputs.role) return;
    setIsGenerating(true);
    setHasSaved(false);
    try {
      const desc = await generateCharacterDescription({
        ...inputs,
        style: inputs.style || 'digital art, highly detailed, masterpiece, sharp focus, cinematic lighting'
      });
      setResult(desc);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (!result) return;
    const title = `${inputs.role || 'Character'}${inputs.genre ? ` (${inputs.genre})` : ''}`;
    onSaveBlock({
      title,
      content: result,
      tag: 'Characters',
      subTag: inputs.genre || 'General'
    });
    setHasSaved(true);
  };

  const handleReset = () => {
    setInputs({ genre: '', role: '', traits: '', props: '', environment: '', style: '' });
    setResult('');
    setHasSaved(false);
  };

  const setInputValue = (field: keyof typeof inputs, value: string) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const isSnippetActive = (field: keyof typeof inputs, textToMatch: string) => {
    const current = inputs[field];
    if (!current) return false;
    const escaped = escapeRegExp(textToMatch.trim());
    const regex = new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i');
    return regex.test(current);
  };

  const toggleSnippetText = (field: keyof typeof inputs, textToToggle: string) => {
    setInputs(prev => {
      const current = prev[field];
      const escaped = escapeRegExp(textToToggle.trim());
      const regex = new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i');
      
      if (regex.test(current)) {
        let next = current.replace(regex, (match, p1, p2) => {
          if (p1 && p2) return p1.includes(',') && p2.includes(',') ? ', ' : '';
          return '';
        });
        return { ...prev, [field]: next.trim().replace(/^,|,$/g, '').trim() };
      } else {
        const clean = current.trim();
        const next = clean ? (clean.endsWith(',') ? `${clean} ${textToToggle}` : `${clean}, ${textToToggle}`) : textToToggle;
        return { ...prev, [field]: next };
      }
    });
  };

  const openSnippetModal = (type: CharacterSubBlock['type']) => {
    setSnippetType(type);
    setSnippetLabel('');
    setSnippetText('');
    setIsSnippetModalOpen(true);
  };

  const handleSaveSnippet = async () => {
    if (!snippetLabel || !snippetText) return;
    try {
      const newSnippet = await saveCharacterSnippet({
        type: snippetType,
        label: snippetLabel,
        text: snippetText,
        isCustom: true
      });
      if (newSnippet.id) {
          setCustomSnippets(prev => [newSnippet, ...prev]);
      } else {
          loadCustomSnippets();
      }
      setIsSnippetModalOpen(false);
    } catch (e) {
      alert("Failed to save snippet");
    }
  };

  const handleDeleteSnippet = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!id || id === 'undefined' || id.startsWith('local_cs_')) {
        alert("This snippet is not yet synced. Please refresh.");
        return;
    }

    if (!window.confirm("Delete this custom snippet permanently?")) return;
    
    setDeletingId(id);
    try {
      await deleteCharacterSnippet(id);
      setCustomSnippets(prev => prev.filter(s => s.id !== id));
    } catch (e) {
      alert("Cloud deletion failed.");
    } finally {
      setDeletingId(null);
    }
  };

  const renderSnippetChips = (type: CharacterSubBlock['type'], defaults: Omit<CharacterSubBlock, 'id'>[], field: keyof typeof inputs) => {
    const custom = customSnippets.filter(s => s.type === type);
    const all = [...custom, ...defaults];
    
    return (
      <div className="flex flex-wrap gap-2 max-h-56 overflow-y-auto pr-2 scrollbar-none pb-2 mt-2">
        <button 
          onClick={() => openSnippetModal(type)}
          className="px-3 py-1.5 rounded-lg bg-indigo-900/20 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider h-10 shadow-sm"
        >
          <Plus size={14} /> Add
        </button>
        {all.map((s, i) => {
          const snippet = s as any;
          const isActive = isSnippetActive(field, snippet.text);
          
          const isDeleting = deletingId === snippet.id;
          const chipKey = snippet.isCustom ? `custom-${snippet.id}` : `default-${type}-${i}-${snippet.label}`;
          
          return (
            <div key={chipKey} className="group relative">
              <button 
                onClick={() => !isDeleting && toggleSnippetText(field, snippet.text)}
                disabled={isDeleting}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all flex items-center gap-2 h-10 whitespace-nowrap relative select-none ${
                  isActive 
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                    : snippet.isCustom 
                      ? 'bg-slate-800 border-indigo-500/50 text-indigo-200 hover:border-indigo-400' 
                      : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                } ${isDeleting ? 'opacity-50 cursor-wait' : 'hover:scale-105 active:scale-95'}`}
              >
                {isDeleting && <Loader2 size={12} className="animate-spin" />}
                {snippet.label}
              </button>
              {snippet.isCustom && !isDeleting && (
                <button 
                  onClick={(e) => handleDeleteSnippet(snippet.id!, e)}
                  className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full h-4 w-4 hover:bg-red-500 transition-all z-20 shadow-lg border border-slate-950 flex items-center justify-center"
                >
                  <X size={10} strokeWidth={3} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const isFormValid = inputs.genre && inputs.role;

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
            <User className="text-indigo-500" size={28} />
            Character Forge
          </h1>
          <p className="text-slate-400 text-sm">Select a Hollywood genre and synthesize high-fidelity characters.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-8 shadow-xl">
              
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Shield size={16} /> 1. Select Hollywood Genre
                </label>
                <div className="flex flex-wrap gap-2">
                    {DEFAULT_GENRES.map((g, idx) => (
                        <button
                            key={idx}
                            onClick={() => setInputValue('genre', g.text)}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                                inputs.genre === g.text 
                                ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                                : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400'
                            }`}
                        >
                            {g.label}
                        </button>
                    ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <Briefcase size={16} /> 2. Pick a Role
                  </label>
                  <input 
                    type="text"
                    placeholder="Search or enter role..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-indigo-500 transition-all text-sm h-12"
                    value={inputs.role}
                    onChange={(e) => setInputValue('role', e.target.value)}
                  />
                  {renderSnippetChips('role', dynamicRoles, 'role')}
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <MapPin size={16} /> 3. Scene / Environment
                  </label>
                  <input 
                    type="text"
                    placeholder="Search or enter scene..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-indigo-500 transition-all text-sm h-12"
                    value={inputs.environment}
                    onChange={(e) => setInputValue('environment', e.target.value)}
                  />
                  {renderSnippetChips('environment', dynamicEnvs, 'environment')}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Palette size={16} /> 4. Physical Traits
                </label>
                <textarea 
                  placeholder="Ethnicity, age, build, hair, eyes..."
                  className="w-full h-24 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition-all resize-none text-sm font-mono shadow-inner"
                  value={inputs.traits}
                  onChange={(e) => setInputValue('traits', e.target.value)}
                />
                {renderSnippetChips('traits', dynamicTraits, 'traits')}
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Shirt size={16} /> 5. Props & Attire
                </label>
                <textarea 
                  placeholder="Describe clothing, weapons..."
                  className="w-full h-24 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition-all resize-none text-sm font-mono shadow-inner"
                  value={inputs.props}
                  onChange={(e) => setInputValue('props', e.target.value)}
                />
                {renderSnippetChips('props', dynamicProps, 'props')}
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Wand2 size={16} /> 6. Overall Visual Style
                </label>
                <div className="flex flex-wrap gap-2">
                    {DEFAULT_STYLES.map((s, idx) => {
                        const isActive = inputs.style === s.text;
                        return (
                          <button
                              key={idx}
                              onClick={() => setInputValue('style', s.text)}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all flex items-center gap-2 ${
                                  isActive 
                                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                                  : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400'
                              }`}
                          >
                              {s.icon}
                              {s.label}
                          </button>
                        );
                    })}
                </div>
                <textarea 
                  placeholder="Custom style prompt (e.g. oil painting, neon lights)..."
                  className="w-full h-16 bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-indigo-500 transition-all resize-none text-sm font-mono"
                  value={inputs.style}
                  onChange={(e) => setInputValue('style', e.target.value)}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={!isFormValid || isGenerating}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all shadow-lg ${
                    isGenerating 
                    ? 'bg-indigo-900/50 text-indigo-300 cursor-wait' 
                    : !isFormValid 
                      ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20'
                  }`}
                >
                  {isGenerating ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
                  {isGenerating ? 'Synthesizing...' : 'Synthesize Character Snippet'}
                </button>
                <button
                  onClick={handleReset}
                  className="px-6 bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-all border border-slate-700 hover:border-slate-500 shadow-md"
                  title="Reset All"
                >
                  <RotateCcw size={20} />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col h-full sticky top-8">
            <div className={`flex-1 rounded-xl border transition-all flex flex-col overflow-hidden shadow-2xl min-h-[400px] ${
              result ? 'bg-slate-900 border-indigo-500/30' : 'bg-slate-900/20 border-slate-800 border-dashed'
            }`}>
              <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Output Block</span>
                {result && (
                  <button 
                    onClick={handleSave}
                    disabled={hasSaved}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      hasSaved 
                      ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' 
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg'
                    }`}
                  >
                    {hasSaved ? <Check size={14} /> : <Save size={14} />}
                    {hasSaved ? 'Saved' : 'Add to Library'}
                  </button>
                )}
              </div>
              <div className="flex-1 p-6 relative">
                {!result && !isGenerating ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-700 p-8 text-center">
                    <User size={32} className="opacity-10 mb-4" />
                    <p className="text-sm font-medium">Ready for synthesis</p>
                    <p className="text-xs mt-2 opacity-50">Pick a genre and role to begin.</p>
                  </div>
                ) : isGenerating ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-indigo-500 bg-slate-950/20 backdrop-blur-sm z-10">
                        <Loader2 size={40} className="animate-spin mb-4" />
                        <span className="text-xs font-bold animate-pulse tracking-widest uppercase">Forging...</span>
                    </div>
                ) : (
                  <div className="font-mono text-xs text-slate-300 leading-relaxed h-full overflow-y-auto custom-scrollbar whitespace-pre-wrap">
                    {result}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Snippet Modal */}
      {isSnippetModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="font-bold text-lg text-white">
                New {snippetType.charAt(0).toUpperCase() + snippetType.slice(1)}
              </h3>
              <button onClick={() => setIsSnippetModalOpen(false)} className="text-slate-500 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Chip Label</label>
                <input 
                  type="text" 
                  placeholder="Short name..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:border-indigo-500 outline-none transition-all"
                  value={snippetLabel}
                  onChange={(e) => setSnippetLabel(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Prompt Text</label>
                <textarea 
                  placeholder="The actual prompt text..."
                  className="w-full h-32 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:border-indigo-500 outline-none resize-none transition-all"
                  value={snippetText}
                  onChange={(e) => setSnippetText(e.target.value)}
                />
              </div>
              <button 
                onClick={handleSaveSnippet}
                disabled={!snippetLabel || !snippetText}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-bold py-3 rounded-lg transition-all shadow-lg active:scale-95"
              >
                Save Snippet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
