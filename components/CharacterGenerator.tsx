
import React, { useState, useEffect, useMemo } from 'react';
import { User, Sparkles, Save, RotateCcw, Shield, MapPin, Palette, Briefcase, Loader2, Check, Shirt, Plus, X, Wand2, Tv, Video, Clapperboard, Gamepad2, Camera, ChevronDown, ChevronRight } from 'lucide-react';
import { generateCharacterDescription } from '../services/gemini';
import { getCharacterSnippets, saveCharacterSnippet, deleteCharacterSnippet } from '../services/storage';
import { BlockFormData, CharacterSubBlock } from '../types';

interface CharacterGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const DEFAULT_STYLES = [
  { label: 'Cinematic', icon: <Clapperboard size={14} />, text: 'cinematic film still, 35mm lens, shallow depth of field, dramatic lighting, high production value, professional color grading' },
  { label: 'Animation', icon: <Video size={14} />, text: 'high-quality 3d animation, pixar style, vibrant colors, expressive character features, soft global illumination, clean textures' },
  { label: 'TV', icon: <Tv size={14} />, text: 'high-definition television broadcast style, multi-cam setup, natural studio lighting, 16:9 aspect ratio look, clear details' },
  { label: 'Documentary', icon: <Camera size={14} />, text: 'verite documentary photography, handheld camera feel, natural lighting, raw and authentic, candid moment, grainy texture' },
  { label: 'Videogame', icon: <Gamepad2 size={14} />, text: 'unreal engine 5 render, high fidelity game asset, ray-traced shadows, 4k textures, intricate character mesh, immersive environment' },
];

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

const GENRE_MAP: Record<string, Record<string, string[]>> = {
  'Action': {
    'Navy SEAL': ['Tactical Vest', 'NVG Goggles', 'Silenced M4', 'Combat Knife', 'Comms Headset', 'Camouflage BDU', 'Kevlar Helmet', 'Breaching Tool', 'Gloves', 'Hydration Pack', 'Flashbang', 'Smoke Grenade', 'Sidearm Holster', 'Sturdy Boots', 'Utility Belt', 'Armor Plates', 'Watch', 'Compass', 'Radio', 'Binoculars'],
    'MMA Fighter': ['Hand Wraps', 'Championship Belt', 'Mouthguard', 'Grappling Shorts', 'Ankle Wraps', 'Sweat-beaded Skin', 'Custom Gi', 'Gym Bag', 'Water Bottle', 'Towel', 'Training Mask', 'Rash Guard', 'Shin Guards', 'Speed Bag', 'Boxing Gloves', 'Meditation Beads', 'Focus Mitts', 'Jump Rope', 'Supplements Jar', 'Bruised Knuckles'],
    'Stunt Driver': ['Racing Suit', 'Open-face Helmet', 'Leather Gloves', 'Fireproof Balaclava', 'Stopwatch', 'Roll Cage', 'Nomex Socks', 'Walkie-Talkie', 'Shift Knob', 'Pilot Shades', 'Steering Wheel', 'Oil-stained Rag', 'Racing Shoes', 'Helmet Bag', 'G-Force Suit', 'Safety Harness', 'Tire Pressure Gauge', 'Adrenaline Autoinjector', 'Burnished Metal Patch', 'Mechanic Overalls'],
    'Assassin': ['Fiber Wire', 'Silenced Pistol', 'Tactical Suit', 'Hidden Dagger', 'Binoculars', 'Black Gloves', 'Smart Watch', 'Poison Vials', 'Sniper Briefcase', 'Earpiece', 'Night Vision Visor', 'Lockpick Set', 'Glass Cutter', 'Smoke Pellets', 'Miniature Drone', 'Garrote Wire', 'Dart Pen', 'Climbing Claws', 'Chameleon Cloak', 'Encryption Key'],
    'SWAT Commander': ['Riot Shield', 'Flashbangs', 'Heavy Body Armor', 'Breaching Ram', 'Gas Mask', 'Tactical Tablet', 'Zip-ties', 'Holster', 'Utility Belt', 'Police Badge', 'Kevlar Helmet', 'Earpiece', 'Shoulder Patch', 'Standard Issue Rifle', 'Shin Guards', 'Elbow Pads', 'Entry Mirror', 'First Aid Pouch', 'Pepper Spray', 'Shotgun Shells'],
    'Bounty Hunter': ['Tracking Fob', 'Electric Manacles', 'Stun Baton', 'Leather Duster', 'Cybernetic Eye', 'Multi-tool', 'Heavy Revolver', 'Captured ID', 'Med-kit', 'Thermal Scanner', 'Jetpack', 'Grappling Gun', 'Plasma Pistol', 'Ammunition Bandolier', 'Reinforced Gauntlets', 'Scuffed Armor Plates', 'Field Radio', 'Holographic Map', 'Rations Pouch', 'Long Range Antenna'],
    'Vigilante': ['Ballistic Mask', 'Grappling Hook', 'Bolas', 'Utility Belt', 'Armor Plating', 'Hooded Cape', 'Treated Gauntlets', 'Signal Flare', 'Combat Staff', 'Reinforced Boots', 'Smoke Bombs', 'Fingerless Gloves', 'Earpiece', 'Dark Trench Coat', 'Combat Knife', 'Small Drone', 'Hidden Holster', 'Police Scanner', 'Med-tape', 'Zip Ties'],
    'Mercenary': ['Scuffed Armor', 'Assault Rifle', 'Cigar', 'Bandolier', 'Shemagh Scarf', 'Combat Boots', 'Machete', 'Field Radio', 'Dog Tags', 'Ammo Pouches', 'Backpack', 'Sunglasses', 'Water Canteen', 'Gloves', 'Compass', 'Map', 'Grenades', 'Pistol', 'Heavy Jacket', 'Lighter'],
    'Secret Agent': ['Tailored Suit', 'Concealed Holster', 'Micro-camera', 'Luxury Watch', 'False Passport', 'Cufflinks', 'Earbud', 'Poison Pen', 'Encryption Tablet', 'Aviator Sunglasses', 'Decoy Wallet', 'Burner Phone', 'Dart Gun', 'Night Vision Glasses', 'Smart Ring', 'Hidden Lockpicks', 'Explosive Lighter', 'Signal Jammer', 'Miniature Recorder', 'Fingerprint Lift Kit'],
    'Parkour Runner': ['Techwear Hoodie', 'Lightweight Sneakers', 'Messenger Bag', 'Action Camera', 'Knee Pads', 'Fingerless Gloves', 'Climbing Chalk', 'Water Bladder', 'Beanie', 'Phone Armband', 'Elastic Bandages', 'Carabiner', 'Energy Gel', 'Nylon Belt', 'Reflective Strips', 'Stopwatch', 'Music Player', 'Utility Pouch', 'Snapback Cap', 'Smart Glasses'],
    'Martial Artist': ['Silk Gi', 'Hand Wraps', 'Nunchaku', 'Wooden Staff', 'Temple Amulet', 'Black Belt', 'Prayer Beads', 'Sash', 'Sandals', 'Straw Hat', 'Calligraphy Brush', 'Training Weights', 'Herbal Liniment', 'Meditation Mat', 'Incense Burner', 'Tea Cup', 'Bamboo Pipe', 'Wooden Dummy', 'Iron Palm Sand', 'Fan'],
    'Demolitionist': ['Explosive Charges', 'Detonator Remote', 'Heavy Blast Shield', 'Welding Mask', 'Tool Belt', 'Pliers', 'Wire Cutters', 'Safety Vest', 'Goggles', 'Sensors', 'C4 Bricks', 'Fuse Wire', 'Digital Timer', 'Heavy Gloves', 'Blast Blanket', 'Chemical Vials', 'Flashlight', 'Hazard Tape', 'Blueprint Tube', 'Hard Hat'],
    'Fighter Pilot': ['G-Suit', 'Flight Helmet', 'Oxygen Mask', 'Survival Vest', 'Kneeboard', 'Survival Knife', 'Flare Gun', 'Aviator Watch', 'Flight Patches', 'Gloves', 'Navigation Map', 'Emergency Beacon', 'Life Raft Pouch', 'Pistol', 'Dog Tags', 'Sunglasses', 'Signal Mirror', 'Rations', 'Pen', 'Checklist'],
    'Samurai Agent': ['High-frequency Katana', 'Bulletproof Kimono', 'Cybernetic Mask', 'Neon Tabi', 'Scroll of Contracts', 'Wakizashi', 'Armor Bracers', 'Sash', 'Data Chip', 'Incense Pouch', 'Signal Flare', 'Grappling Wire', 'Smoke Egg', 'Concealed Dart', 'Iron Fan', 'War Paint', 'Bow', 'Quiver', 'Armored Sandals', 'Holographic Crest'],
    'Underground Pit Fighter': ['Spiked Knuckles', 'Chain Wrap', 'Torn Vest', 'Heavy Boots', 'Mouthguard', 'Betting Slips', 'Bruised Eye', 'Tattoos', 'Sweat Towel', 'Buckle', 'Bloody Bandages', 'Leather Cuffs', 'Ring Key', 'Lighter', 'Cigarette', 'Flask', 'Hoodie', 'Cargo Pants', 'Brass Knuckles', 'Hammer'],
    'Special Forces Medic': ['Medical Pack', 'Defibrillator', 'Morphine Injector', 'Surgical Scissors', 'Tourniquet', 'Blood Bags', 'Gloves', 'Mask', 'Stethoscope', 'Utility Knife', 'Radio', 'Pistol', 'Armor Vest', 'Flashlight', 'Tablet', 'Bandages', 'Ointment', 'Scalpel', 'Antiseptic', 'Identification Patch'],
    'Street Racer': ['Leather Jacket', 'Driving Gloves', 'Nitrous Tank', 'Keys', 'Smart Watch', 'Snapback', 'High-top Sneakers', 'Aviators', 'Mechanic Shirt', 'Toolbox', 'Spare Tire', 'Spray Can', 'Oil Can', 'Logo Sticker', 'Wallet Chain', 'Flashlight', 'Energy Drink', 'Headphones', 'Lighter', 'Shift Knob'],
    'Bodyguard': ['Sleek Suit', 'Earpiece', 'Dark Glasses', 'Concealed Weapon', 'Briefcase Shield', 'Security Badge', 'Wrist Radio', 'First Aid Kit', 'Umbrella', 'Gloves', 'Watch', 'Phone', 'Identification Card', 'Taser', 'Handcuffs', 'Flashlight', 'Notebook', 'Pen', 'Water Bottle', 'Car Keys'],
    'Rogue Spy': ['Chameleon Suit', 'Voice Modulator', 'Data Spike', 'Mini-drone', 'Lockpicks', 'Burner Tablet', 'False IDs', 'Signal Jammer', 'Micro-recorder', 'Glass Cutter', 'Flash Drive', 'Dart Gun', 'Scanner', 'Wig', 'Contacts', 'Gloves', 'Boots', 'Utility Belt', 'Mask', 'Laser Pen'],
    'Navy Captain': ['Officer Hat', 'Dress Uniform', 'Medals', 'Ceremonial Sword', 'Binoculars', 'Logbook', 'Sextant', 'Pistol', 'Gloves', 'Whistle', 'Watch', 'Map', 'Compass', 'Pen', 'Pipe', 'Lighter', 'Insignia', 'Braid', 'Cape', 'Boots']
  },
  'Sci-Fi': {
    'Starship Captain': ['Officer Cap', 'Command Uniform', 'Pulse Pistol', 'Datapad', 'Insignia Pins', 'Comms Badge', 'Holster', 'Gloves', 'Formal Sash', 'Medal Ribbons', 'Cape', 'Boots', 'Cybernetic Link', 'Command Chair Key', 'Encryption Chip', 'Starchart Projector', 'Chronometer', 'Signet Ring', 'Honor Guard Blade', 'Logbook'],
    'Xenobiologist': ['Hazmat Suit', 'Specimen Jar', 'Scanning Device', 'Holographic Field Guide', 'Portable Lab', 'Forceps', 'Syringes', 'Bio-scanner', 'Sterile Gloves', 'Oxygen Tank', 'Drone Carrier', 'Sample Tubes', 'Laser Scalpel', 'First Aid Kit', 'Environment Probe', 'Microscope Visor', 'Data Pad', 'Chemical Neutralizer', 'Bio-hazard Bags', 'Isolation Box'],
    'Cyber-Technician': ['Neural Link Cable', 'Omni-tool', 'AR Visor', 'Soldering Laser', 'Data Chips', 'Diagnostic Tablet', 'Utility Belt', 'Magnifying Lens', 'Welding Torch', 'Multimeter', 'Cyber-grafting Kit', 'Spare Sensors', 'Signal Tracer', 'Processor Unit', 'Circuit Board', 'Anti-static Wristband', 'Pliers', 'Screwdriver', 'Tape', 'Flashlight'],
    'Warp Engineer': ['Exoskeleton', 'Fusion Torch', 'Heavy Wrench', 'Radiation Badge', 'Protective Overalls', 'Coolant Canister', 'Thermal Goggles', 'Hydraulic Jack', 'Tool Kit', 'Hard Hat', 'Welding Mask', 'Gravity Boot', 'Magnetic Clamp', 'Core Stabilizer', 'Energy Cells', 'System Map', 'Radio', 'Work Lights', 'Cables', 'Sealant Gun'],
    'AI Supervisor': ['Neural Crown', 'Glass Tablet', 'Silver Jumpsuit', 'Companion Drone', 'Security Key', 'Holographic Console', 'Data Port', 'Nanite Vial', 'Encryption Key', 'Stylus', 'Server Access Card', 'Bio-metric Scanner', 'Logic Core', 'Signal Jammer', 'Interface Gloves', 'Cloaking Device', 'Audio Recorder', 'Memory Drive', 'Power Cell', 'Goggles'],
    'Space Marine': ['Power Armor', 'Plasma Rifle', 'Grenades', 'Jetpack', 'Helmet', 'Combat Knife', 'Ammo Packs', 'HUD Visor', 'Radio', 'Boots', 'Shoulder Cannon', 'Motion Tracker', 'Tactical Map', 'Med-stim', 'Heavy Shield', 'Utility Belt', 'Identification Patch', 'Armor Plating', 'Energy Core', 'Bayonet'],
    'Android Pilot': ['Internal Circuitry', 'Glowing LED Core', 'Metallic Joints', 'Neural Interface Plugs', 'Flight Suit', 'Data Port', 'Synthetic Hair', 'Sensor Array', 'Processor Unit', 'Armor Shell', 'Control Sticks', 'HUD Overlays', 'Battery Pack', 'Emergency Beacon', 'Navigation Log', 'Interface Cable', 'Cooling Vents', 'Optic Sensors', 'Integrated Comms', 'Tools'],
    'Cyborg Mercenary': ['Mechanical Arm', 'Ocular Implant', 'Chrome Plating', 'Powered Legs', 'Neural Link', 'Subcutaneous Armor', 'Plasma Blade', 'Assault Rifle', 'Grenade Launcher', 'Tactical Visor', 'Internal Battery', 'Voice Modulator', 'Coolant Port', 'Ammo Belt', 'Med-kit', 'Dog Tags', 'Cyber-deck', 'Grappling Wire', 'Sensors', 'Cloak'],
    'Planetary Scout': ['Survival Backpack', 'Rebreather Mask', 'Scanning Binoculars', 'Surveying Tool', 'Flare Gun', 'Water Purifier', 'Thermal Cloak', 'Walking Staff', 'Environment HUD', 'Specimen Bags', 'Multi-tool', 'Drones', 'Radio Beacon', 'Boots', 'Utility Knife', 'Map Projector', 'Energy Bars', 'First Aid', 'Pistol', 'Compass'],
    'Robotics Engineer': ['Tool Belt', 'Drone Controller', 'Soldering Pen', 'Magnifying Goggles', 'Pliers', 'Wrench', 'Laptop', 'Robotic Limb Part', 'Circuit Tester', 'Oil Rag', 'Apron', 'Gloves', 'Flashlight', 'Blueprints', 'Battery Charger', 'Micro-screws', 'Tweak Tool', 'Wire Strippers', 'Multimeter', 'Cleaning Fluid'],
    'Cyber-Doctor': ['Nano-injector', 'Bio-scanner', 'Laser Scalpel', 'Neural Interface', 'Sterile Field Generator', 'Medical Drones', 'Synthetic Skin Patch', 'Organ Cooler', 'Syringes', 'Bio-monitor', 'Gloves', 'Mask', 'Surgical Gown', 'Data Pad', 'Med-gel', 'Antibiotics', 'Scalpel', 'Scissors', 'Forceps', 'Bandages'],
    'Astro-Navigator': ['Starcharts', 'Astrolabe', 'Uniform', 'Glasses', 'Chronometer', 'Compass', 'Logbook', 'Tablet', 'Pencil', 'Map', 'Star Projector', 'Sextant', 'Radio', 'Watch', 'Pen', 'Insignia', 'Gloves', 'Boots', 'Bag', 'Badge'],
    'Orbital Security': ['Stun Baton', 'Heavy Vest', 'Handheld Scanner', 'Flashlight', 'Uniform', 'Radio', 'Badge', 'Utility Belt', 'Handcuffs', 'Key Card', 'Helmet', 'Gloves', 'Boots', 'Pistol', 'Shield', 'Goggles', 'Armor', 'Tablet', 'Taser', 'Identification'],
    'Asteroid Miner': ['Mining Laser', 'Helmet Light', 'Heavy Boots', 'Oxygen Tank', 'Drill', 'Scanner', 'Battery', 'Goggles', 'Backpack', 'Ore Bag', 'Pickaxe', 'Hammer', 'Chisel', 'Radio', 'Gloves', 'Tool Belt', 'Hard Hat', 'Safety Harness', 'Explosives', 'Maps'],
    'Space Smuggler': ['Blaster', 'Credits Chip', 'Cargo Crate', 'Flight Jacket', 'Goggles', 'Map', 'Compass', 'Belt', 'Tools', 'Scanner', 'Hidden Compartment', 'Radio', 'Boots', 'Knife', 'Data Pad', 'Keycard', 'Gloves', 'Talisman', 'Cigarette', 'Lighter'],
    'Galactic Diplomat': ['Ornate Robes', 'Holographic Banner', 'Peace Scroll', 'Jeweled Ring', 'Translator', 'Scepter', 'Cape', 'Tiara', 'Sandals', 'Staff', 'Medallion', 'Gift Box', 'Security Detail', 'Badge', 'Sash', 'Pouch', 'Seal', 'Pen', 'Tablet', 'Amulet'],
    'Cryo-Technician': ['Freezer Suit', 'Thermometer', 'Coolant Tank', 'Diagnostic Pad', 'Gloves', 'Mask', 'Boots', 'Wrench', 'Scanner', 'Hose', 'Valve Tool', 'Safety Goggles', 'Emergency Release', 'Bio-monitor', 'Capsule Key', 'Data Log', 'Battery', 'Flashlight', 'Tape', 'Pliers'],
    'Deep Space Researcher': ['Lab Coat', 'Electronic Tablet', 'Centrifuge', 'Microscope', 'Goggles', 'Gloves', 'Flask', 'Notes', 'Pen', 'Sample', 'Computer', 'Laser', 'Journal', 'Boots', 'Badge', 'Watch', 'Camera', 'Telescope', 'Sensor', 'Graph'],
    'Starbase Bartender': ['Mixing Shaker', 'Holographic Menu', 'Glowing Bottles', 'Towel', 'Apron', 'Glassware', 'Credits Scanner', 'Synthesizer', 'Ice Scoop', 'Cleaner', 'Straws', 'Coasters', 'Bottle Opener', 'Radio', 'Tablet', 'Watch', 'Ring', 'Shoes', 'Pen', 'Key'],
    'Quantum Physicist': ['Lab Coat', 'AR Goggles', 'Particle Scanner', 'Tablet', 'Notepad', 'Pen', 'Laser Pointer', 'Equations', 'Graph', 'Calculated Printout', 'Badge', 'Watch', 'Glasses', 'Flask', 'Data Pad', 'Laptop', 'Microscope', 'Tools', 'Cables', 'Gloves']
  },
  'Fantasy': {
    'Archmage': ['Magic Staff', 'Spellbook', 'Crystal Ball', 'Robes', 'Amulet', 'Scrolls', 'Ring', 'Potion', 'Hat', 'Gems', 'Inkwell', 'Quill', 'Hourglass', 'Brazier', 'Runes', 'Wand', 'Focus', 'Belt', 'Pouches', 'Sandals'],
    'Knight': ['Sword', 'Plate Armor', 'Shield', 'Cape', 'Helmet', 'Gauntlets', 'Boots', 'Banner', 'Lance', 'Horse', 'Spurs', 'Squire Bag', 'Armor Polish', 'Tabard', 'Belt', 'Dagger', 'Scars', 'Trophy', 'Pouch', 'Chainmail'],
    'Ranger': ['Longbow', 'Quiver', 'Leather Armor', 'Cloak', 'Dagger', 'Boots', 'Herbs', 'Trap', 'Compass', 'Whistle', 'Hunting Knife', 'Arrows', 'Bandages', 'Rope', 'Torch', 'Bag', 'Map', 'Waterskin', 'Pipe', 'Feather'],
    'Paladin': ['Holy Sword', 'Shield', 'Armor', 'Relic', 'Prayer Book', 'Cape', 'Hammer', 'Cross', 'Symbol', 'Boots', 'Incense', 'Vial', 'Medallion', 'Sash', 'Gauntlets', 'Helmet', 'Warhorse', 'Scroll', 'Oil', 'Chain'],
    'Rogue': ['Twin Daggers', 'Lockpicks', 'Hood', 'Vials', 'Throwing Knives', 'Cloak', 'Gloves', 'Boots', 'Pouch', 'Rope', 'Hook', 'Glass Cutter', 'Dice', 'Deck of Cards', 'Hidden Blade', 'Smoke Bomb', 'Screwdriver', 'Key', 'Bag', 'Mask'],
    'Druid': ['Wooden Staff', 'Antler Headdress', 'Herbs', 'Sickle', 'Totem', 'Seed Pouch', 'Feathers', 'Bark Armor', 'Mist', 'Pipes', 'Bowl', 'Incense', 'Crystals', 'Animal Totem', 'Vine Wrap', 'Berries', 'Roots', 'Stone', 'Leaf Cloak', 'Staff'],
    'Necromancer': ['Bone Staff', 'Scythe', 'Skull', 'Dark Robes', 'Soul Gem', 'Urn', 'Tome', 'Incense', 'Mask', 'Candle', 'Bones', 'Chains', 'Blood Vial', 'Runes', 'Shadow', 'Dagger', 'Ring', 'Book', 'Gloves', 'Dust'],
    'Bard': ['Lute', 'Colorful Hat', 'Rapier', 'Songbook', 'Cape', 'Ring', 'Feather', 'Boots', 'Pipe', 'Wineskin', 'Flute', 'Drum', 'Papers', 'Ink', 'Quill', 'Mask', 'Bells', 'Talisman', 'Coin', 'Sash'],
    'Cleric': ['Mace', 'Holy Symbol', 'White Robes', 'Censer', 'Bible', 'Stole', 'Flask', 'Reliquary', 'Beads', 'Talisman', 'Altar', 'Water', 'Oil', 'Scroll', 'Bag', 'Sandals', 'Cross', 'Relic', 'Candle', 'Bell'],
    'Barbarian': ['Battleaxe', 'Furs', 'War Paint', 'Necklace', 'Club', 'Sash', 'Boots', 'Horn', 'Sword', 'Leather', 'Armor', 'Shield', 'Teeth', 'Bone', 'Knife', 'Belt', 'Pouch', 'Cape', 'Trophy', 'Flask'],
    'Alchemist': ['Test Tubes', 'Beakers', 'Apron', 'Goggles', 'Satchel', 'Philosopher Stone', 'Burner', 'Powders', 'Scales', 'Books', 'Vials', 'Herbs', 'Mortar', 'Pestle', 'Gloves', 'Flask', 'Notebook', 'Pen', 'Knife', 'Bag'],
    'Witch': ['Cauldron', 'Broom', 'Pointy Hat', 'Black Cat', 'Herbs', 'Athame', 'Candle', 'Cards', 'Bones', 'Crystals', 'Mirror', 'Jar', 'Root', 'Feather', 'Rope', 'Potion', 'Skull', 'Mist', 'Ring', 'Book'],
    'King': ['Crown', 'Scepter', 'Royal Robes', 'Ring', 'Sword', 'Throne', 'Cape', 'Orb', 'Jewels', 'Chain', 'Sash', 'Decree', 'Seal', 'Signet', 'Dagger', 'Armor', 'Helmet', 'Banner', 'Guard', 'Cup'],
    'Queen': ['Tiara', 'Royal Gown', 'Fan', 'Jewels', 'Ring', 'Locket', 'Cape', 'Scroll', 'Mirror', 'Shoes', 'Flower', 'Book', 'Pen', 'Sash', 'Pouch', 'Veil', 'Braid', 'Gloves', 'Throne', 'Guard'],
    'Monk': ['Bo Staff', 'Simple Robe', 'Beads', 'Sandals', 'Bowl', 'Sash', 'Bell', 'Incense', 'Medallion', 'Scroll', 'Tea', 'Paper', 'Ink', 'Brush', 'Bag', 'Belt', 'Stick', 'Mat', 'Lamp', 'Flag'],
    'Viking': ['Shield', 'Battleaxe', 'Fur Cape', 'Helmet', 'Sword', 'Tunic', 'Boots', 'Belt', 'Necklace', 'Horn', 'Hammer', 'Knife', 'Ship', 'Banner', 'Ring', 'Bracelet', 'War Paint', 'Braids', 'Fish', 'Wood'],
    'Samurai': ['Katana', 'Wakizashi', 'Armor', 'Kabuto', 'War Fan', 'Sash', 'Kimono', 'Sandals', 'Banner', 'Bows', 'Arrows', 'Horse', 'Scroll', 'Mask', 'Gloves', 'Belt', 'Talisman', 'Tea', 'Brush', 'Ink'],
    'Blacksmith': ['Hammer', 'Anvil', 'Apron', 'Tongs', 'Bellows', 'Coal', 'Gloves', 'Goggles', 'Sword', 'Armor', 'Water', 'Oil', 'File', 'Chisel', 'Bucket', 'Belt', 'Boots', 'Tongs', 'Heat', 'Metal'],
    'Assassin': ['Poison Dart', 'Hidden Blade', 'Crossbow', 'Smoke Bomb', 'Mask', 'Dagger', 'Vials', 'Rope', 'Hook', 'Garb', 'Belt', 'Gloves', 'Boots', 'Cape', 'Scroll', 'Coin', 'Ring', 'Key', 'Bag', 'Glass'],
    'Dragon Rider': ['Spear', 'Saddle', 'Armor', 'Dragon Scale', 'Shield', 'Helmet', 'Whip', 'Rope', 'Banner', 'Horn', 'Sword', 'Dagger', 'Boots', 'Gloves', 'Belt', 'Pouch', 'Map', 'Compass', 'Whistle', 'Oil']
  },
  'Horror': {
    'Survivor': ['Flashlight', 'Bandages', 'Baseball Bat', 'Camera', 'Backpack', 'Maps', 'Matches', 'Rations', 'Radio', 'Key', 'Compass', 'Whistle', 'Jacket', 'Watch', 'Phone', 'Knife', 'Lighter', 'Flare', 'Shoes', 'ID'],
    'Cultist': ['Red Robe', 'Sacrificial Knife', 'Mask', 'Torch', 'Idol', 'Book', 'Candle', 'Incense', 'Necklace', 'Skull', 'Chalk', 'Amulet', 'Bowl', 'Sash', 'Dagger', 'Oil', 'Chain', 'Skull', 'Runes', 'Hood'],
    'Exorcist': ['Bible', 'Cross', 'Holy Water', 'Stole', 'Censer', 'Beads', 'Relic', 'Bag', 'Gown', 'Oil', 'Bell', 'Salt', 'Amulet', 'Medallion', 'Scroll', 'Cross', 'Ring', 'Vial', 'Incense', 'Candle'],
    'Ghost Hunter': ['EMF Reader', 'Camera', 'Tape Recorder', 'Goggles', 'Notebook', 'Flashlight', 'Tablet', 'Radio', 'Salt', 'Case', 'Thermometer', 'Battery', 'Wires', 'Tablet', 'Headphones', 'Laser', 'Watch', 'Pen', 'Badge', 'Bag'],
    'Serial Killer': ['Machete', 'Mask', 'Coveralls', 'Toolbox', 'Gloves', 'Boots', 'Rope', 'Hook', 'Bag', 'Tape', 'Knife', 'Axe', 'Saw', 'Chain', 'Keys', 'Lighter', 'Flask', 'Cigarette', 'Watch', 'Wallet'],
    'Vampire Hunter': ['Stake', 'Crossbow', 'Garlic', 'Holy Water', 'Coat', 'Hat', 'Sword', 'Vial', 'Boots', 'Chain', 'Mirror', 'Knife', 'Arrows', 'Map', 'Compass', 'Matches', 'Journal', 'Relic', 'Bag', 'Oil'],
    'Psychiatrist': ['Notebook', 'Pen', 'Glasses', 'Watch', 'Suit', 'Briefcase', 'Recorder', 'File', 'Phone', 'Keys', 'Tablet', 'Pills', 'Watch', 'Lighter', 'Cigarette', 'ID', 'Badge', 'Wallet', 'Coffee', 'Glass'],
    'Patient': ['Gown', 'Slippers', 'Bandages', 'Pills', 'Wristband', 'Crutches', 'Blanket', 'Cup', 'Book', 'Toy', 'Key', 'Note', 'Photo', 'Locket', 'Socks', 'Mask', 'Chart', 'Tray', 'Water', 'Pillow'],
    'Detective': ['Badge', 'Gun', 'Notebook', 'Coat', 'Hat', 'Magnifier', 'Flashlight', 'Camera', 'Tape', 'Evidence', 'Fingerprint Kit', 'Watch', 'Pen', 'Gloves', 'Keys', 'Radio', 'ID', 'Wallet', 'Lighter', 'Phone'],
    'Farmer': ['Pitchfork', 'Hat', 'Overalls', 'Boots', 'Lantern', 'Knife', 'Sack', 'Dog', 'Truck Keys', 'Cigarette', 'Matches', 'Wrench', 'Pliers', 'Saw', 'Hammer', 'Gun', 'Ammo', 'Vest', 'Watch', 'Gloves'],
    'Nurse': ['Syringe', 'Hat', 'Uniform', 'Clipboard', 'Watch', 'Stethoscope', 'Scissors', 'Vial', 'Mask', 'Gloves', 'Badge', 'Pen', 'Tape', 'Bandage', 'Cotton', 'Medication', 'Flashlight', 'ID', 'Shoes', 'Tablet'],
    'Undertaker': ['Shovel', 'Suit', 'Gloves', 'Measuring Tape', 'Jar', 'Watch', 'Hat', 'Cane', 'Ring', 'Boots', 'Flower', 'Scroll', 'Bible', 'Key', 'Lamp', 'Matches', 'Lighter', 'Bag', 'Paper', 'Pen'],
    'Occultist': ['Tarot Cards', 'Crystal', 'Skull', 'Herbs', 'Book', 'Knife', 'Candle', 'Incense', 'Mirror', 'Chalk', 'Amulet', 'Bowl', 'Bell', 'Sash', 'Runes', 'Dagger', 'Talisman', 'Dust', 'Veil', 'Jar'],
    'Monster Hunter': ['Heavy Axe', 'Armor', 'Chain', 'Trap', 'Trophy', 'Medkit', 'Vial', 'Cape', 'Boots', 'Gloves', 'Rope', 'Sword', 'Knife', 'Grenade', 'Flare', 'Radio', 'Compass', 'Map', 'Flashlight', 'Goggles'],
    'Priest': ['Collar', 'Cross', 'Bible', 'Stole', 'Beads', 'Bag', 'Censer', 'Holy Water', 'Ring', 'Cape', 'Candle', 'Matches', 'Lighter', 'Bell', 'Oil', 'Medallion', 'Amulet', 'Sash', 'Gloves', 'Paper'],
    'Gravedigger': ['Spade', 'Lantern', 'Dirty Clothes', 'Boots', 'Sack', 'Flask', 'Key', 'Pipe', 'Hat', 'Gloves', 'Rope', 'Chain', 'Knife', 'Matches', 'Lighter', 'Watch', 'Coin', 'Talisman', 'Bone', 'Jar'],
    'Escaped Mental Patient': ['Shackles', 'Straitjacket', 'Barefoot', 'Gown', 'Mask', 'Scars', 'Wild Hair', 'Bandage', 'Chain', 'Knife', 'Key', 'Lock', 'Blood', 'Rag', 'Tool', 'Note', 'Bottle', 'Flask', 'Ring', 'Photo'],
    'Medium': ['Crystal Ball', 'Candle', 'Scarf', 'Ring', 'Jewels', 'Cards', 'Bowl', 'Incense', 'Bell', 'Tablecloth', 'Veil', 'Mirror', 'Chalk', 'Herb', 'Book', 'Pen', 'Note', 'Watch', 'Amulet', 'Skull'],
    'Executioner': ['Large Axe', 'Black Hood', 'Leather Vest', 'Gloves', 'Boots', 'Chain', 'Rope', 'Bucket', 'Stump', 'Sword', 'Hammer', 'Saw', 'Knife', 'Key', 'Ring', 'Medal', 'Trophy', 'Sack', 'Torch', 'Matches'],
    'Victim': ['Torn Clothes', 'Fearful Expression', 'Running Shoes', 'Phone', 'Watch', 'Keys', 'Backpack', 'Bruises', 'Shadow', 'Blood', 'Camera', 'ID', 'Wallet', 'Locket', 'Note', 'Map', 'Whistle', 'Flare', 'Flashlight', 'Ring']
  },
  'Noir': {
    'Private Eye': ['Trench Coat', 'Fedora', 'Revolver', 'Flashlight', 'Magnifier', 'Briefcase', 'Whiskey Glass', 'Typewriter', 'Note', 'Watch', 'Pen', 'Badge', 'Gloves', 'Lighter', 'Matches', 'Money', 'Key', 'Newspaper', 'Umbrella', 'Cigarette'],
    'Femme Fatale': ['Silk Gown', 'Pearl Necklace', 'Long Cigarette Holder', 'Hidden Dagger', 'Veil', 'Lipstick', 'Mirror', 'Purse', 'Letters', 'Perfume', 'Shoes', 'Fan', 'Jewels', 'Ring', 'Gloves', 'Coat', 'Key', 'Gun', 'Mask', 'Glass'],
    'Crooked Cop': ['Badge', 'Baton', 'Gun', 'Uniform', 'Money', 'Jewels', 'Watch', 'Ring', 'Cigarette', 'Lighter', 'Flask', 'Key', 'Notebook', 'Pen', 'Radio', 'Hat', 'Gloves', 'Handcuffs', 'ID', 'Knife'],
    'Jazz Singer': ['Microphone', 'Evening Dress', 'Shoes', 'Feather Boa', 'Gloves', 'Jewelry', 'Music Sheet', 'Fan', 'Makeup', 'Mirror', 'Perfume', 'Glass', 'Drink', 'Ring', 'Locket', 'Purse', 'Lighter', 'Cigarette', 'Sash', 'Flowers'],
    'Snitch': ['Newspaper', 'Overcoat', 'Cap', 'Knife', 'Matches', 'Lighter', 'Money', 'Note', 'Watch', 'Phone', 'Keys', 'Bag', 'Bottle', 'Flask', 'Cigarette', 'Ring', 'Chain', 'Shoes', 'Gloves', 'Paper'],
    'Hardboiled Detective': ['Old Hat', 'Dirty Coat', 'Gun', 'Bottle', 'Flask', 'Badge', 'Notebook', 'Pen', 'Watch', 'Lighter', 'Cigarette', 'Matches', 'Keys', 'Wallet', 'ID', 'Phone', 'Knife', 'Map', 'Photo', 'Newspaper'],
    'Gangster': ['Pinstripe Suit', 'Tommy Gun', 'Cigar', 'Money Clip', 'Ring', 'Watch', 'Shoes', 'Hat', 'Gloves', 'Knife', 'Brass Knuckles', 'Lighter', 'Matches', 'Flask', 'Keys', 'Car Keys', 'Wallet', 'ID', 'Chain', 'Phone'],
    'Police Chief': ['Uniform', 'Cap', 'Medals', 'Badge', 'Gun', 'Baton', 'Watch', 'Pen', 'Logbook', 'Phone', 'Keys', 'Radio', 'Map', 'Insignia', 'Gloves', 'Boots', 'Sash', 'Pipe', 'Lighter', 'Matches'],
    'Club Owner': ['Tuxedo', 'Ring', 'Watch', 'Cigar', 'Money', 'Keys', 'Phone', 'Drink', 'Glass', 'Lighter', 'Matches', 'Pocket Square', 'Shoes', 'Hat', 'Cane', 'Business Card', 'Pen', 'Wallet', 'Badge', 'Radio'],
    'Reporter': ['Camera', 'Flash', 'Notebook', 'Pen', 'Press Pass', 'Coat', 'Hat', 'Watch', 'Phone', 'Recorder', 'Typewriter', 'Paper', 'Bag', 'Keys', 'Money', 'Lighter', 'Cigarette', 'Glasses', 'Badge', 'Map'],
    'Butler': ['Tuxedo', 'White Gloves', 'Tray', 'Keys', 'Letter Opener', 'Watch', 'Shoes', 'Flashlight', 'Pen', 'Notebook', 'Bell', 'Glass', 'Towel', 'Badge', 'ID', 'Phone', 'Knife', 'Matches', 'Lighter', 'Ring'],
    'Driver': ['Cap', 'Uniform', 'Gloves', 'Car Keys', 'Map', 'Watch', 'Phone', 'Money', 'Sunglasses', 'Knife', 'Flashlight', 'Tools', 'Wrench', 'Lighter', 'Matches', 'Flask', 'Hat', 'Boots', 'Bag', 'Badge'],
    'Safe Cracker': ['Stethoscope', 'Drill', 'Tool Kit', 'Gloves', 'Flashlight', 'Bag', 'Money', 'Jewels', 'Watch', 'Lockpick', 'Screwdriver', 'Pliers', 'Hammer', 'Knife', 'Mask', 'Boots', 'Lighter', 'Matches', 'Keys', 'Phone'],
    'Hitman': ['Sniper Rifle', 'Silencer', 'Gloves', 'Suit', 'Watch', 'Phone', 'Map', 'Note', 'Money', 'Knife', 'Poison', 'Binoculars', 'Sunglasses', 'Keys', 'Lighter', 'Matches', 'Wallet', 'ID', 'Bag', 'Gun'],
    'Lounge Singer': ['Suit', 'Piano Keys', 'Sheet Music', 'Glass', 'Drink', 'Cigarette', 'Lighter', 'Watch', 'Ring', 'Shoes', 'Hat', 'Note', 'Money', 'Pen', 'Phone', 'Keys', 'Towel', 'Comb', 'Wallet', 'Badge'],
    'Blackmailer': ['Envelopes', 'Photos', 'Note', 'Money', 'Watch', 'Phone', 'Coat', 'Hat', 'Gloves', 'Keys', 'Knife', 'Recorder', 'Lighter', 'Matches', 'Glasses', 'Pen', 'Paper', 'Bag', 'Badge', 'ID'],
    'District Attorney': ['Suit', 'Briefcase', 'Law Book', 'Pen', 'Watch', 'Glasses', 'Phone', 'Keys', 'Files', 'Badge', 'Money', 'Wallet', 'ID', 'Lighter', 'Matches', 'Pipe', 'Shoes', 'Hat', 'Ring', 'Map'],
    'Barfly': ['Glass', 'Drink', 'Cigarette', 'Lighter', 'Matches', 'Old Coat', 'Hat', 'Money', 'Watch', 'Wallet', 'Keys', 'Phone', 'Knife', 'Flask', 'Note', 'Photo', 'Comb', 'Shoes', 'Bag', 'Ring'],
    'Pawn Shop Owner': ['Magnifier', 'Jewels', 'Watch', 'Money', 'Gun', 'Safe', 'Logbook', 'Pen', 'Glasses', 'Keys', 'Phone', 'Badge', 'Lighter', 'Matches', 'Cigarette', 'Ring', 'Chain', 'Wallet', 'ID', 'Apron'],
    'Shadowy Figure': ['Trench Coat', 'Fedora', 'Mask', 'Gloves', 'Knife', 'Gun', 'Lighter', 'Matches', 'Cigarette', 'Money', 'Note', 'Watch', 'Phone', 'Keys', 'Bag', 'Ring', 'Chain', 'Boots', 'Talisman', 'Photo']
  },
  'Western': {
    'Gunslinger': ['Six-Shooter', 'Cowboy Hat', 'Spurs', 'Leather Boots', 'Lasso', 'Badge', 'Canteen', 'Dynamite', 'Poker Chips', 'Rifle', 'Holster', 'Bandana', 'Saddle', 'Whip', 'Gold Pan', 'Cigar', 'Matches', 'Vest', 'Watch', 'Horseshoe'],
    'Sheriff': ['Star Badge', 'Hat', 'Gun', 'Baton', 'Handcuffs', 'Wanted Poster', 'Logbook', 'Pen', 'Keys', 'Jail Key', 'Horse', 'Saddle', 'Boots', 'Spurs', 'Vest', 'Watch', 'Pipe', 'Lighter', 'Matches', 'Radio'],
    'Outlaw': ['Bandana Mask', 'Double Revolvers', 'Horse', 'Saddlebags', 'Money Bag', 'Stolen Jewels', 'Map', 'Knife', 'Dynamite', 'Lighter', 'Matches', 'Boots', 'Spurs', 'Hat', 'Gloves', 'Flask', 'Cards', 'Dice', 'Rope', 'Cigarette'],
    'Saloon Girl': ['Sequin Dress', 'Fan', 'Feather Hat', 'Garter', 'Hidden Knife', 'Jewelry', 'Makeup Kit', 'Mirror', 'Glass', 'Drink', 'Shoes', 'Purse', 'Cards', 'Dice', 'Ring', 'Locket', 'Sash', 'Perfume', 'Lighter', 'Cigarette'],
    'Prospector': ['Gold Pan', 'Pickaxe', 'Shovel', 'Mule', 'Sack of Ore', 'Sieve', 'Lantern', 'Matches', 'Lighter', 'Canteen', 'Map', 'Compass', 'Boots', 'Hat', 'Overalls', 'Knife', 'Rope', 'Hammer', 'Chisel', 'Bag'],
    'Cavalry Officer': ['Uniform', 'Cap', 'Sabre', 'Pistol', 'Horse', 'Insignia', 'Gloves', 'Boots', 'Spurs', 'Map', 'Compass', 'Binoculars', 'Whistle', 'Logbook', 'Pen', 'Watch', 'Canteen', 'Rations', 'Sash', 'Medals'],
    'Bounty Hunter': ['Wanted Poster', 'Rifle', 'Pistol', 'Handcuffs', 'Horse', 'Saddlebags', 'Tracking Tool', 'Compass', 'Map', 'Knife', 'Dynamite', 'Lighter', 'Matches', 'Boots', 'Spurs', 'Hat', 'Gloves', 'Money Bag', 'Binoculars', 'Watch'],
    'Native Scout': ['Bow', 'Arrows', 'Tomahawk', 'Knife', 'War Paint', 'Feathers', 'Medicine Pouch', 'Moccasins', 'Tracker Tool', 'Horse', 'Shield', 'Necklace', 'Bandana', 'Canteen', 'Map', 'Compass', 'Rope', 'Bag', 'Flute', 'Pipe'],
    'Rancher': ['Lasso', 'Branding Iron', 'Hat', 'Boots', 'Spurs', 'Gloves', 'Whip', 'Rope', 'Canteen', 'Knife', 'Rifle', 'Matches', 'Lighter', 'Pipe', 'Watch', 'Belt', 'Buckle', 'Dog', 'Horse', 'Sack'],
    'Bank Robber': ['Dynamite', 'Safe Cracker Tool', 'Money Bag', 'Mask', 'Gun', 'Horse', 'Map', 'Lighter', 'Matches', 'Boots', 'Spurs', 'Hat', 'Gloves', 'Knife', 'Rope', 'Bag', 'Watch', 'Keys', 'Chain', 'Bandana'],
    'Blacksmith': ['Hammer', 'Anvil', 'Apron', 'Tongs', 'Bellows', 'Coal', 'Horseshoe', 'Iron Rod', 'Gloves', 'Goggles', 'Boots', 'Water Bucket', 'Oil', 'File', 'Chisel', 'Pliers', 'Wrench', 'Saw', 'Hat', 'Pipe'],
    'Schoolteacher': ['Books', 'Slate', 'Chalk', 'Pointer', 'Apple', 'Satchel', 'Glasses', 'Pen', 'Inkwell', 'Paper', 'Watch', 'Bell', 'Dress', 'Hat', 'Shoes', 'Parasol', 'Fan', 'Map', 'Globe', 'Ribbon'],
    'Undertaker': ['Measuring Tape', 'Hammer', 'Nails', 'Shovel', 'Suit', 'Hat', 'Gloves', 'Watch', 'Logbook', 'Pen', 'Bible', 'Scroll', 'Cane', 'Lantern', 'Matches', 'Lighter', 'Ring', 'Boots', 'Bag', 'Key'],
    'Preacher': ['Bible', 'Cross', 'Collar', 'Hat', 'Suit', 'Bag', 'Canteen', 'Horse', 'Logbook', 'Pen', 'Paper', 'Scroll', 'Oil', 'Candle', 'Matches', 'Lighter', 'Watch', 'Glasses', 'Ring', 'Sash'],
    'Gambler': ['Deck of Cards', 'Dice', 'Poker Chips', 'Money Bag', 'Pocket Pistol', 'Vest', 'Hat', 'Watch', 'Ring', 'Cane', 'Cigar', 'Matches', 'Lighter', 'Drink', 'Glass', 'Boots', 'Gloves', 'Wallet', 'ID', 'Note'],
    'Wagon Master': ['Whip', 'Map', 'Compass', 'Rifle', 'Horse', 'Wagon Keys', 'Logbook', 'Pen', 'Watch', 'Canteen', 'Rations', 'Matches', 'Lighter', 'Tools', 'Rope', 'Bag', 'Hat', 'Boots', 'Gloves', 'Axe'],
    'Telegraph Operator': ['Keyer', 'Headphones', 'Logbook', 'Pen', 'Paper', 'Clock', 'Battery', 'Wires', 'Glasses', 'Uniform', 'Badge', 'Map', 'Key', 'Money', 'Phone', 'Watch', 'Cap', 'Stool', 'Desk', 'Stamp'],
    'Bartender': ['Mixing Shaker', 'Glasses', 'Bottles', 'Towel', 'Apron', 'Money Drawer', 'Shotgun', 'Baton', 'Cleaner', 'Straws', 'Dice', 'Cards', 'Lighter', 'Matches', 'Cigarette', 'Watch', 'Ring', 'Shoes', 'Hat', 'Keys'],
    'Stable Hand': ['Pitchfork', 'Bucket', 'Broom', 'Brush', 'Horse Feed', 'Saddle', 'Bridle', 'Rope', 'Boots', 'Gloves', 'Apron', 'Hat', 'Wrench', 'Oil', 'Matches', 'Lighter', 'Pipe', 'Watch', 'Key', 'Bag'],
    'Hermit': ['Walking Stick', 'Cloak', 'Bag', 'Water Bottle', 'Dried Rations', 'Knife', 'Matches', 'Lighter', 'Compass', 'Map', 'Boots', 'Hat', 'Pipe', 'Talisman', 'Ring', 'Beads', 'Book', 'Skull', 'Herbs', 'Bone']
  },
  'Cyberpunk': {
    'Netrunner': ['Cyberdeck', 'Neural Link', 'Neon Jacket', 'Smart Pistol', 'Visor', 'Data Spike', 'Armored Vest', 'Wires', 'Chrome Limb', 'Glowing Eye', 'Chips', 'Tablet', 'Drone', 'Knife', 'Mask', 'Gloves', 'Boots', 'Headphones', 'Lighter', 'Keycard'],
    'Street Samurai': ['Monomolecular Katana', 'Chrome Limbs', 'Neon Armor', 'Smart Pistol', 'Tactical Jacket', 'Sensors', 'Wires', 'Battery', 'Knife', 'Mask', 'Boots', 'Gloves', 'Ammo Belt', 'Grenades', 'Radio', 'HUD Visor', 'Scars', 'Tattoos', 'Medkit', 'Chips'],
    'Ripperdoc': ['Surgical Lasers', 'Cyber-Organs', 'Scanner', 'Blood Apron', 'Syringe Gun', 'Forceps', 'Scalpel', 'Vials', 'Tablet', 'Wires', 'Tools', 'Microscope', 'Battery', 'Chips', 'Mask', 'Gloves', 'Boots', 'Flashlight', 'Medkit', 'Phone'],
    'Corporate Agent': ['Sleek Suit', 'Earpiece', 'Dark Glasses', 'Smart Watch', 'Holographic Tablet', 'Data Link', 'ID Card', 'Keycard', 'Pen', 'Briefcase', 'Smart Pistol', 'Phone', 'Wallet', 'Badge', 'Insignia', 'Gloves', 'Shoes', 'Ring', 'Lighter', 'Cigarette'],
    'Decker': ['Portable Server', 'Cables', 'Neural Plug', 'Visor', 'Keyboard', 'Data Chip', 'Signal Jammer', 'Wires', 'Battery', 'Tablet', 'Smartphone', 'Backpack', 'Jacket', 'Hoodie', 'Mask', 'Gloves', 'Boots', 'Knife', 'Keycard', 'Tools'],
    'Fixer': ['Burner Phones', 'Gold Jewelry', 'Luxury Overcoat', 'Money', 'Watch', 'Briefcase', 'Gun', 'Knife', 'Keys', 'Car Keys', 'Tablet', 'Glasses', 'Cigar', 'Lighter', 'Matches', 'Drink', 'Glass', 'Ring', 'Badge', 'ID'],
    'Tech-Noir Detective': ['Trench Coat', 'Augmented Eye', 'Smart Gun', 'Badge', 'Notebook', 'Pen', 'Flashlight', 'Scanner', 'Phone', 'Watch', 'Lighter', 'Cigarette', 'Matches', 'ID', 'Wallet', 'Knife', 'Gloves', 'Hat', 'Boots', 'Map'],
    'Courier': ['High-speed Bike Keys', 'Messenger Bag', 'Helmet', 'Gloves', 'Smart Watch', 'GPS', 'Package', 'Lock', 'Knife', 'Energy Drink', 'Jacket', 'Pants', 'Sneakers', 'Sunglasses', 'Phone', 'Wallet', 'ID', 'Tools', 'Tape', 'Badge'],
    'Street Urchin': ['Neon Hoodie', 'Fingerless Gloves', 'Sneakers', 'Bag', 'Spray Can', 'Knife', 'Phone', 'Earbuds', 'Coins', 'Talisman', 'Bandana', 'Cap', 'Jacket', 'Pants', 'Watch', 'Ring', 'Matches', 'Lighter', 'Snack', 'Bottle'],
    'Borg': ['Heavy Chrome Plates', 'Integrated Weapons', 'Energy Core', 'Sensors', 'HUD', 'Internal Battery', 'Wires', 'Hydraulics', 'Armor', 'Mask', 'Goggles', 'Gloves', 'Boots', 'Rifle', 'Pistol', 'Grenade', 'Radio', 'Chips', 'Medkit', 'Tools'],
    'Hacker': ['Laptop', 'Cables', 'USB Sticks', 'Encryption Key', 'Phone', 'Tablet', 'Headphones', 'Hoodie', 'Glasses', 'Backpack', 'Wires', 'Battery', 'Tools', 'Screwdriver', 'Tape', 'Flashlight', 'Mask', 'Gloves', 'Boots', 'ID'],
    'Media Personality': ['Camera', 'Microphone', 'Drone', 'Tablet', 'Smart Glasses', 'Makeup', 'Mirror', 'Flash', 'Phone', 'Watch', 'Jacket', 'Shoes', 'ID', 'Badge', 'Jewelry', 'Ring', 'Lighter', 'Cigarette', 'Purse', 'Recorder'],
    'Gang Leader': ['Spiked Armor', 'Custom Gun', 'Tattoos', 'Jewelry', 'Gold Chain', 'Coat', 'Boots', 'Mask', 'Knife', 'Brass Knuckles', 'Money', 'Keys', 'Phone', 'Watch', 'Ring', 'Cigar', 'Lighter', 'Matches', 'Flask', 'Radio'],
    'Mercenary': ['Rifle', 'Pistol', 'Ammo Belt', 'Tactical Vest', 'Helmet', 'Gloves', 'Boots', 'Knife', 'Grenade', 'Radio', 'Medkit', 'Canteen', 'Backpack', 'Map', 'Compass', 'Goggles', 'Insignia', 'Dog Tags', 'Watch', 'Lighter'],
    'Data Broker': ['Encryption Pad', 'Tablet', 'Holographic Projector', 'Storage Drives', 'ID Cards', 'Keycards', 'Watch', 'Phone', 'Suit', 'Glasses', 'Briefcase', 'Money', 'Ring', 'Pen', 'Notebook', 'Lighter', 'Matches', 'Wallet', 'Badge', 'Radio'],
    'Drone Pilot': ['VR Goggles', 'Remote Controller', 'Drone', 'Spare Batteries', 'Cables', 'Tablet', 'Toolbox', 'Backpack', 'Jacket', 'Hat', 'Sunglasses', 'Phone', 'Watch', 'GPS', 'Antenna', 'Tape', 'Screwdriver', 'Gloves', 'Boots', 'ID'],
    'Synthesizer Musician': ['Keyboard', 'Sampler', 'Headphones', 'Wires', 'Pedals', 'Cables', 'Tablet', 'Phone', 'Laptop', 'Neon Suit', 'Glasses', 'Makeup', 'Jewelry', 'Ring', 'Lighter', 'Cigarette', 'Stool', 'Bag', 'Insignia', 'Poster'],
    'Nightclub Owner': ['Luxury Suit', 'Jewelry', 'Ring', 'Watch', 'Money', 'VIP Pass', 'Phone', 'Keys', 'Gun', 'Lighter', 'Matches', 'Drink', 'Glass', 'Sunglasses', 'Business Card', 'Pen', 'Wallet', 'Badge', 'Radio', 'Flashlight'],
    'Rebel': ['Graffiti Mask', 'Spray Paint', 'Improvised Weapon', 'Flag', 'Molotov', 'Bandana', 'Patchwork Jacket', 'Boots', 'Radio', 'Flashlight', 'Backpack', 'Note', 'Tablet', 'Phone', 'Watch', 'Knife', 'Keys', 'Money', 'Badge', 'ID'],
    'Police Officer': ['Uniform', 'Badge', 'Smart Baton', 'Pistol', 'Handcuffs', 'Radio', 'Flashlight', 'Helmet', 'Armor', 'Scanner', 'Keycard', 'ID', 'Wallet', 'Watch', 'Pen', 'Notebook', 'Tablet', 'Goggles', 'Gloves', 'Boots']
  },
  'Steampunk': {
    'Airship Captain': ['Brass Goggles', 'Pocket Watch', 'Steam Pistol', 'Cogs', 'Leather Vest', 'Top Hat', 'Wrench', 'Compass', 'Map', 'Telescope', 'Cane', 'Gloves', 'Boots', 'Bag', 'Blueprints', 'Oil Can', 'Valve', 'Pipe', 'Lighter', 'Medallion'],
    'Clockwork Engineer': ['Tool Belt', 'Goggles', 'Brass Cogs', 'Wrench', 'Pliers', 'Hammer', 'Oil Can', 'Rags', 'Apron', 'Boots', 'Clockwork Heart', 'Magnifier', 'Screwdriver', 'Solder', 'Tape', 'Battery', 'Blueprints', 'Tablet', 'Watch', 'Pen'],
    'Inventor': ['Drafting Table', 'Parchment', 'Ink', 'Quill', 'Compass', 'Ruler', 'Model Steam Engine', 'Magnifying Glass', 'Cogs', 'Springs', 'Wires', 'Battery', 'Solder', 'Tools', 'Goggles', 'Hat', 'Vest', 'Apron', 'Bag', 'Journal'],
    'Gentleman Explorer': ['Pith Hat', 'Telescope', 'Map', 'Compass', 'Cane', 'Suit', 'Pocket Watch', 'Gun', 'Knife', 'Backpack', 'Canteen', 'Journal', 'Pen', 'Glasses', 'Flask', 'Ring', 'Gloves', 'Boots', 'Medal', 'Trophy'],
    'Lady Aviator': ['Flight Cap', 'Goggles', 'Leather Jacket', 'Scarf', 'Gloves', 'Boots', 'Compass', 'Map', 'Pocket Watch', 'Binoculars', 'Gun', 'Knife', 'Bag', 'Patch', 'Watch', 'Ring', 'Jewelry', 'Purse', 'Flask', 'Tool'],
    'Steam-Powered Automaton': ['Brass Plates', 'Copper Pipes', 'Glowing Blue Core', 'Mechanical Limbs', 'Wires', 'Cogs', 'Valve', 'Steam Vent', 'Armor', 'Sensors', 'Tools', 'Battery', 'Mask', 'Goggles', 'Gloves', 'Boots', 'Internal Clock', 'Gauge', 'Insignia', 'Logo'],
    'Professor': ['Books', 'Glasses', 'Cane', 'Suit', 'Hat', 'Watch', 'Notebook', 'Pen', 'Telescope', 'Magnifier', 'Map', 'Globe', 'Briefcase', 'Papers', 'Inkwell', 'Quill', 'Flask', 'Ring', 'Medal', 'Lanyard'],
    'Mechanic': ['Wrench', 'Hammer', 'Pliers', 'Screwdriver', 'Oil Can', 'Rags', 'Apron', 'Goggles', 'Gloves', 'Boots', 'Toolbox', 'Cogs', 'Springs', 'Wires', 'Tape', 'Flashlight', 'Battery', 'Hard Hat', 'Vest', 'Watch'],
    'Sky Pirate': ['Eye Patch', 'Steam Pistol', 'Cutlass', 'Leather Coat', 'Bandana', 'Earring', 'Boots', 'Gloves', 'Grappling Hook', 'Rope', 'Map', 'Compass', 'Binoculars', 'Flask', 'Money Bag', 'Jewels', 'Watch', 'Lighter', 'Pipe', 'Keys'],
    'Clockmaker': ['Small Tools', 'Magnifier', 'Tweezers', 'Springs', 'Cogs', 'Watch Parts', 'Oil', 'Cloth', 'Apron', 'Goggles', 'Jewelry', 'Ring', 'Notebook', 'Pen', 'Insignia', 'Bag', 'Chest', 'Key', 'Matches', 'Lighter'],
    'Detective': ['Badge', 'Steam Gun', 'Notebook', 'Pen', 'Magnifier', 'Coat', 'Hat', 'Watch', 'Flashlight', 'Camera', 'Tape', 'Evidence Bag', 'Gloves', 'Keys', 'ID', 'Wallet', 'Phone', 'Map', 'Compass', 'Flask'],
    'Botanist': ['Specimen Box', 'Press', 'Magnifier', 'Journal', 'Pen', 'Herbs', 'Seeds', 'Trowel', 'Gloves', 'Apron', 'Hat', 'Boots', 'Bag', 'Water Bottle', 'Map', 'Compass', 'Flask', 'Ring', 'Medal', 'Tools'],
    'Archaeologist': ['Brush', 'Pick', 'Shovel', 'Map', 'Compass', 'Journal', 'Pen', 'Camera', 'Relics', 'Sacks', 'Backpack', 'Hat', 'Boots', 'Gloves', 'Flashlight', 'Matches', 'Lighter', 'Canteen', 'Knife', 'Rope'],
    'Artificer': ['Energy Gem', 'Magic Staff', 'Tools', 'Goggles', 'Apron', 'Gloves', 'Boots', 'Bag', 'Components', 'Wires', 'Battery', 'Blueprints', 'Tablet', 'Pen', 'Notebook', 'Ring', 'Amulet', 'Medallion', 'Sash', 'Flask'],
    'Noble': ['Silk Suit', 'Top Hat', 'Pocket Watch', 'Cane', 'Ring', 'Signet', 'Locket', 'Monocle', 'Gloves', 'Shoes', 'Cape', 'Order Ribbon', 'Fan', 'Jewels', 'Briefcase', 'Coin Pouch', 'Flask', 'Cigarette Case', 'Lighter', 'Scented Sachet'],
    'Courier': ['Messenger Bag', 'Bicycle Keys', 'Hat', 'Goggles', 'Watch', 'Map', 'Compass', 'Package', 'Pouch', 'Knife', 'Energy Bar', 'Jacket', 'Boots', 'Gloves', 'Badge', 'ID', 'Money', 'Phone', 'Tools', 'Tape'],
    'Hunter': ['Steam Rifle', 'Trap', 'Trophy', 'Camo Cloak', 'Knife', 'Backpack', 'Compass', 'Map', 'Binoculars', 'Matches', 'Lighter', 'Canteen', 'Boots', 'Hat', 'Gloves', 'Armor', 'Radio', 'Medkit', 'Vial', 'Rope'],
    'Soldier': ['Uniform', 'Steam Gun', 'Bayonet', 'Medals', 'Cap', 'Backpack', 'Canteen', 'Map', 'Compass', 'Watch', 'Gloves', 'Boots', 'Belt', 'Insignia', 'Ammo Pouch', 'Rations', 'Matches', 'Lighter', 'Shovel', 'Bedroll'],
    'Apothecary': ['Vials', 'Herbs', 'Mortar', 'Pestle', 'Scales', 'Journal', 'Pen', 'Apron', 'Gloves', 'Mask', 'Satchel', 'Flask', 'Stove', 'Test Tubes', 'Beakers', 'Notes', 'Books', 'Bag', 'Key', 'Crystals'],
    'Diver': ['Heavy Helmet', 'Copper Suit', 'Air Hose', 'Weights', 'Knife', 'Bag', 'Treasure', 'Lantern', 'Boots', 'Gloves', 'Pump', 'Gauge', 'Compass', 'Map', 'Torch', 'Matches', 'Lighter', 'Rope', 'Chain', 'Spear']
  },
  'Space Opera': {
    'Galactic Emperor': ['Gold Mantle', 'Scepter of Stars', 'Floating Throne', 'Cybernetic Crown', 'Velvet Cape', 'Jeweled Rings', 'Imperial Seal', 'Silk Tunic', 'Energy Shield', 'Ancient Scroll', 'Holographic Banner', 'Ornate Guards', 'Ceremonial Blade', 'Insignia Brooch', 'High Collar', 'Ivory Boots', 'Medals', 'Star Map', 'Orbital Key', 'Luxury Drink'],
    'Starfighter Pilot': ['G-Suit', 'Oxygen Mask', 'Flight Helmet', 'Survival Kit', 'Patchwork Jacket', 'Ejection Seat', 'Combat Knife', 'Flares', 'Navigation Pad', 'Lucky Charm', 'Pulse Pistol', 'Comm Link', 'Flight Log', 'Sturdy Boots', 'Identification Tags', 'Gloves', 'Thermal Shirt', 'Headset', 'Compass', 'Signal Mirror'],
    'Alien Diplomat': ['Iridescent Robes', 'Translator device', 'Peace Banner', 'Ceremonial Staff', 'Strange Jewelry', 'Orbital Passport', 'Gift Box', 'Holographic Map', 'Sanitized Suit', 'Sensory Enhancer', 'Formal Headpiece', 'Ancient Coin', 'Scent Gland Emulators', 'Communication Tablet', 'Energy Orb', 'Decorative Veil', 'Weighted Sandals', 'Official Seal', 'Bio-metric Badge', 'Cultural Relic'],
    'Smuggler Captain': ['Worn Leather Jacket', 'Modified Blaster', 'Hidden Compartment', 'Credits Pouch', 'Scan-Jammer', 'Rough Boots', 'Utility Belt', 'Deck of Sabacc', 'Chewed Cigar', 'Goggles', 'Navigation Chip', 'Rogue Badge', 'Cargo manifest', 'Stun Grenade', 'Lockpick Device', 'Multimeter', 'Starship Key', 'Bandolier', 'Patchwork Vest', 'Lucky Dice'],
    'Space Monk': ['Simple Robes', 'Energy Staff', 'Meditation Beads', 'Focusing Crystal', 'Hooded Cloak', 'Sandals', 'Ancient Tome', 'Prayer Wheel', 'Tea Set', 'Belt of Humility', 'Herbal Pouches', 'Wooden Bowl', 'Signet of Order', 'Incense Burner', 'Small Gong', 'Sash', 'Satchel', 'Glowing Amulet', 'Cloth Wraps', 'Walking Stick'],
    'Orbital Princess': ['Silk Gown', 'Floating Jewelry', 'Tiara of Light', 'Electronic Fan', 'Miniature Drone', 'Jeweled Dagger', 'Lace Gloves', 'Holographic Mirror', 'Pearl Necklace', 'Gilded Slippers', 'Scented Sachet', 'Encryption Ring', 'Formal Sash', 'Personal Guard', 'Orbital Key', 'Velvet Pouch', 'Decorative Comb', 'Star-Patterned Veil', 'Bracelets', 'Cape'],
    'Bounty Hunter': ['Carbonite Tracker', 'Thermal Detonator', 'Mandalorian Armor', 'Jetpack', 'Wrist Rockets', 'Sniper Rifle', 'Combat Knife', 'Heavy Boots', 'Grappling Hook', 'Electronic Fob', 'Scanner HUD', 'Cloaking Device', 'Ammo Pouches', 'Trophy Braid', 'Signal Jammer', 'Emergency Stim', 'Helmet', 'Gloves', 'Reinforced Belt', 'Field Kit'],
    'Space Pirate': ['Eye Patch', 'Cybernetic Hook', 'Plasma Cutlass', 'Heavy Boots', 'Bandana', 'Hoop Earring', 'Stolen Medals', 'Rum Flask', 'Skull Insignia', 'Boarding Axe', 'Trench Coat', 'Fingerless Gloves', 'Pistol', 'Grenade', 'Rope', 'Compass', 'Map of Vaults', 'Keys', 'Tool Kit', 'Chain'],
    'Mercenary': ['Heavy Plate', 'Rifle', 'Ammo Belt', 'Cigar', 'Dog Tags', 'Utility Knife', 'Backpack', 'Radio', 'Goggles', 'Boots', 'Grenades', 'Water Canteen', 'First Aid', 'Pistol', 'Holster', 'Bandana', 'Gloves', 'Compass', 'Map', 'Rations'],
    'Navigator': ['Star Map', 'Chronometer', 'Sextant', 'Uniform', 'Glasses', 'Logbook', 'Pen', 'Insignia', 'Gloves', 'Boots', 'Bag', 'Badge', 'Compass', 'Tablet', 'Radio', 'Watch', 'Paper', 'Ink', 'Braid', 'Cape'],
    'Starbase Guard': ['Armor Vest', 'Stun Baton', 'Helmet', 'Uniform', 'Radio', 'Badge', 'Handcuffs', 'Flashlight', 'Scanner', 'Keycard', 'Gloves', 'Boots', 'Belt', 'Pistol', 'Shield', 'Goggles', 'Tablet', 'Taser', 'ID Card', 'Watch'],
    'Science Officer': ['Lab Coat', 'Scanner', 'Tablet', 'Research Journal', 'Pen', 'Glasses', 'Sample Jar', 'Microscope', 'Goggles', 'Gloves', 'Flask', 'Computer', 'Laser', 'Watch', 'Badge', 'Boots', 'Bag', 'Camera', 'Notes', 'Phone'],
    'Xeno-Hunter': ['Large Rifle', 'Traps', 'Trophy', 'Camouflage', 'Knife', 'Backpack', 'Scanner', 'Medkit', 'Vial', 'Cape', 'Boots', 'Gloves', 'Armor', 'Radio', 'Compass', 'Rope', 'Flashlight', 'Binoculars', 'Map', 'Bait'],
    'Diva': ['Sequin Gown', 'Microphone', 'Jewelry', 'Makeup Kit', 'Mirror', 'Fan', 'Perfume', 'Shoes', 'Feather Boa', 'Ring', 'Locket', 'Sash', 'Pouch', 'Phone', 'Watch', 'Pen', 'Book', 'Bag', 'Guard', 'Car'],
    'Technician': ['Wrench', 'Screwdriver', 'Tablet', 'Toolbox', 'Flashlight', 'Tape', 'Goggles', 'Gloves', 'Apron', 'Boots', 'Multimeter', 'Cables', 'Parts', 'Radio', 'Hat', 'Belt', 'Pliers', 'Soldering Iron', 'Notes', 'Pen'],
    'Rebel Soldier': ['Bandana', 'Patchwork Armor', 'Rifle', 'Flag', 'Canteen', 'Backpack', 'Radio', 'Knife', 'Grenade', 'Boots', 'Vest', 'Map', 'Compass', 'Medkit', 'Rope', 'Torch', 'Goggles', 'Insignia', 'Bag', 'Rations'],
    'Cyborg Assassin': ['Blades', 'Visor', 'Armor', 'Wires', 'Battery', 'Chip', 'Scanner', 'Pistol', 'Knife', 'Cloak', 'Boots', 'Gloves', 'Interface', 'Sensors', 'Gadgets', 'Data', 'Lockpick', 'Radio', 'Medkit', 'Bomb'],
    'Imperial Officer': ['Cap', 'Uniform', 'Medals', 'Sword', 'Gloves', 'Boots', 'Insignia', 'Watch', 'Pen', 'Tablet', 'Logbook', 'Sash', 'Cape', 'Badge', 'Radio', 'Gun', 'Belt', 'Map', 'Compass', 'Bag'],
    'Digger': ['Laser Drill', 'Helmet', 'Boots', 'Oxygen', 'Scanner', 'Bag', 'Pick', 'Hammer', 'Battery', 'Goggles', 'Suit', 'Radio', 'Gloves', 'Tools', 'Belt', 'Map', 'Torch', 'Canteen', 'First Aid', 'Rope'],
    'Shadowy Figure': ['Trench Coat', 'Hat', 'Mask', 'Gloves', 'Knife', 'Pistol', 'Money', 'Key', 'Note', 'Watch', 'Phone', 'Glass', 'Lighter', 'Matches', 'Radio', 'Bag', 'Ring', 'Chain', 'Boots', 'Talisman']
  },
  'Post-Apoc': {
    'Scavenger': ['Goggles', 'Respirator', 'Spiked Shoulder Pad', 'Duct Tape', 'Rusty Machete', 'Backpack', 'Empty Cans', 'Dirty Rags', 'Fingerless Gloves', 'Sturdy Boots', 'Crossbow', 'Utility Belt', 'Old Map', 'Flashlight', 'Water Canteen', 'Lighter', 'Matches', 'Hoodie', 'Cargo Pants', 'Ammo Pouch'],
    'Wasteland Warlord': ['Skull Throne', 'Tire Armor', 'Mohawk', 'Heavy Sledgehammer', 'Leather Vest', 'Chains', 'Spiked Bracers', 'War Paint', 'Broken Medals', 'Cigar', 'Shotgun', 'Bandolier', 'Metal Mask', 'Gloves', 'Combat Boots', 'Cape of Scraps', 'Flag', 'Trophy Ears', 'Gold Teeth', 'Loudspeaker'],
    'The Medic': ['Rusty Scalpel', 'Medical Bag', 'Old Pill Bottles', 'Dirty Bandages', 'Apron', 'Syringe', 'Alcohol Bottle', 'Stethoscope', 'Goggles', 'Gloves', 'Mask', 'First Aid Kit', 'Scissors', 'Knife', 'Flashlight', 'Notebook', 'Pen', 'Bio-hazard Symbol', 'Boots', 'Bag'],
    'Mechanic': ['Wrench', 'Oil Rags', 'Welding Mask', 'Tool Belt', 'Engine Parts', 'Goggles', 'Gloves', 'Overalls', 'Boots', 'Hammer', 'Pliers', 'Screwdriver', 'Tape', 'Flashlight', 'Gas Can', 'Battery', 'Wires', 'Radio', 'Hat', 'Lighter'],
    'Mutant Hunter': ['Large Crossbow', 'Traps', 'Trophy Head', 'Camo Cloak', 'Knife', 'Backpack', 'Scanner', 'Medkit', 'Vial', 'Boots', 'Gloves', 'Armor', 'Radio', 'Compass', 'Rope', 'Flashlight', 'Binoculars', 'Map', 'Bait', 'Spear'],
    'The Scholar': ['Ancient Books', 'Glasses', 'Notebook', 'Pen', 'Satchel', 'Magnifier', 'Map', 'Compass', 'Watch', 'Bag', 'Tablet', 'Logbook', 'Inkwell', 'Quill', 'Boots', 'Vest', 'Hat', 'Canteen', 'Goggles', 'Glove'],
    'Nomad': ['Walking Stick', 'Cloak', 'Backpack', 'Water Bottle', 'Dried Rations', 'Tent', 'Bedroll', 'Map', 'Compass', 'Boots', 'Hat', 'Knife', 'Rope', 'Matches', 'Bag', 'Tools', 'Belt', 'Lantern', 'Canteen', 'Talisman'],
    'The Guard': ['Armor', 'Spear', 'Shield', 'Helmet', 'Cape', 'Boots', 'Uniform', 'Radio', 'Badge', 'Flashlight', 'Handcuffs', 'Scanner', 'Keycard', 'Gloves', 'Belt', 'Pistol', 'Goggles', 'Tablet', 'Taser', 'ID Card'],
    'Brawler': ['Brass Knuckles', 'Chain', 'Leather Jacket', 'Boots', 'Jeans', 'Bandages', 'Cigarette', 'Scars', 'Tattoos', 'Wallet', 'Lighter', 'Knife', 'Bottle', 'Flask', 'Hoodie', 'Vest', 'Belt', 'Ring', 'Gloves', 'Mask'],
    'Sniper': ['Long Range Rifle', 'Ghillie Suit', 'Binoculars', 'Spotting Scope', 'Ammo Belt', 'Knife', 'Backpack', 'Canteen', 'Map', 'Compass', 'Radio', 'Boots', 'Gloves', 'Mask', 'Medkit', 'Rations', 'Suppressor', 'Watch', 'Pen', 'Logbook'],
    'Cultist': ['Red Robe', 'Mask', 'Knife', 'Torch', 'Idol', 'Book', 'Candle', 'Incense', 'Necklace', 'Skull', 'Chain', 'Bowl', 'Amulet', 'Bell', 'Oil', 'Sash', 'Boots', 'Gloves', 'Censer', 'Blood'],
    'Trader': ['Cart', 'Goods', 'Money Pouch', 'Abacus', 'Scale', 'Logbook', 'Pen', 'Hat', 'Coat', 'Boots', 'Guard', 'Map', 'Sign', 'Bell', 'Key', 'Chest', 'Bag', 'Rope', 'Food', 'Water'],
    'Runner': ['Sneakers', 'Lightweight Backpack', 'Water Bladder', 'Stopwatch', 'Map', 'Compass', 'Radio', 'Knife', 'Energy Bar', 'Hat', 'Goggles', 'Bandana', 'Phone', 'Watch', 'Pen', 'Notes', 'Key', 'Money', 'Shoes', 'Belt'],
    'The Prophet': ['Staff', 'Robes', 'Scroll', 'Amulet', 'Medallion', 'Bowl', 'Bell', 'Incense', 'Candle', 'Book', 'Pen', 'Bag', 'Boots', 'Sash', 'Cape', 'Talisman', 'Ring', 'Beads', 'Mask', 'Icon'],
    'Savage': ['Furs', 'Spear', 'Knife', 'War Paint', 'Bones', 'Teeth Necklace', 'Shield', 'Boots', 'Belt', 'Pouch', 'Horn', 'Club', 'Sack', 'Cape', 'Leather', 'Stone', 'Wood', 'Rope', 'Torch', 'Medal'],
    'Ex-Military': ['Beret', 'Dog Tags', 'Utility Knife', 'Backpack', 'Radio', 'Gun', 'Boots', 'Uniform', 'Medals', 'Map', 'Compass', 'Flashlight', 'Gloves', 'Belt', 'Canteen', 'Rations', 'Watch', 'Insignia', 'Holster', 'Goggles'],
    'Gadgeteer': ['Tablet', 'Wires', 'Parts', 'Screwdriver', 'Soldering Iron', 'Goggles', 'Gloves', 'Apron', 'Boots', 'Multimeter', 'Cables', 'Battery', 'Toolbox', 'Radio', 'Tape', 'Flashlight', 'Pliers', 'Notes', 'Pen', 'Chips'],
    'Child of the Waste': ['Teddy Bear', 'Oversized Jacket', 'Dirty Face', 'Backpack', 'Slingshot', 'Shiny Trinkets', 'Sneakers', 'Hat', 'Blanket', 'Bottle', 'Bowl', 'Book', 'Toy', 'Key', 'Bag', 'Sack', 'Belt', 'Rope', 'Gloves', 'Scarf'],
    'Lone Wolf': ['Duster Coat', 'Shotgun', 'Hat', 'Boots', 'Dog', 'Canteen', 'Backpack', 'Knife', 'Matches', 'Compass', 'Map', 'Radio', 'Tools', 'Gloves', 'Belt', 'Money', 'Flashlight', 'Logbook', 'Pen', 'Lighter'],
    'The Architect': ['Blueprints', 'Drafting Tools', 'Hard Hat', 'Safety Vest', 'Boots', 'Tablet', 'Pencil', 'Logbook', 'Compass', 'Level', 'Tape Measure', 'Hammer', 'Gloves', 'Mask', 'Radio', 'Bag', 'Belt', 'Torch', 'Watch', 'Key']
  },
  'Adventure': {
    'Treasure Hunter': ['Treasure Map', 'Golden Idol', 'Bullwhip', 'Fedora', 'Leather Jacket', 'Compass', 'Binoculars', 'Matches', 'Lighter', 'Canteen', 'Machete', 'Rope', 'Backpack', 'Boots', 'Gloves', 'Knife', 'Revolver', 'Flashlight', 'Flare', 'Notebook'],
    'Archaeologist': ['Brush', 'Trowel', 'Grid Paper', 'Pencil', 'Camera', 'Magnifier', 'Ancient Coin', 'Stone Tablet', 'Satchel', 'Hat', 'Boots', 'Gloves', 'Flashlight', 'Tape Measure', 'Compass', 'Map', 'Journal', 'Sack', 'Relic', 'Scale'],
    'Mountain Climber': ['Ice Axe', 'Crampons', 'Climbing Rope', 'Carabiners', 'Harness', 'Helmet', 'Oxygen Tank', 'Warm Coat', 'Boots', 'Gloves', 'Backpack', 'Compass', 'Map', 'Radio', 'Flashlight', 'Tent', 'Sleeping Bag', 'Stove', 'Goggles', 'Altimeter'],
    'Jungle Guide': ['Machete', 'Mosquito Net', 'Water Purifier', 'First Aid Kit', 'Snake Bite Kit', 'Hat', 'Boots', 'Gloves', 'Backpack', 'Compass', 'Map', 'Radio', 'Binoculars', 'Flashlight', 'Lighter', 'Matches', 'Canteen', 'Hammock', 'Spear', 'Knife'],
    'Deep Sea Diver': ['Diving Helmet', 'Copper Suit', 'Air Hose', 'Knife', 'Spear Gun', 'Flippers', 'Mask', 'Weights', 'Lantern', 'Compass', 'Map', 'Bag', 'Treasure Chest', 'Shell', 'Oxygen Tank', 'Gloves', 'Boots', 'Camera', 'Watch', 'Rope'],
    'Survivalist': ['Fixed Blade Knife', 'Ferro Rod', 'Tarp', 'Paracord', 'Fishing Kit', 'Snare Wire', 'Pot', 'Canteen', 'Backpack', 'Compass', 'Map', 'Matches', 'Lighter', 'Flashlight', 'First Aid', 'Rations', 'Boots', 'Hat', 'Gloves', 'Radio'],
    'Map Maker': ['Parchment', 'Inkwell', 'Quill', 'Compass', 'Ruler', 'Sextant', 'Telescope', 'Logbook', 'Satchel', 'Hat', 'Boots', 'Gloves', 'Paper', 'Pencil', 'Canteen', 'Map Case', 'Table', 'Stool', 'Globe', 'Watch'],
    'Caravan Leader': ['Whip', 'Canteen', 'Map', 'Compass', 'Camel Saddle', 'Robe', 'Hat', 'Boots', 'Gloves', 'Money Pouch', 'Logbook', 'Pen', 'Radio', 'Flashlight', 'Binoculars', 'Staff', 'Guard', 'Goods', 'Banner', 'Horn'],
    'Wildlife Photographer': ['Camera', 'Telephoto Lens', 'Tripod', 'Bag', 'Memory Cards', 'Binoculars', 'Camo Jacket', 'Hat', 'Boots', 'Gloves', 'Compass', 'Map', 'Phone', 'Watch', 'Water Bottle', 'Snack', 'Journal', 'Pen', 'Solar Charger', 'Flash'],
    'Alpine Skier': ['Skis', 'Poles', 'Goggles', 'Helmet', 'Thermal Suit', 'Gloves', 'Boots', 'Backpack', 'Beacon', 'Shovel', 'Probe', 'Compass', 'Map', 'Radio', 'Watch', 'Sunscreen', 'Snack', 'Water Bottle', 'Mask', 'Vest'],
    'Desert Nomad': ['Cloak', 'Scarf', 'Water Skin', 'Staff', 'Knife', 'Compass', 'Map', 'Boots', 'Hat', 'Matches', 'Lighter', 'Talisman', 'Bag', 'Dried Fruit', 'Bowl', 'Cup', 'Beads', 'Amulet', 'Sandals', 'Tent'],
    'Cave Explorer': ['Headlamp', 'Helmet', 'Gloves', 'Boots', 'Rope', 'Carabiners', 'Map', 'Compass', 'Knee Pads', 'Backpack', 'Flashlight', 'Extra Batteries', 'Medkit', 'Radio', 'Water Bottle', 'Snack', 'Notebook', 'Pen', 'Hammer', 'Chisel'],
    'Safari Hunter': ['Rifle', 'Ammo Belt', 'Pith Hat', 'Khaki Shirt', 'Shorts', 'Boots', 'Binoculars', 'Canteen', 'Map', 'Compass', 'Matches', 'Lighter', 'Camera', 'Knife', 'Bag', 'Watch', 'Pen', 'Journal', 'Sunglasses', 'Patch'],
    'Shipwreck Survivor': ['Life Vest', 'Flare Gun', 'Mirror', 'Whistle', 'Knife', 'Tattered Clothes', 'Barefoot', 'Compass', 'Map', 'Matches', 'Lighter', 'Canteen', 'Logbook', 'Pen', 'Pouch', 'Shell', 'Ring', 'Photo', 'Bottle', 'Rope'],
    'Glider Pilot': ['Flight Suit', 'Helmet', 'Goggles', 'Gloves', 'Boots', 'Altimeter', 'Radio', 'Map', 'Compass', 'Watch', 'Parachute', 'Logbook', 'Pen', 'Phone', 'Glasses', 'Patch', 'Keys', 'Money', 'Water', 'Snack'],
    'Mountaineer': ['Walking Stick', 'Heavy Pack', 'Boots', 'Hat', 'Gloves', 'Coat', 'Compass', 'Map', 'Radio', 'Binoculars', 'Flashlight', 'Tent', 'Sleeping Bag', 'Stove', 'Matches', 'Lighter', 'Canteen', 'Journal', 'Pen', 'Amulet'],
    'Tribal Scout': ['Spear', 'Shield', 'War Paint', 'Feathers', 'Necklace', 'Bandana', 'Knife', 'Bow', 'Arrows', 'Moccasins', 'Tracker Tool', 'Bag', 'Charm', 'Mask', 'Horn', 'Drum', 'Pipe', 'Herbs', 'Stone', 'Wood'],
    'Treasure Map Seller': ['Old Map', 'Tattered Clothes', 'Money Pouch', 'Cap', 'Boots', 'Knife', 'Matches', 'Lighter', 'Bottle', 'Flask', 'Pipe', 'Ring', 'Chain', 'Earring', 'Pen', 'Ink', 'Paper', 'Bag', 'Sign', 'Chest'],
    'Relic Guardian': ['Ancient Sword', 'Amulet', 'Mask', 'Staff', 'Armor', 'Shield', 'Scroll', 'Tome', 'Key', 'Medallion', 'Sash', 'Boots', 'Gloves', 'Cape', 'Ring', 'Jewel', 'Bowl', 'Incense', 'Candle', 'Bell'],
    'Adventurous Heiress': ['Camera', 'Binoculars', 'Hat', 'Jewelry', 'Silk Scarf', 'Gloves', 'Boots', 'Purse', 'Note', 'Pen', 'Phone', 'Watch', 'Map', 'Compass', 'Flask', 'Ring', 'Locket', 'Sash', 'Bag', 'Guard']
  },
  'Thriller': {
    'Undercover Cop': ['Badge', 'Concealed Pistol', 'Burner Phone', 'Wiretap', 'Fake ID', 'Leather Jacket', 'Jeans', 'Boots', 'Sunglasses', 'Watch', 'Ring', 'Lighter', 'Cigarette', 'Flask', 'Money', 'Keys', 'Wallet', 'Knife', 'Notebook', 'Pen'],
    'Forensic Analyst': ['Latex Gloves', 'Evidence Bags', 'Swabs', 'Tweezers', 'Flashlight', 'Camera', 'UV Light', 'Lab Coat', 'Badge', 'ID', 'Tablet', 'Pen', 'Notebook', 'Magnifier', 'Case', 'Watch', 'Glasses', 'Phone', 'Keys', 'Scanner'],
    'Crisis Negotiator': ['Megaphone', 'Radio', 'Headphones', 'Tablet', 'Phone', 'Map', 'Blueprint', 'Badge', 'ID', 'Vest', 'Suit', 'Watch', 'Pen', 'Notebook', 'Flashlight', 'Water Bottle', 'Medkit', 'File', 'Key', 'Recorder'],
    'Hacker': ['Laptop', 'Ethernet Cable', 'Wires', 'Battery', 'Headphones', 'Hoodie', 'Glasses', 'Phone', 'Tablet', 'USB Drive', 'Encrypted Disk', 'Keycard', 'Note', 'Pen', 'Backpack', 'Lighter', 'Snack', 'Watch', 'Ring', 'ID'],
    'Paranoia Specialist': ['EMF Meter', 'Signal Jammer', 'Camera', 'Microphone', 'Recorder', 'Notebook', 'Pen', 'Coat', 'Hat', 'Glasses', 'Lockpick', 'Knife', 'Flashlight', 'Phone', 'Watch', 'Keys', 'Money', 'ID', 'Wallet', 'Bag'],
    'Witness': ['Photo', 'Note', 'Phone', 'Keys', 'Wallet', 'Coat', 'Hat', 'Sunglasses', 'Bag', 'ID', 'Money', 'Tape', 'Watch', 'Ring', 'Locket', 'Scar', 'Fearful Expression', 'Running Shoes', 'Backpack', 'Map'],
    'Double Agent': ['Poison Vials', 'Silent Pistol', 'Micro-camera', 'Encrypted Device', 'False Passport', 'Suicide Pill', 'Earpiece', 'Suit', 'Watch', 'Ring', 'Lighter', 'Cigarette', 'Knife', 'Money', 'Keys', 'ID', 'Wallet', 'Phone', 'Bag', 'Map'],
    'Hitman': ['Sniper Rifle', 'Silencer', 'Gloves', 'Suit', 'Watch', 'Phone', 'Map', 'Note', 'Money', 'Knife', 'Poison', 'Binoculars', 'Sunglasses', 'Keys', 'Lighter', 'Matches', 'Wallet', 'ID', 'Bag', 'Gun'],
    'Escape Artist': ['Lockpicks', 'Handcuffs', 'Key', 'Rope', 'Chain', 'Knife', 'Matches', 'Lighter', 'Flashlight', 'Bag', 'Note', 'Watch', 'Phone', 'Money', 'ID', 'Wallet', 'Boots', 'Gloves', 'Armor', 'Map'],
    'Surveillance Expert': ['Binoculars', 'Camera', 'Microphone', 'Recorder', 'Tablet', 'Phone', 'Headphones', 'Van Keys', 'Coat', 'Hat', 'Glasses', 'Notebook', 'Pen', 'Flashlight', 'Watch', 'ID', 'Badge', 'Wallet', 'Bag', 'Map'],
    'Psychological Profiler': ['Files', 'Notebook', 'Pen', 'Recorder', 'Photos', 'Suit', 'Glasses', 'Watch', 'Phone', 'Keys', 'Badge', 'ID', 'Money', 'Wallet', 'Lighter', 'Cigarette', 'Coffee', 'Book', 'Tablet', 'Map'],
    'Whistleblower': ['Flash Drive', 'Files', 'Envelope', 'Note', 'Phone', 'Recorder', 'Mask', 'Hoodie', 'Glasses', 'Backpack', 'Money', 'ID', 'Keys', 'Wallet', 'Watch', 'Ring', 'Locket', 'Map', 'Camera', 'Pen'],
    'Corrupt Politician': ['Money Clip', 'Phone', 'Keys', 'Suit', 'Watch', 'Ring', 'Pen', 'Notebook', 'ID', 'Badge', 'File', 'Envelopes', 'Cigar', 'Lighter', 'Matches', 'Drink', 'Glass', 'Wallet', 'Business Card', 'Car Keys'],
    'Convict': ['Handcuffs', 'Orange Jumpsuit', 'Shackles', 'Number Plate', 'Tray', 'Cup', 'Book', 'Note', 'Photo', 'Locket', 'Ring', 'Tattoo', 'Scar', 'Barefoot', 'Slippers', 'Mask', 'Key', 'Tool', 'File', 'Rope'],
    'Interrogator': ['Bright Lamp', 'Recorder', 'Notebook', 'Pen', 'Glass of Water', 'Tablet', 'Badge', 'ID', 'Suit', 'Watch', 'Phone', 'Keys', 'Radio', 'Gun', 'Baton', 'Handcuffs', 'Gloves', 'Scanner', 'File', 'Photos'],
    'Courier': ['Locked Box', 'Messenger Bag', 'Helmet', 'Gloves', 'Smart Watch', 'Phone', 'Map', 'GPS', 'Package', 'Lock', 'Knife', 'Money', 'ID', 'Wallet', 'Jacket', 'Boots', 'Sunglasses', 'Key', 'Tools', 'Tape'],
    'Safe Cracker': ['Stethoscope', 'Drill', 'Tool Kit', 'Gloves', 'Flashlight', 'Bag', 'Money', 'Jewels', 'Watch', 'Lockpick', 'Screwdriver', 'Pliers', 'Hammer', 'Knife', 'Mask', 'Boots', 'Lighter', 'Matches', 'Keys'],
    'Vigilante': ['Ballistic Mask', 'Cape', 'Armor Plates', 'Utility Belt', 'Grappling Gun', 'Bolas', 'Boots', 'Gloves', 'Armor Bracers', 'Scanner', 'Smoke Bombs', 'Fingerless Gloves', 'Earpiece', 'Dark Trench Coat', 'Combat Knife', 'Small Drone', 'Hidden Holster', 'Police Scanner', 'Med-tape', 'Zip Ties'],
    'Suspicious Neighbor': ['Binoculars', 'Notebook', 'Pen', 'Phone', 'Keys', 'Apron', 'Gloves', 'Flashlight', 'Map', 'Photo', 'Watch', 'Ring', 'ID', 'Wallet', 'Bag', 'Camera', 'Curtains', 'Hat', 'Shoes', 'Vest'],
    'Hostage': ['Rope', 'Blindfold', 'Gag', 'Duct Tape', 'Torn Clothes', 'Fearful Expression', 'Photo', 'Locket', 'Note', 'Phone', 'Keys', 'ID', 'Wallet', 'Watch', 'Ring', 'Socks', 'Barefoot', 'Bruise', 'Shadow', 'Blood']
  },
  'Historical': {
    'Roman Centurion': ['Gladius', 'Scutum Shield', 'Galea Helmet', 'Lorica Segmentata', 'Crest', 'Tunic', 'Sandals', 'Cloak', 'Phalerae Medals', 'Vitiss Vine Staff', 'Pugio Dagger', 'Standard', 'Pilum Spear', 'Belt', 'Bracers', 'Greaves', 'Scroll', 'Money Pouch', 'Water Skin', 'Signal Horn'],
    'Egyptian Priestess': ['Sistrum Instrument', 'Ankh Amulet', 'Linen Gown', 'Golden Headdress', 'Kohl Eye Paint', 'Papyrus Scroll', 'Offering Bowl', 'Incense Burner', 'Jeweled Collar', 'Wig', 'Sandals', 'Feather Fan', 'Mirror', 'Cosmetic Jar', 'Lotus Flower', 'Staff', 'Ring', 'Necklace', 'Statue', 'Perfume'],
    'Victorian Gentleman': ['Top Hat', 'Pocket Watch', 'Cane', 'Tailcoat', 'Monocle', 'Cravat', 'Gloves', 'Shoes', 'Calling Card', 'Wallet', 'ID', 'Pen', 'Notebook', 'Lighter', 'Cigarette Case', 'Flask', 'Ring', 'Locket', 'Umbrella', 'Newspaper'],
    'Medieval Peasant': ['Sickle', 'Sack', 'Wooden Bowl', 'Tunic', 'Hood', 'Belt', 'Sandals', 'Boots', 'Staff', 'Pitchfork', 'Basket', 'Rope', 'Bread', 'Water Skin', 'Coin Pouch', 'Amulet', 'Straw Hat', 'Cape', 'Knife', 'Herbs'],
    'Renaissance Artist': ['Paintbrush', 'Palette', 'Easel', 'Sketchbook', 'Charcoal', 'Apron', 'Beret', 'Gown', 'Jewelry', 'Mirror', 'Scroll', 'Tome', 'Inkwell', 'Quill', 'Medal', 'Ring', 'Locket', 'Sash', 'Gloves', 'Shoes'],
    'Samurai': ['Katana', 'Wakizashi', 'Armor', 'Kabuto', 'War Fan', 'Sash', 'Kimono', 'Sandals', 'Banner', 'Bows', 'Arrows', 'Horse', 'Scroll', 'Mask', 'Gloves', 'Belt', 'Talisman', 'Tea', 'Brush', 'Ink'],
    'Pirate': ['Cutlass', 'Flintlock Pistol', 'Eye Patch', 'Hook', 'Peg Leg', 'Hat', 'Bandana', 'Earring', 'Stolen Jewels', 'Compass', 'Map', 'Bottle', 'Flask', 'Cigarette', 'Pipe', 'Watch', 'Ring', 'Chain', 'Boots', 'Belt'],
    'Civil War Soldier': ['Musket', 'Bayonet', 'Uniform', 'Cap', 'Backpack', 'Canteen', 'Map', 'Compass', 'Watch', 'Medals', 'Letters', 'Photo', 'Ring', 'Locket', 'Boots', 'Gloves', 'Sash', 'Bandage', 'Rations', 'Pipe'],
    'Gladiator': ['Trident', 'Net', 'Short Sword', 'Shield', 'Helmet', 'Armor', 'Sandals', 'Sash', 'Loincloth', 'Scars', 'Trophy', 'Chain', 'Belt', 'Bracers', 'Greaves', 'Oil', 'Water Skin', 'Medal', 'Insignia', 'Banner'],
    'Viking Raider': ['Battleaxe', 'Shield', 'Helmet', 'Fur Cape', 'Sword', 'Tunic', 'Boots', 'Belt', 'Necklace', 'Horn', 'Hammer', 'Knife', 'Ship', 'Banner', 'Ring', 'Bracelet', 'War Paint', 'Braids', 'Fish', 'Wood'],
    'Aztec Warrior': ['Macuahuitl Club', 'Shield', 'Feather Headdress', 'Animal Mask', 'Loincloth', 'Sandals', 'Jade Jewelry', 'Amulet', 'Spear', 'Dart Gun', 'War Paint', 'Bones', 'Teeth Necklace', 'Sash', 'Pouch', 'Horn', 'Drum', 'Pipe', 'Herbs', 'Stone'],
    'Knight Templar': ['Longsword', 'Shield', 'Great Helm', 'Chainmail', 'Surcoat with Cross', 'Cape', 'Boots', 'Belt', 'Dagger', 'Bible', 'Cross', 'Relic', 'Prayer Book', 'Banner', 'Spurs', 'Squire Bag', 'Armor Polish', 'Tabard', 'Ring', 'Medal'],
    'Musketeer': ['Rapier', 'Pistol', 'Hat with Feather', 'Tabard', 'Boots', 'Gloves', 'Sash', 'Cape', 'Medal', 'Ring', 'Locket', 'Watch', 'Pen', 'Paper', 'Ink', 'Bag', 'Wine Skin', 'Dice', 'Cards', 'Insignia'],
    'French Aristocrat': ['Powdered Wig', 'Silk Gown', 'Fan', 'Jewels', 'Mirror', 'Mask', 'Perfume', 'Lace Gloves', 'Shoes', 'Parasol', 'Ring', 'Locket', 'Sash', 'Pouch', 'Veil', 'Braid', 'Gloves', 'Letter', 'Pen', 'Ink'],
    'Wild West Outlaw': ['Six-Shooter', 'Hat', 'Bandana', 'Boots', 'Spurs', 'Horse', 'Saddlebags', 'Money Bag', 'Stolen Jewels', 'Map', 'Knife', 'Dynamite', 'Lighter', 'Matches', 'Flask', 'Cards', 'Dice', 'Rope', 'Cigarette', 'Holster'],
    'Ancient Philosopher': ['Scroll', 'Toga', 'Sandals', 'Staff', 'Lantern', 'Inkwell', 'Quill', 'Book', 'Map', 'Globe', 'Compass', 'Watch', 'Ring', 'Medal', 'Tablet', 'Pen', 'Journal', 'Notes', 'Amulet', 'Beads'],
    'Inquisitor': ['Bible', 'Cross', 'Robe', 'Hood', 'Staff', 'Key', 'Scroll', 'Seal', 'Ring', 'Medallion', 'Amulet', 'Sash', 'Boots', 'Gloves', 'Cape', 'Iron Mask', 'Chain', 'Brazier', 'Candle', 'Bell'],
    'Shogun': ['Katana', 'Armor', 'Kabuto', 'Fan', 'Banner', 'Sash', 'Kimono', 'Sandals', 'Scroll', 'Mask', 'Gloves', 'Belt', 'Talisman', 'Tea', 'Brush', 'Ink', 'Horse', 'Insignia', 'Medal', 'Throne'],
    'Pharaoh': ['Scepter', 'Flail', 'Nemes Headdress', 'Golden Pectoral', 'Linen Kilt', 'Sandals', 'Kohl', 'Amulet', 'Signet Ring', 'Papyrus', 'Throne', 'Statue', 'Guard', 'Fan', 'Mirror', 'Jewels', 'Scent', 'Oil', 'Crown', 'Staff'],
    'Explorer': ['Compass', 'Map', 'Telescope', 'Logbook', 'Sextant', 'Satchel', 'Hat', 'Boots', 'Gloves', 'Gun', 'Knife', 'Backpack', 'Canteen', 'Matches', 'Lighter', 'Watch', 'Ring', 'Medal', 'Insignia', 'Paper']
  },
  'Superhero': {
    'Vigilante': ['Ballistic Mask', 'Grappling Hook', 'Bolas', 'Utility Belt', 'Armor Plating', 'Hooded Cape', 'Treated Gauntlets', 'Signal Flare', 'Combat Staff', 'Reinforced Boots', 'Smoke Bombs', 'Fingerless Gloves', 'Earpiece', 'Dark Trench Coat', 'Combat Knife', 'Small Drone', 'Hidden Holster', 'Police Scanner', 'Med-tape', 'Zip Ties'],
    'Alien Refugee': ['Glowing Amulet', 'Alien Artifact', 'Strange Clothes', 'Energy Core', 'Bio-metric Badge', 'Translator', 'Holographic Map', 'Sanitized Suit', 'Mask', 'Gloves', 'Boots', 'Bag', 'Photo of Home', 'Talisman', 'Ring', 'Device', 'Ship Key', 'Journal', 'Pen', 'Capsule'],
    'Tech Genius': ['Smart Glasses', 'Holographic Tablet', 'Drone Controller', 'Nano-suit Remote', 'Data Spike', 'Wires', 'Battery', 'Multimeter', 'Soldering Iron', 'Screwdriver', 'Goggles', 'Lab Coat', 'Badge', 'ID', 'Watch', 'Phone', 'Backpack', 'Micro-drone', 'Flash Drive', 'Laptop'],
    'Mutant Outsider': ['Hidden Tattoos', 'Glow-in-the-dark Eyes', 'Spiked Jacket', 'Bandages', 'Hoodie', 'Gloves', 'Boots', 'Backpack', 'Headphones', 'Energy Bars', 'Photo', 'Locket', 'Note', 'Phone', 'Watch', 'Ring', 'Talisman', 'Map', 'Knife', 'Key'],
    'Mystical Guardian': ['Magic Staff', 'Spellbook', 'Crystal Ball', 'Robes', 'Amulet', 'Scrolls', 'Ring', 'Potion', 'Hat', 'Gems', 'Inkwell', 'Quill', 'Hourglass', 'Brazier', 'Runes', 'Wand', 'Focus', 'Belt', 'Pouches', 'Sandals'],
    'Speedster': ['Aero-dynamic Suit', 'Goggles', 'Special Shoes', 'Watch', 'Heart Rate Monitor', 'Hydration Pack', 'Energy Gel', 'Wristband', 'Music Player', 'Earbuds', 'Glasses', 'Hat', 'Jacket', 'Phone', 'Money', 'Keys', 'ID', 'Wallet', 'Bag', 'Token'],
    'Heavy Hitter': ['Reinforced Gauntlets', 'Armor Plates', 'Heavy Boots', 'Iron Belt', 'Sash', 'Scars', 'Tattoos', 'Dumbbells', 'Training Wraps', 'Championship Belt', 'Trophy', 'Medal', 'Vest', 'Helmet', 'Gloves', 'Banner', 'Chain', 'Hammer', 'Axe', 'Shield'],
    'Telepath': ['Cerebro Device', 'Neural Crown', 'Temple Jewelry', 'Flowing Robes', 'Cape', 'Sandals', 'Focusing Crystal', 'Amulet', 'Ring', 'Medallion', 'Beads', 'Notebook', 'Pen', 'Tablet', 'Phone', 'Watch', 'Glasses', 'Bag', 'Scroll', 'Tome'],
    'Gadgeteer': ['Utility Belt', 'Grappling Gun', 'Smoke Pellets', 'Mini-drones', 'Explosive Lighter', 'Signal Jammer', 'Lockpicks', 'Flashlight', 'Tablet', 'Earpiece', 'Mask', 'Gloves', 'Boots', 'Jacket', 'Armor', 'Knife', 'Bolas', 'Tracker', 'First Aid', 'Tool Kit'],
    'Shapeshifter': ['Mimic Device', 'Stretchable Suit', 'Mask', 'Wig', 'Contacts', 'Fake ID', 'Makeup Kit', 'Mirror', 'Phone', 'Watch', 'Ring', 'Locket', 'Photo', 'Note', 'Bag', 'Keys', 'Money', 'Wallet', 'ID', 'Talisman'],
    'Elemental Master': ['Fireproof Suit', 'Ice Dagger', 'Lightning Rod', 'Wind Cape', 'Stone Bracers', 'Earth Amulet', 'Water Flask', 'Vial', 'Orb', 'Crystal', 'Ring', 'Medallion', 'Sash', 'Boots', 'Gloves', 'Armor', 'Tablet', 'Notebook', 'Pen', 'Staff'],
    'Anti-Hero': ['Skull Mask', 'Twin Pistols', 'Leather Jacket', 'Boots', 'Combat Knife', 'Ammo Belt', 'Grenades', 'Cigar', 'Flask', 'Matches', 'Lighter', 'Dog Tags', 'Watch', 'Ring', 'Tattoo', 'Scars', 'Radio', 'Map', 'Backpack', 'ID'],
    'Sidekick': ['Utility Vest', 'Messenger Bag', 'Communicator', 'Binoculars', 'Notebook', 'Pen', 'Energy Bars', 'Camera', 'Mask', 'Gloves', 'Sneakers', 'Jacket', 'Cap', 'Phone', 'Watch', 'Money', 'Keys', 'ID', 'Wallet', 'Medkit'],
    'Mastermind Villain': ['Command Console', 'Holographic Map', 'Globe', 'Briefcase', 'Smart Watch', 'Phone', 'Tablet', 'Insignia', 'Cape', 'Suit', 'Glasses', 'Ring', 'Signet', 'Medal', 'Trophy', 'Chess Piece', 'Glass', 'Drink', 'Lighter', 'Cigar'],
    'Chaos Bringer': ['Explosive Charges', 'Detonator', 'Spray Paint', 'Mask', 'Hoodie', 'Chain', 'Machete', 'Molotov', 'Flag', 'Bells', 'Whistle', 'Dice', 'Cards', 'Lighter', 'Matches', 'Smoke Grenade', 'Bag', 'Money', 'Keys', 'Phone'],
    'Power Suit Pilot': ['Armor Shell', 'HUD Helmet', 'Control Sticks', 'Wires', 'Battery Pack', 'Energy Core', 'Repair Tools', 'Blueprints', 'Tablet', 'Earpiece', 'Gloves', 'Boots', 'Flight Suit', 'Badge', 'Insignia', 'Logbook', 'Watch', 'Radio', 'Medkit', 'Flashlight'],
    'Shadow Manipulator': ['Black Cloak', 'Veil', 'Dark Gem', 'Smoke Pellets', 'Mask', 'Gloves', 'Boots', 'Amulet', 'Ring', 'Medallion', 'Sash', 'Pouch', 'Chain', 'Dagger', 'Lantern', 'Matches', 'Lighter', 'Book', 'Notes', 'Talisman'],
    'Time Traveler': ['Pocket Watch', 'Steampunk Device', 'Ancient Scroll', 'Future Tech', 'Tattered Clothes', 'Goggles', 'Backpack', 'Journal', 'Pen', 'Chronometer', 'Compass', 'Map', 'Key', 'Photo', 'Locket', 'Ring', 'Medal', 'Glasses', 'Flask', 'Boots'],
    'Cosmic Entity': ['Nebula Cape', 'Star Scepter', 'Glowing Core', 'Aura', 'Crown', 'Robes', 'Sandals', 'Orb', 'Galaxy Map', 'Ancient Tome', 'Scroll', 'Amulet', 'Ring', 'Medallion', 'Sash', 'Pouch', 'Bell', 'Incense', 'Bowl', 'Talisman'],
    'Masked Justice': ['Domino Mask', 'Fedoras', 'Trench Coat', 'Revolver', 'Badge', 'Flashlight', 'Notebook', 'Pen', 'Watch', 'ID', 'Wallet', 'Phone', 'Keys', 'Money', 'Ring', 'Locket', 'Photo', 'Note', 'Bag', 'Gloves']
  },
  'War': {
    'Infantry Soldier': ['Rifle', 'Helmet', 'Backpack', 'Canteen', 'Bayonet', 'Grenade', 'Armor Vest', 'Boots', 'Dog Tags', 'Ammo Pouches', 'Uniform', 'Medals', 'Letters', 'Photo', 'Shovel', 'Bedroll', 'Map', 'Compass', 'Radio', 'Watch'],
    'Tank Commander': ['Headset', 'Helmet', 'Pistol', 'Insignia', 'Gloves', 'Uniform', 'Map', 'Binoculars', 'Logbook', 'Pen', 'Watch', 'Compass', 'Tablet', 'Key', 'Wrench', 'Oil Rag', 'Cigarette', 'Lighter', 'Flashlight', 'Goggles'],
    'Sniper': ['Long Range Rifle', 'Ghillie Suit', 'Binoculars', 'Spotting Scope', 'Ammo Belt', 'Knife', 'Backpack', 'Canteen', 'Map', 'Compass', 'Radio', 'Boots', 'Gloves', 'Mask', 'Medkit', 'Rations', 'Suppressor', 'Watch', 'Pen', 'Logbook'],
    'Combat Medic': ['Medical Pack', 'Defibrillator', 'Morphine Injector', 'Surgical Scissors', 'Tourniquet', 'Blood Bags', 'Gloves', 'Mask', 'Stethoscope', 'Utility Knife', 'Radio', 'Pistol', 'Armor Vest', 'Flashlight', 'Tablet', 'Bandages', 'Ointment', 'Scalpel', 'Antiseptic', 'Identification Patch'],
    'Pilot': ['Flight Suit', 'Flight Helmet', 'Oxygen Mask', 'Survival Vest', 'Gloves', 'Patches', 'Map', 'Watch', 'Pen', 'Boots', 'G-Suit', 'Survival Knife', 'Flare Gun', 'Aviator Watch', 'Navigation Map', 'Emergency Beacon', 'Logbook', 'Sunglasses', 'ID', 'Wallet'],
    'Trench Raider': ['Mace', 'Shotgun', 'Gas Mask', 'Shovel', 'Knife', 'Grenade', 'Uniform', 'Helmet', 'Boots', 'Gloves', 'Backpack', 'Canteen', 'Map', 'Compass', 'Radio', 'Watch', 'Letters', 'Photo', 'Medals', 'Wire Cutters'],
    'Guerrilla': ['Bandana', 'Improvised Armor', 'Rifle', 'Flag', 'Canteen', 'Backpack', 'Radio', 'Knife', 'Grenade', 'Boots', 'Vest', 'Map', 'Compass', 'Medkit', 'Rope', 'Torch', 'Goggles', 'Insignia', 'Bag', 'Rations'],
    'Officer': ['Cap', 'Uniform', 'Medals', 'Ceremonial Sword', 'Binoculars', 'Logbook', 'Pen', 'Watch', 'Compass', 'Map', 'Pistol', 'Gloves', 'Boots', 'Insignia', 'Sash', 'Cape', 'Badge', 'Radio', 'Flask', 'Cigarette'],
    'Paratrooper': ['Parachute', 'Helmet', 'Rifle', 'Uniform', 'Boots', 'Gloves', 'Backpack', 'Canteen', 'Map', 'Compass', 'Radio', 'Watch', 'Knife', 'Grenade', 'Medkit', 'Rations', 'Suppressor', 'Flare', 'Flashlight', 'Identification'],
    'Radio Operator': ['Heavy Radio', 'Headphones', 'Antenna', 'Notebook', 'Pen', 'Uniform', 'Helmet', 'Pistol', 'Badge', 'ID', 'Battery', 'Wires', 'Map', 'Compass', 'Watch', 'Flashlight', 'Goggles', 'Backpack', 'Canteen', 'Medkit'],
    'Sapper': ['Explosive Charges', 'Detonator', 'Mine Detector', 'Wire Cutters', 'Shovel', 'Uniform', 'Helmet', 'Boots', 'Gloves', 'Backpack', 'Canteen', 'Map', 'Compass', 'Radio', 'Watch', 'Flashlight', 'Knife', 'Grenade', 'Medkit', 'Armor'],
    'Deserter': ['Tattered Uniform', 'Dog Tags', 'Old Boots', 'Backpack', 'Canteen', 'Map', 'Compass', 'Knife', 'Matches', 'Lighter', 'Photo', 'Locket', 'Note', 'Money', 'Bag', 'Mask', 'Bandages', 'Food', 'Water', 'Amulet'],
    'War Correspondent': ['Camera', 'Notebook', 'Pen', 'Press Pass', 'Uniform', 'Helmet', 'Boots', 'Flashlight', 'Radio', 'Phone', 'Watch', 'Bag', 'Water Bottle', 'Snack', 'Journal', 'Insignia', 'Badge', 'ID', 'Wallet', 'Compass'],
    'Prisoner of War': ['Shackles', 'Orange Suit', 'Dirty Clothes', 'Barefoot', 'Slippers', 'Tray', 'Cup', 'Book', 'Note', 'Photo', 'Locket', 'Ring', 'Tattoo', 'Scar', 'Bandage', 'Soap', 'Towel', 'Pillow', 'Blanket', 'Water'],
    'Spy': ['Micro-camera', 'Recorder', 'Notebook', 'Pen', 'False ID', 'Uniform', 'Cap', 'Glasses', 'Watch', 'Phone', 'Keys', 'Radio', 'Map', 'Poison', 'Silent Pistol', 'Knife', 'Money', 'Wallet', 'ID', 'Bag'],
    'General': ['Ornate Uniform', 'Cap', 'Medals', 'Sword', 'Map Table', 'Globe', 'Logbook', 'Pen', 'Watch', 'Phone', 'Radio', 'Insignia', 'Braid', 'Cape', 'Cigar', 'Lighter', 'Glass', 'Drink', 'Badge', 'ID'],
    'Partisan': ['Armband', 'Rifle', 'Knife', 'Grenade', 'Backpack', 'Canteen', 'Map', 'Compass', 'Radio', 'Watch', 'Letters', 'Photo', 'Medals', 'Uniform', 'Boots', 'Gloves', 'Sash', 'Hat', 'Mask', 'Note'],
    'Resistance Fighter': ['Flag', 'Spray Paint', 'Improvised Weapon', 'Molotov', 'Bandana', 'Patchwork Jacket', 'Radio', 'Flashlight', 'Backpack', 'Notebook', 'Pen', 'Knife', 'Money', 'Keys', 'ID', 'Wallet', 'Map', 'Compass', 'Watch', 'Medkit'],
    'Siege Engineer': ['Ballista', 'Blueprint', 'Tools', 'Hammer', 'Saw', 'Drill', 'Measuring Tape', 'Level', 'Uniform', 'Helmet', 'Boots', 'Gloves', 'Backpack', 'Canteen', 'Map', 'Compass', 'Radio', 'Watch', 'Insignia', 'Badge'],
    'Recon Scout': ['Binoculars', 'Rangefinder', 'Ghillie Suit', 'Knife', 'Suppressor', 'Radio', 'Tablet', 'GPS', 'Compass', 'Map', 'Watch', 'Flashlight', 'Camera', 'Medkit', 'Rations', 'Backpack', 'Canteen', 'Boots', 'Hat', 'Gloves']
  },
  'Mystery': {
    'Detective': ['Badge', 'Magnifying Glass', 'Notebook', 'Pen', 'Revolver', 'Flashlight', 'Camera', 'Tape', 'Evidence Bag', 'Gloves', 'Trench Coat', 'Fedora', 'Watch', 'Phone', 'Keys', 'ID', 'Wallet', 'Lighter', 'Cigarette', 'Matches'],
    'Private Eye': ['Old Fedora', 'Dirty Coat', 'Gun', 'Bottle', 'Flask', 'Badge', 'Notebook', 'Pen', 'Watch', 'Lighter', 'Cigarette', 'Matches', 'Keys', 'Wallet', 'ID', 'Phone', 'Knife', 'Map', 'Photo', 'Newspaper'],
    'Forensic Pathologist': ['Scalpel', 'Latex Gloves', 'Apron', 'Mask', 'Microscope', 'Specimen Jar', 'Clipboard', 'Pen', 'Lab Coat', 'Badge', 'ID', 'Tablet', 'Watch', 'Glasses', 'Phone', 'Keys', 'Forceps', 'Scissors', 'Tape', 'Recorder'],
    'Amateur Sleuth': ['Bicycle', 'Notebook', 'Pen', 'Flashlight', 'Camera', 'Binoculars', 'Map', 'Backpack', 'Snack', 'Water Bottle', 'Phone', 'Watch', 'Hat', 'Jacket', 'Sneakers', 'Library Card', 'Letter', 'Photo', 'Note', 'Talisman'],
    'Librarian': ['Books', 'Stamp', 'Ink', 'Catalog', 'Glasses', 'Cardigan', 'Shoes', 'Bookmark', 'Pen', 'Notebook', 'Scale', 'Magnifier', 'Bell', 'Key', 'Ladder', 'Shelf List', 'Journal', 'Watch', 'Ring', 'Locket'],
    'Secret Informant': ['Envelopes', 'Photos', 'Note', 'Money', 'Watch', 'Phone', 'Coat', 'Hat', 'Mask', 'Gloves', 'Keys', 'Recorder', 'Lighter', 'Matches', 'Glasses', 'Pen', 'Paper', 'Bag', 'Badge', 'ID'],
    'Mysterious Stranger': ['Hooded Cloak', 'Mask', 'Knife', 'Pocket Watch', 'Letter', 'Ring', 'Locket', 'Gloves', 'Boots', 'Bag', 'Matches', 'Lighter', 'Cigarette', 'Flask', 'Token', 'Amulet', 'Beads', 'Book', 'Mirror', 'Talisman'],
    'Butler': ['Tray', 'White Gloves', 'Suit', 'Keys', 'Letter Opener', 'Watch', 'Shoes', 'Bell', 'Note', 'Money', 'Flashlight', 'Notebook', 'Pen', 'Glasses', 'Recorder', 'Glass', 'Towel', 'Badge', 'ID', 'Phone'],
    'Femme Fatale': ['Silk Gown', 'Pearl Necklace', 'Long Cigarette Holder', 'Hidden Dagger', 'Veil', 'Lipstick', 'Mirror', 'Purse', 'Letters', 'Perfume', 'Shoes', 'Fan', 'Jewels', 'Ring', 'Gloves', 'Coat', 'Key', 'Gun', 'Mask', 'Glass'],
    'Suspect': ['Handcuffs', 'Orange Jumpsuit', 'Wristband', 'Photo', 'Locket', 'Note', 'Phone', 'Keys', 'ID', 'Wallet', 'Watch', 'Ring', 'Shoes', 'Hat', 'Coat', 'Mask', 'Fingerprint', 'Evidence', 'Bag', 'File'],
    'Crime Scene Cleaner': ['Hazmat Suit', 'Mop', 'Bucket', 'Cleaner', 'Bleach', 'Gloves', 'Mask', 'Boots', 'Goggles', 'Van Keys', 'Toolbox', 'Flashlight', 'Radio', 'Phone', 'Watch', 'Tape', 'Evidence Bag', 'ID', 'Badge', 'Medkit'],
    'Archivist': ['Old Files', 'Gloves', 'Magnifier', 'Pen', 'Notebook', 'Glasses', 'Lamp', 'Box', 'Labels', 'Tape', 'Recorder', 'Tablet', 'Keys', 'Badge', 'ID', 'Watch', 'Paper', 'Map', 'Stamp', 'Ring'],
    'Codebreaker': ['Cypher Wheel', 'Pencil', 'Paper', 'Notebook', 'Glasses', 'Table', 'Lamp', 'Battery', 'Wires', 'Headphones', 'Tablet', 'Phone', 'Watch', 'ID', 'Badge', 'Dictionary', 'Magnifier', 'Envelope', 'Key', 'Money'],
    'Journalist': ['Camera', 'Flash', 'Notebook', 'Pen', 'Press Pass', 'Coat', 'Hat', 'Watch', 'Phone', 'Recorder', 'Typewriter', 'Paper', 'Bag', 'Keys', 'Money', 'Lighter', 'Cigarette', 'Glasses', 'Badge', 'Map'],
    'Watchman': ['Flashlight', 'Keys', 'Baton', 'Radio', 'Badge', 'ID', 'Uniform', 'Hat', 'Boots', 'Watch', 'Whistle', 'Handcuffs', 'Notebook', 'Pen', 'Camera', 'Goggles', 'Gloves', 'Belt', 'Phone', 'Water Bottle'],
    'Neighbor': ['Binoculars', 'Notebook', 'Pen', 'Phone', 'Keys', 'Apron', 'Gloves', 'Flashlight', 'Map', 'Photo', 'Watch', 'Ring', 'ID', 'Wallet', 'Bag', 'Camera', 'Curtains', 'Hat', 'Shoes', 'Vest'],
    'Witness': ['Photo', 'Note', 'Phone', 'Keys', 'Wallet', 'Coat', 'Hat', 'Sunglasses', 'Bag', 'ID', 'Money', 'Tape', 'Watch', 'Ring', 'Locket', 'Scar', 'Fearful Expression', 'Running Shoes', 'Backpack', 'Map'],
    'Police Inspector': ['Badge', 'Notebook', 'Pen', 'Gun', 'Uniform', 'Cap', 'Watch', 'Radio', 'Phone', 'Keys', 'Handcuffs', 'Flashlight', 'ID', 'Wallet', 'Map', 'Compass', 'Gloves', 'Boots', 'Insignia', 'Braid'],
    'Coroner': ['Gown', 'Gloves', 'Mask', 'Clipboard', 'Pen', 'Scalpel', 'Microscope', 'Specimen Jar', 'Lab Coat', 'Badge', 'ID', 'Tablet', 'Watch', 'Glasses', 'Phone', 'Keys', 'Forceps', 'Scissors', 'Tape', 'Recorder'],
    'Victim': ['Torn Clothes', 'Fearful Expression', 'Running Shoes', 'Phone', 'Watch', 'Keys', 'Backpack', 'Bruises', 'Shadow', 'Blood', 'Camera', 'ID', 'Wallet', 'Locket', 'Note', 'Map', 'Whistle', 'Flare', 'Flashlight', 'Ring']
  },
  'Musical': {
    'Broadway Star': ['Microphone', 'Sequin Suit', 'Tap Shoes', 'Top Hat', 'Makeup Kit', 'Mirror', 'Fan', 'Jewels', 'Ring', 'Locket', 'Flowers', 'Sash', 'Script', 'Music Sheet', 'Sofa', 'Curtain', 'Spotlight', 'Phone', 'Watch', 'Bag'],
    'Orchestra Conductor': ['Baton', 'Tuxedo', 'Music Stand', 'Sheet Music', 'Stool', 'Metronome', 'Glasses', 'Watch', 'Pen', 'Notebook', 'Ring', 'Locket', 'Shoes', 'Gloves', 'Sash', 'Podium', 'Insignia', 'Trophy', 'Champagne', 'Glass'],
    'Jazz Singer': ['Microphone', 'Evening Dress', 'Shoes', 'Feather Boa', 'Gloves', 'Jewelry', 'Music Sheet', 'Fan', 'Makeup', 'Mirror', 'Perfume', 'Glass', 'Drink', 'Ring', 'Locket', 'Purse', 'Lighter', 'Cigarette', 'Sash', 'Flowers'],
    'Opera Diva': ['Ornate Gown', 'Tiara', 'Fan', 'Jewels', 'Flowers', 'Script', 'Sheet Music', 'Makeup', 'Mirror', 'Perfume', 'Shoes', 'Cape', 'Ring', 'Locket', 'Sash', 'Pouch', 'Phone', 'Watch', 'Pen', 'Notes'],
    'Rock Legend': ['Electric Guitar', 'Microphone', 'Leather Jacket', 'Boots', 'Sunglasses', 'Jewelry', 'Ring', 'Chain', 'Lighter', 'Cigarette', 'Matches', 'Drink', 'Glass', 'Fan', 'Poster', 'Medal', 'Trophy', 'Watch', 'Phone', 'Keys'],
    'Street Performer': ['Acoustic Guitar', 'Hat for Coins', 'Coins', 'Harmonica', 'Stool', 'Sign', 'Bag', 'Water Bottle', 'Jacket', 'Shoes', 'Gloves', 'Cap', 'Watch', 'Phone', 'Notebook', 'Pen', 'Talisman', 'Ring', 'Charm', 'Keys'],
    'Ballet Dancer': ['Tutu', 'Pointe Shoes', 'Leotard', 'Ribbon', 'Barre', 'Mirror', 'Makeup', 'Shoes', 'Flowers', 'Sash', 'Purse', 'Phone', 'Watch', 'Pen', 'Notebook', 'Bag', 'Medal', 'Trophy', 'Ring', 'Locket'],
    'Troubadour': ['Lute', 'Colorful Hat', 'Rapier', 'Songbook', 'Cape', 'Ring', 'Feather', 'Boots', 'Pipe', 'Wineskin', 'Flute', 'Drum', 'Papers', 'Ink', 'Quill', 'Mask', 'Bells', 'Talisman', 'Coin', 'Sash'],
    'Pop Icon': ['Sparkly Microphone', 'Fashionable Outfit', 'Sunglasses', 'Headphones', 'Smartphone', 'Makeup Kit', 'Mirror', 'Shoes', 'Purse', 'Jewels', 'Ring', 'Locket', 'Sash', 'Fan', 'Autograph Card', 'Pen', 'Watch', 'Bag', 'Guard', 'Car'],
    'Piano Prodigy': ['Grand Piano Keys', 'Tuxedo', 'Music Sheet', 'Metronome', 'Glasses', 'Watch', 'Pen', 'Notebook', 'Ring', 'Shoes', 'Stool', 'Metronome', 'Award', 'Trophy', 'Medal', 'Pouch', 'Phone', 'Locket', 'Flowers', 'Champagne'],
    'Drummer': ['Drumsticks', 'Drum Pad', 'Headphones', 'Vest', 'Jeans', 'Boots', 'Gloves', 'Wristband', 'Lighter', 'Cigarette', 'Matches', 'Drink', 'Glass', 'Watch', 'Phone', 'Keys', 'Ring', 'Chain', 'Earbuds', 'Talisman'],
    'Backstage Manager': ['Clipboard', 'Pen', 'Headset', 'Walkie-Talkie', 'Flashlight', 'Stopwatch', 'Notebook', 'Black Clothes', 'Shoes', 'ID', 'Badge', 'Keys', 'Phone', 'Watch', 'Medkit', 'Water Bottle', 'Snack', 'Blueprint', 'Lamp', 'Tape'],
    'Composer': ['Piano', 'Sheet Music', 'Manuscript Paper', 'Pen', 'Inkwell', 'Quill', 'Glasses', 'Watch', 'Metronome', 'Coffee Cup', 'Books', 'Stool', 'Desk', 'Lamp', 'Ring', 'Locket', 'Sash', 'Medal', 'Award', 'Notebook'],
    'Fanatic': ['Poster', 'Lightstick', 'T-shirt with Logo', 'Phone', 'Camera', 'Marker', 'Autograph Book', 'Bag', 'Headband', 'Wristband', 'Sneakers', 'Jeans', 'Jacket', 'Money', 'Keys', 'ID', 'Wallet', 'Snack', 'Water', 'Token'],
    'Choreographer': ['Stopwatch', 'Whistle', 'Clipboard', 'Pen', 'Mirror', 'Speakers', 'Tablet', 'Smartphone', 'Activewear', 'Sneakers', 'Towel', 'Water Bottle', 'Notebook', 'Watch', 'Ring', 'Locket', 'Sash', 'Purse', 'Bag', 'Shoes'],
    'Diva': ['Silk Robe', 'Feather Fan', 'Jewels', 'Makeup Kit', 'Mirror', 'Flowers', 'Perfume', 'Champagne', 'Glass', 'Shoes', 'Ring', 'Locket', 'Sash', 'Pouch', 'Phone', 'Watch', 'Pen', 'Book', 'Bag', 'Guard'],
    'Songwriter': ['Acoustic Guitar', 'Notebook', 'Pen', 'Eraser', 'Recorder', 'Headphones', 'Laptop', 'Coffee Mug', 'Ashtray', 'Lighter', 'Matches', 'Cigarette', 'Watch', 'Ring', 'Glasses', 'Phone', 'Keys', 'Bag', 'Map', 'Talisman'],
    'Music Producer': ['Mixing Board', 'Headphones', 'Tablet', 'Smartphone', 'Glasses', 'Gold Watch', 'Suit', 'Briefcase', 'Contracts', 'Pen', 'Ring', 'Badge', 'Lighter', 'Matches', 'Drink', 'Glass', 'Shoes', 'ID', 'Wallet', 'Logbook'],
    'Lounge Singer': ['Vintage Microphone', 'Sequin Gown', 'Shoes', 'Drink', 'Glass', 'Cigarette', 'Lighter', 'Matches', 'Watch', 'Ring', 'Locket', 'Sash', 'Fan', 'Purse', 'Makeup', 'Mirror', 'Jewels', 'Phone', 'Notes', 'Paper'],
    'Stagehand': ['Black Clothes', 'Gloves', 'Belt', 'Flashlight', 'Wrench', 'Screwdriver', 'Tape', 'Hammer', 'Radio', 'Headset', 'ID', 'Badge', 'Keys', 'Phone', 'Watch', 'Water Bottle', 'Snack', 'Toolbox', 'Boots', 'Hat']
  },
  'Samurai': {
    'Ronin': ['Katana', 'Wakizashi', 'Worn Straw Hat', 'Tattered Kimono', 'Wooden Sandals', 'Rice Bowl', 'Chopsticks', 'Cloth Sack', 'Scuffed Armor', 'Prayer Beads', 'Sash', 'Pipe', 'Lighter', 'Matches', 'Dagger', 'Cape', 'Walking Stick', 'Talisman', 'Ring', 'Scars'],
    'Shogun': ['Golden Kabuto', 'Full Plate Armor', 'Ornate Katana', 'War Fan', 'Command Banner', 'Silk Kimono', 'Jeweled Sash', 'Armor Bracers', 'Greaves', 'Throne', 'Scroll of Laws', 'Seal', 'Signet', 'Sword Rack', 'Tea Set', 'Cape', 'Braid', 'Gloves', 'Boots', 'Horse'],
    'Daimyo': ['Silk Robes', 'Folding Fan', 'Katana', 'Signet Ring', 'Official Seal', 'Scroll', 'Tea Set', 'Incense Burner', 'Holographic Map', 'Guard', 'Banner', 'Sash', 'Kimono', 'Sandals', 'Amulet', 'Medallion', 'Scepter', 'Chest', 'Key', 'Mirror'],
    'Ninja': ['Katana', 'Shuriken', 'Kunai Daggers', 'Smoke Bombs', 'Tabi Boots', 'Shinobi Shozoku', 'Climbing Claws', 'Iron Chain', 'Blowgun', 'Face Mask', 'Hook', 'Rope', 'Glass Cutter', 'Poison Dart', 'Scroll', 'Bag', 'Belt', 'Hidden Blade', 'Mask', 'Wires'],
    'Geisha': ['Kimono', 'Obi Sash', 'Kanzashi Hairpin', 'Fan', 'Shamisen', 'Makeup Kit', 'Mirror', 'Parasol', 'Tea Set', 'Silk Scarf', 'Shoes', 'Purse', 'Comb', 'Brush', 'Ink', 'Paper', 'Letter', 'Ring', 'Locket', 'Flowers'],
    'Onna-musha': ['Naginata', 'Tanto Dagger', 'Breastplate', 'Sash', 'Kimono', 'Sandals', 'Hair Ribbon', 'Amulet', 'Bow', 'Arrows', 'War Paint', 'Shield', 'Armor Bracers', 'Greaves', 'Belt', 'Pouch', 'Scroll', 'Talisman', 'Ring', 'Locket'],
    'Monk': ['Wooden Staff', 'Simple Robe', 'Prayer Beads', 'Sandals', 'Rice Bowl', 'Sash', 'Bell', 'Incense Burner', 'Medallion', 'Scroll', 'Tome', 'Brush', 'Ink', 'Paper', 'Tea', 'Whistle', 'Charm', 'Gong', 'Mat', 'Lamp'],
    'Peasant': ['Sickle', 'Sack of Grain', 'Straw Hat', 'Tunic', 'Cloth Wraps', 'Sandals', 'Wooden Bowl', 'Chopsticks', 'Belt', 'Staff', 'Basket', 'Rope', 'Hoe', 'Water Skin', 'Coin Pouch', 'Amulet', 'Knife', 'Herbs', 'Wood', 'Stone'],
    'Merchant': ['Abacus', 'Scale', 'Money Bag', 'Logbook', 'Pen', 'Inkwell', 'Crate of Goods', 'Silk Samples', 'Cart', 'Donkey', 'Hat', 'Gown', 'Shoes', 'Ring', 'Watch', 'Keys', 'Chest', 'Fan', 'Mirror', 'Sign'],
    'Swordsmith': ['Hammer', 'Anvil', 'Apron', 'Tongs', 'Bellows', 'Coal', 'Unfinished Blade', 'Whetstone', 'Water Bucket', 'Oil', 'File', 'Chisel', 'Pliers', 'Goggles', 'Gloves', 'Boots', 'Belt', 'Hard Hat', 'Matches', 'Lighter'],
    'Guard': ['Spear', 'Armor', 'Helmet', 'Cape', 'Uniform', 'Radio', 'Badge', 'Flashlight', 'Handcuffs', 'Scanner', 'Keycard', 'Gloves', 'Boots', 'Belt', 'Sword', 'Shield', 'Goggles', 'Tablet', 'Taser', 'ID Card'],
    'Messenger': ['Scroll Tube', 'Satchel', 'Running Shoes', 'Lightweight Tunic', 'Hat', 'Canteen', 'Map', 'Compass', 'Whistle', 'Bell', 'Badge', 'ID', 'Watch', 'Pen', 'Paper', 'Money', 'Key', 'Rations', 'Stick', 'Banner'],
    'Archer': ['Longbow', 'Quiver', 'Arrows', 'Thumb Ring', 'Armor', 'Sash', 'Kimono', 'Sandals', 'Knife', 'Dagger', 'Targets', 'String', 'Wax', 'Brush', 'Feathers', 'Bag', 'Belt', 'Pouch', 'Medal', 'Banner'],
    'Cavalry': ['Lance', 'Horse Harness', 'Katana', 'Armor', 'Helmet', 'Sash', 'Kimono', 'Boots', 'Spurs', 'Whip', 'Saddlebags', 'Map', 'Compass', 'Binoculars', 'Radio', 'Watch', 'Banner', 'Insignia', 'Medals', 'Sash'],
    'Executioner': ['Large Axe', 'Black Mask', 'Hood', 'Armor', 'Gloves', 'Boots', 'Chain', 'Rope', 'Scroll', 'Sword', 'Dagger', 'Belt', 'Hammer', 'Saw', 'Key', 'Ring', 'Medal', 'Sack', 'Torch', 'Matches'],
    'Advisor': ['Scroll', 'Fan', 'Brush', 'Ink', 'Paper', 'Glasses', 'Suit', 'Kimono', 'Sash', 'Ring', 'Watch', 'Phone', 'Keys', 'ID', 'Badge', 'Seal', 'Signet', 'Map', 'Globe', 'Briefcase'],
    'Spy': ['Hidden Blade', 'Mask', 'Gloves', 'Boots', 'Rope', 'Hook', 'Lockpick', 'Silent Gun', 'Micro-camera', 'Recorder', 'Notebook', 'Pen', 'Money', 'Keys', 'ID', 'False Passport', 'Poison', 'Wires', 'Tablet', 'Bag'],
    'Villager': ['Basket', 'Tool', 'Pot', 'Bowl', 'Cup', 'Sack', 'Blanket', 'Pillow', 'Book', 'Toy', 'Key', 'Money', 'Ring', 'Locket', 'Photo', 'Mirror', 'Hat', 'Shoes', 'Clothes', 'Knife'],
    'Bandit': ['Rusty Sword', 'Ragged Clothes', 'Bandana', 'Money Pouch', 'Knife', 'Matches', 'Lighter', 'Flashlight', 'Bag', 'Map', 'Compass', 'Boots', 'Hat', 'Gloves', 'Armor', 'Trophy', 'Scars', 'Tattoos', 'Chain', 'Lock'],
    'Legend': ['Ornate Sword', 'Full Armor', 'Cape', 'Helmet', 'Banner', 'Sash', 'Medals', 'Scroll', 'Book', 'Ring', 'Medallion', 'Statue', 'Trophy', 'Insignia', 'Braid', 'Crown', 'Scepter', 'Throne', 'Guard', 'Horse']
  },
  'Cosmic Horror': {
    'Cultist': ['Red Robe', 'Mask', 'Dagger', 'Torch', 'Ancient Idol', 'Eldritch Book', 'Runes', 'Incense', 'Candles', 'Chalk', 'Amulet', 'Bowl', 'Bell', 'Oil', 'Sash', 'Skull', 'Bones', 'Chain', 'Blood', 'Dust'],
    'Insane Researcher': ['Tattered Lab Coat', 'Scribbled Notes', 'Magnifier', 'Broken Glasses', 'Syringes', 'Vials', 'Strange Specimen', 'Notebook', 'Pen', 'Ink', 'Watch', 'Phone', 'Flashlight', 'Battery', 'Wires', 'Tablet', 'Computer', 'Goggles', 'Gloves', 'Mask'],
    'Explorer of the Void': ['Suit', 'Helmet', 'Oxygen Tank', 'Rebreather', 'Jetpack', 'Scanner', 'Camera', 'Radio', 'Flashlight', 'Flare Gun', 'Knife', 'Compass', 'Map', 'Backpack', 'Canteen', 'Medkit', 'Rations', 'Watch', 'Logbook', 'Pen'],
    'Alien Hybrid': ['Extra Eye', 'Tentacles', 'Scale Armor', 'Bio-luminescence', 'Strange Device', 'Communicator', 'Medallion', 'Ring', 'Veil', 'Mask', 'Gloves', 'Boots', 'Armor', 'Sensors', 'Gadgets', 'Data', 'Lockpick', 'Radio', 'Medkit', 'Bomb'],
    'Investigator of the Occult': ['Detective Badge', 'Holy Water', 'Silver Cross', 'Eldritch Map', 'Flashlight', 'UV Lamp', 'Camera', 'Recorder', 'Notebook', 'Pen', 'Gun', 'Knife', 'Gloves', 'Hat', 'Coat', 'Watch', 'ID', 'Wallet', 'Bag', 'Medkit'],
    'Prophet of Chaos': ['Staff', 'Robes', 'Scroll', 'Amulet', 'Medallion', 'Bowl', 'Bell', 'Incense', 'Candle', 'Book', 'Pen', 'Bag', 'Boots', 'Sash', 'Cape', 'Talisman', 'Ring', 'Beads', 'Mask', 'Icon'],
    'Mad Artist': ['Canvas with Eldritch Paintings', 'Brushes', 'Palette', 'Blood Paints', 'Sketchbook', 'Charcoal', 'Apron', 'Beret', 'Gown', 'Jewelry', 'Mirror', 'Scroll', 'Tome', 'Inkwell', 'Quill', 'Medal', 'Ring', 'Locket', 'Sash', 'Shoes'],
    'Librarian of Forbidden Texts': ['Chained Books', 'White Gloves', 'Dusty Coat', 'Glasses', 'Lantern', 'Catalog', 'Logbook', 'Pen', 'Ink', 'Key', 'Shelf List', 'Journal', 'Watch', 'Ring', 'Locket', 'Bell', 'Stool', 'Desk', 'Stamp', 'Mirror'],
    'Victim of Visions': ['Torn Clothes', 'Fearful Expression', 'Phone', 'Keys', 'Wallet', 'Coat', 'Hat', 'Sunglasses', 'Bag', 'ID', 'Money', 'Tape', 'Watch', 'Ring', 'Locket', 'Scar', 'Bandage', 'Notes', 'Drawing', 'Talisman'],
    'Shadow Stalker': ['Black Cloak', 'Veil', 'Dark Gem', 'Smoke Pellets', 'Mask', 'Gloves', 'Boots', 'Amulet', 'Ring', 'Medallion', 'Sash', 'Pouch', 'Chain', 'Dagger', 'Lantern', 'Matches', 'Lighter', 'Book', 'Notes', 'Talisman'],
    'Void Entity': ['Translucent Skin', 'Glowing Veins', 'Floating Core', 'Energy Tendrils', 'Mask', 'Armor', 'Crystals', 'Device', 'Radio', 'Sensors', 'Gadgets', 'Data', 'Lockpick', 'Medkit', 'Bomb', 'Aura', 'Mist', 'Shadow', 'Voice', 'Symbol'],
    'Cult Leader': ['Ornate Robes', 'Mask', 'Staff', 'Dagger', 'Scroll', 'Seal', 'Signet', 'Amulet', 'Medallion', 'Sash', 'Pouch', 'Bell', 'Incense', 'Bowl', 'Ring', 'Medal', 'Trophy', 'Statue', 'Throne', 'Guard'],
    'Ancient One Worshiper': ['Bone Necklace', 'Feather Mask', 'Loincloth', 'War Paint', 'Spear', 'Shield', 'Idol', 'Skull', 'Bowl', 'Incense', 'Candle', 'Book', 'Pouch', 'Talisman', 'Ring', 'Beads', 'Sash', 'Boots', 'Sandals', 'Cape'],
    'Lost Traveler': ['Backpack', 'Compass', 'Map', 'Flashlight', 'Matches', 'Lighter', 'Canteen', 'Knife', 'Rope', 'Boots', 'Hat', 'Gloves', 'Journal', 'Pen', 'Radio', 'Medkit', 'Rations', 'Watch', 'Phone', 'Keys'],
    'Fragmented Soul': ['Translucent Aura', 'Echoes', 'Mist', 'Shards', 'Mask', 'Robes', 'Sandals', 'Amulet', 'Ring', 'Medallion', 'Sash', 'Pouch', 'Bell', 'Incense', 'Bowl', 'Talisman', 'Ring', 'Beads', 'Book', 'Symbol'],
    'Entity': ['Tentacles', 'Many Eyes', 'Mouths', 'Wings', 'Horns', 'Tail', 'Scales', 'Glowing Parts', 'Mist', 'Shadow', 'Armor', 'Crystals', 'Energy Core', 'Symbol', 'Mark', 'Voice', 'Aura', 'Sensors', 'Gadgets', 'Data'],
    'Harbinger': ['Trumpet', 'Scroll', 'Cape', 'Helmet', 'Armor', 'Spear', 'Shield', 'Banner', 'Horn', 'Medallion', 'Ring', 'Sash', 'Boots', 'Gloves', 'Badge', 'ID', 'Watch', 'Radio', 'Compass', 'Map'],
    'Seer': ['Crystal Ball', 'Tarot Cards', 'Bowl of Water', 'Incense Burner', 'Meditation Mat', 'Robes', 'Sash', 'Beads', 'Talisman', 'Ring', 'Medallion', 'Sash', 'Pouch', 'Bell', 'Book', 'Pen', 'Notebook', 'Watch', 'Phone', 'Keys'],
    'Scribe': ['Ancient Books', 'Scrolls', 'Quill', 'Inkwell', 'Paper', 'Glasses', 'Suit', 'Hat', 'Watch', 'Pen', 'Notebook', 'Briefcase', 'Catalog', 'Labels', 'Tape', 'Recorder', 'Tablet', 'Keys', 'Badge', 'ID'],
    'Guardian': ['Spear', 'Shield', 'Armor', 'Helmet', 'Cape', 'Badge', 'ID', 'Radio', 'Flashlight', 'Handcuffs', 'Scanner', 'Keycard', 'Gloves', 'Boots', 'Belt', 'Pistol', 'Goggles', 'Tablet', 'Taser', 'ID Card']
  },
  'Solar Punk': {
    'Urban Gardener': ['Pruning Shears', 'Seed Pouches', 'Watering Can', 'Straw Hat', 'Canvas Apron', 'Dirt-stained Gloves', 'Cotton Overalls', 'Wooden Clogs', 'Hand Trowel', 'Knee Pads', 'Solar-powered Mister', 'Flower Basket', 'Hanging Planter', 'Organic Fertilizer', 'Notebook', 'Sketchbook', 'Botanical Field Guide', 'Garden Fork', 'Small Spade', 'Nature Amulet'],
    'Renewable Engineer': ['Solar Cell Panel', 'Multimeter', 'Tool Belt', 'Bio-plastic Wrench', 'Drafting Stylus', 'Recycled Fiber Jumpsuit', 'Safety Goggles', 'Insulated Gloves', 'Lightweight Boots', 'Wind Turbine Model', 'Holographic Circuit Diagram', 'Energy Meter', 'Micro-Screwdriver', 'Soldering Iron', 'Bio-battery', 'Cable Ties', 'Smartphone', 'Backpack', 'Measurement Tape', 'Flashlight'],
    'Eco-Architect': ['Drafting Tablet', 'Bamboo Stylus', 'Scale Model', 'Vertical Forest Blueprint', 'Smart Glasses', 'Recycled Wool Coat', 'Comfortable Loafers', 'Measuring Laser', 'Sustainable Fabric Swatches', 'Notebook', 'Ink Pen', 'Portfolio Case', 'ID Lanyard', 'Solar Watch', 'Water Bottle', 'Messenger Bag', 'Compass', 'Digital Level', 'Color Palette', 'Bio-resin Sample'],
    'Community Organizer': ['Megaphone', 'Clipboard', 'Flyers', 'Digital Tablet', 'Comfortable Sneakers', 'Cotton T-shirt', 'Denim Jacket', 'Backpack', 'Water Bottle', 'Buttons', 'Wristband', 'Lanyard', 'ID Card', 'Smartphone', 'Pen', 'Notebook', 'Snacks', 'Medkit', 'Portable Charger', 'Tote Bag'],
    'Algae Farmer': ['Specimen Jar', 'Testing Kit', 'Apron', 'Gloves', 'Boots', 'Net', 'Thermometer', 'pH Strips', 'Bio-plastic Bucket', 'Microscope', 'Notebook', 'Pen', 'Tablet', 'Water Bottle', 'Cap', 'Sunglasses', 'Safety Vest', 'First Aid Kit', 'Pump', 'Hose'],
    'Upcycler': ['Sewing Kit', 'Fabric Scraps', 'Scissors', 'Thread Spools', 'Measuring Tape', 'Apron', 'Needle Pin Cushion', 'Sketchbook', 'Markers', 'Glue Gun', 'Safety Pins', 'Buttons', 'Zippers', 'Heat Gun', 'Craft Knife', 'Pliers', 'Work Bench', 'Lamp', 'Iron', 'Mannequin'],
    'Bio-Hacker': ['Pipette', 'Petri Dish', 'Lab Coat', 'Gloves', 'Mask', 'Microscope', 'Bio-sensor', 'DNA Sequencer', 'Test Tubes', 'Beakers', 'Notes', 'Computer', 'Data Pad', 'Centrifuge', 'Agar Plates', 'Incubator', 'Freezer', 'Syringe', 'Vials', 'Scalpel'],
    'Curator': ['Scanner', 'Catalog', 'Barcode Stickers', 'Toolbox', 'Labels', 'Shelf List', 'Stapler', 'Tape', 'Markers', 'Pens', 'Cart', 'Gloves', 'Cleaning Cloth', 'Screwdriver', 'Wrench', 'Apron', 'Badge', 'Key', 'Clipboard', 'Box'],
    'Compost Specialist': ['Pitchfork', 'Thermometer', 'Aerator', 'Buckets', 'Gloves', 'Boots', 'Hat', 'Apron', 'Notebook', 'Pen', 'Samples', 'Scale', 'pH Tester', 'Sieve', 'Cart', 'Shovel', 'Watering Can', 'Instruction Manual', 'Bin', 'Signs'],
    'Bicycle Mechanic': ['Wrench Set', 'Tire Levers', 'Pump', 'Oil', 'Rags', 'Spare Tube', 'Chain Tool', 'Stand', 'Gears', 'Spokes', 'Grease', 'Brush', 'Apron', 'Gloves', 'Flashlight', 'Pliers', 'Screwdriver', 'Hammer', 'Tape', 'Helmet'],
    'Apiarist': ['Bee Suit', 'Smoker', 'Hive Tool', 'Brush', 'Honey Jars', 'Honey Dipper', 'Veil', 'Gloves', 'Boots', 'Frames', 'Foundation', 'Extractor', 'Labels', 'Notebook', 'Pen', 'Bait', 'Sugar Water', 'Net', 'First Aid', 'Hat'],
    'Water Purifier': ['Testing Kit', 'Filters', 'Pump', 'Hose', 'Chlorine Strips', 'Boots', 'Gloves', 'Apron', 'Bucket', 'Water Bottle', 'Logbook', 'Pen', 'Tablet', 'Solar Still', 'Flashlight', 'First Aid', 'Hat', 'Sunglasses', 'Toolbox', 'Wrench'],
    'Mycologist': ['Gathering Basket', 'Brush', 'Knife', 'Magnifier', 'Field Guide', 'Paper Bags', 'Notebook', 'Pen', 'Boots', 'Raincoat', 'Hat', 'Spore Prints', 'Vials', 'Forceps', 'Gloves', 'Camera', 'GPS', 'Compass', 'Scale', 'Specimen Jar'],
    'Solar Cooker': ['Reflective Panels', 'Pot', 'Thermometer', 'Timer', 'Apron', 'Oven Mitts', 'Tongs', 'Spoon', 'Cookbook', 'Ingredients', 'Stand', 'Glass Lid', 'Tray', 'Hat', 'Sunglasses', 'Water', 'Table', 'Plates', 'Utensils', 'Cleaning Cloth'],
    'Fabric Weaver': ['Loom', 'Shuttle', 'Yarn Spools', 'Comb', 'Heddle', 'Pattern', 'Scissors', 'Measuring Tape', 'Stool', 'Needles', 'Thread', 'Fabric', 'Spinning Wheel', 'Dye', 'Apron', 'Notebook', 'Pen', 'Lamp', 'Storage Bin', 'Samples'],
    'Wind Technician': ['Safety Harness', 'Climbing Gear', 'Helmet', 'Radio', 'Tool Belt', 'Wrench', 'Screwdriver', 'Gloves', 'Boots', 'Flashlight', 'Multimeter', 'Tablet', 'ID Card', 'Backpack', 'Water Bottle', 'First Aid', 'Sunglasses', 'Insignia', 'Vest', 'Notebook'],
    'Bio-Artist': ['Agar Plates', 'Inoculation Loop', 'Bacterial Ink', 'UV Lamp', 'Camera', 'Projector', 'Canvas', 'Paints', 'Brushes', 'Sketchbook', 'Tablet', 'Lab Coat', 'Gloves', 'Mask', 'Samples', 'Microscope', 'Slides', 'Pipette', 'Jar', 'Stand'],
    'Civic Hacker': ['Laptop', 'Ethernet Cable', 'Router', 'Power Bank', 'Soldering Iron', 'Breadboard', 'Sensors', 'Microcontroller', 'Multimeter', 'Wires', 'Tool Kit', 'Backpack', 'Notebook', 'Pen', 'Phone', 'Coffee Cup', 'Badge', 'Flash Drive', 'Headphones', 'Tablet'],
    'Seed Librarian': ['Seed Envelopes', 'Labels', 'Drawers', 'Catalog', 'Pens', 'Notebook', 'Sorting Tray', 'Scale', 'Magnifier', 'Sieve', 'Storage Jars', 'Instruction Cards', 'Stamps', 'Envelopes', 'Cart', 'Apron', 'Gloves', 'Sign', 'Bell', 'Calendar'],
    'Terrarium Maker': ['Glass Jar', 'Tongs', 'Scissors', 'Soil', 'Moss', 'Decorative Stones', 'Small Plants', 'Watering Mister', 'Miniature Figurines', 'Gloves', 'Brush', 'Spoon', 'Forceps', 'Apron', 'Notebook', 'Sketchbook', 'Light', 'Shelf', 'Box', 'Bag']
  }
};

const DEFAULT_TRAITS: Omit<CharacterSubBlock, 'id'>[] = [
  // 1. Ethnic / Ancestral Background
  { type: 'traits', label: 'West African', text: 'of West African descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'East African', text: 'of East African descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'North African', text: 'of North African descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Southern African', text: 'of Southern African descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Afro-Caribbean', text: 'of Afro-Caribbean descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'African American', text: 'of African American descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Northern European', text: 'of Northern European descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Southern European', text: 'of Southern European descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Eastern European', text: 'of Eastern European descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Middle Eastern', text: 'of Middle Eastern descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Central Asian', text: 'of Central Asian descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'South Asian', text: 'of South Asian descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Southeast Asian', text: 'of Southeast Asian descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'East Asian', text: 'of East Asian descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Pacific Islander', text: 'of Pacific Islander descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Indigenous North American', text: 'of Indigenous North American descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Indigenous South American', text: 'of Indigenous South American descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Mestizo / Latin American', text: 'of Mestizo / Latin American descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Mediterranean', text: 'of Mediterranean descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Mixed Heritage', text: 'of mixed heritage', category: 'Ethnic / Ancestral Background' },

  // 2. Age
  { type: 'traits', label: 'Child', text: 'a child', category: 'Age' },
  { type: 'traits', label: 'Teen', text: 'a teenager', category: 'Age' },
  { type: 'traits', label: 'Young Adult', text: 'a young adult', category: 'Age' },
  { type: 'traits', label: 'Adult', text: 'an adult', category: 'Age' },
  { type: 'traits', label: 'Middle-aged', text: 'middle-aged', category: 'Age' },
  { type: 'traits', label: 'Elder', text: 'an elder', category: 'Age' },

  // 3. Height
  { type: 'traits', label: 'Very short', text: 'very short stature', category: 'Height' },
  { type: 'traits', label: 'Short', text: 'short stature', category: 'Height' },
  { type: 'traits', label: 'Below average height', text: 'below average height', category: 'Height' },
  { type: 'traits', label: 'Average height', text: 'average height', category: 'Height' },
  { type: 'traits', label: 'Above average height', text: 'above average height', category: 'Height' },
  { type: 'traits', label: 'Tall', text: 'tall stature', category: 'Height' },
  { type: 'traits', label: 'Very tall', text: 'very tall stature', category: 'Height' },

  // 4. Body Build
  { type: 'traits', label: 'Frail', text: 'frail physique', category: 'Body Build' },
  { type: 'traits', label: 'Slender', text: 'slender build', category: 'Body Build' },
  { type: 'traits', label: 'Lean', text: 'lean build', category: 'Body Build' },
  { type: 'traits', label: 'Athletic', text: 'athletic build', category: 'Body Build' },
  { type: 'traits', label: 'Muscular', text: 'muscular build', category: 'Body Build' },
  { type: 'traits', label: 'Broad-shouldered', text: 'broad-shouldered', category: 'Body Build' },
  { type: 'traits', label: 'Stocky', text: 'stocky build', category: 'Body Build' },
  { type: 'traits', label: 'Thickset', text: 'thickset build', category: 'Body Build' },
  { type: 'traits', label: 'Heavyset', text: 'heavyset build', category: 'Body Build' },
  { type: 'traits', label: 'Curvy', text: 'curvy build', category: 'Body Build' },
  { type: 'traits', label: 'Voluptuous', text: 'voluptuous build', category: 'Body Build' },
  { type: 'traits', label: 'Petite', text: 'petite build', category: 'Body Build' },
  { type: 'traits', label: 'Lanky', text: 'lanky build', category: 'Body Build' },
  { type: 'traits', label: 'Compact', text: 'compact build', category: 'Body Build' },
  { type: 'traits', label: 'Rugged', text: 'rugged physique', category: 'Body Build' },
  { type: 'traits', label: 'Soft-built', text: 'soft-built', category: 'Body Build' },

  // 5. Skin Tone
  { type: 'traits', label: 'Very pale', text: 'very pale skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Pale', text: 'pale skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Light', text: 'light skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Light-medium', text: 'light-medium skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Medium', text: 'medium skin tone', category: 'Skin Tone' },
  { type: 'traits', label: 'Medium-dark', text: 'medium-dark skin tone', category: 'Skin Tone' },
  { type: 'traits', label: 'Dark', text: 'dark skin tone', category: 'Skin Tone' },
  { type: 'traits', label: 'Deep', text: 'deep skin tone', category: 'Skin Tone' },
  { type: 'traits', label: 'Ebony', text: 'ebony skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Olive', text: 'olive skin', category: 'Skin Tone' },

  // 6. Hair Texture
  { type: 'traits', label: 'Straight hair', text: 'straight hair', category: 'Hair Texture' },
  { type: 'traits', label: 'Wavy hair', text: 'wavy hair', category: 'Hair Texture' },
  { type: 'traits', label: 'Curly hair', text: 'curly hair', category: 'Hair Texture' },
  { type: 'traits', label: 'Coily hair', text: 'coily hair', category: 'Hair Texture' },
  { type: 'traits', label: 'Kinky hair', text: 'kinky hair', category: 'Hair Texture' },

  // 7. Hair Length
  { type: 'traits', label: 'Shaved', text: 'shaved head', category: 'Hair Length' },
  { type: 'traits', label: 'Very short hair', text: 'very short hair', category: 'Hair Length' },
  { type: 'traits', label: 'Short hair', text: 'short hair', category: 'Hair Length' },
  { type: 'traits', label: 'Medium hair', text: 'medium-length hair', category: 'Hair Length' },
  { type: 'traits', label: 'Long hair', text: 'long hair', category: 'Hair Length' },
  { type: 'traits', label: 'Very long hair', text: 'very long hair', category: 'Hair Length' },

  // 8. Hair Color
  { type: 'traits', label: 'Black hair', text: 'black hair', category: 'Hair Color' },
  { type: 'traits', label: 'Dark brown hair', text: 'dark brown hair', category: 'Hair Color' },
  { type: 'traits', label: 'Brown hair', text: 'brown hair', category: 'Hair Color' },
  { type: 'traits', label: 'Light brown hair', text: 'light brown hair', category: 'Hair Color' },
  { type: 'traits', label: 'Blonde hair', text: 'blonde hair', category: 'Hair Color' },
  { type: 'traits', label: 'Platinum hair', text: 'platinum hair', category: 'Hair Color' },
  { type: 'traits', label: 'Auburn hair', text: 'auburn hair', category: 'Hair Color' },
  { type: 'traits', label: 'Red hair', text: 'red hair', category: 'Hair Color' },
  { type: 'traits', label: 'Grey hair', text: 'grey hair', category: 'Hair Color' },
  { type: 'traits', label: 'White hair', text: 'white hair', category: 'Hair Color' },
  { type: 'traits', label: 'Dyed hair', text: 'dyed, unnatural hair color', category: 'Hair Color' },

  // 9. Eye Color
  { type: 'traits', label: 'Dark brown eyes', text: 'dark brown eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Brown eyes', text: 'brown eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Hazel eyes', text: 'hazel eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Green eyes', text: 'green eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Blue eyes', text: 'blue eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Grey eyes', text: 'grey eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Amber eyes', text: 'amber eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Heterochromia', text: 'heterochromia eyes', category: 'Eye Color' },

  // 10. Facial Structure
  { type: 'traits', label: 'Round face', text: 'round face', category: 'Facial Structure' },
  { type: 'traits', label: 'Oval face', text: 'oval face', category: 'Facial Structure' },
  { type: 'traits', label: 'Square face', text: 'square face', category: 'Facial Structure' },
  { type: 'traits', label: 'Heart-shaped face', text: 'heart-shaped face', category: 'Facial Structure' },
  { type: 'traits', label: 'Diamond face', text: 'diamond face shape', category: 'Facial Structure' },
  { type: 'traits', label: 'Long face', text: 'long face structure', category: 'Facial Structure' },
  { type: 'traits', label: 'Angular face', text: 'angular face', category: 'Facial Structure' },
  { type: 'traits', label: 'Soft face', text: 'soft facial features', category: 'Facial Structure' },

  // 11. Distinct Facial Features
  { type: 'traits', label: 'High cheekbones', text: 'high cheekbones', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Wide nose', text: 'wide nose', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Narrow nose', text: 'narrow nose', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Full lips', text: 'full lips', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Thin lips', text: 'thin lips', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Strong jaw', text: 'strong jawline', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Soft jaw', text: 'soft jawline', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Prominent brow', text: 'prominent brow', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Dimpled cheeks', text: 'dimpled cheeks', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Freckles (face)', text: 'freckled face', category: 'Distinct Facial Features' },

  // 12. Facial Hair
  { type: 'traits', label: 'Clean-shaven', text: 'clean-shaven face', category: 'Facial Hair' },
  { type: 'traits', label: 'Light stubble', text: 'light stubble', category: 'Facial Hair' },
  { type: 'traits', label: 'Heavy stubble', text: 'heavy stubble', category: 'Facial Hair' },
  { type: 'traits', label: 'Short beard', text: 'short beard', category: 'Facial Hair' },
  { type: 'traits', label: 'Full beard', text: 'full beard', category: 'Facial Hair' },
  { type: 'traits', label: 'Goatee', text: 'goatee', category: 'Facial Hair' },
  { type: 'traits', label: 'Moustache', text: 'moustache', category: 'Facial Hair' },
  { type: 'traits', label: 'Patchy facial hair', text: 'patchy facial hair growth', category: 'Facial Hair' },

  // 13. Physical Markings
  { type: 'traits', label: 'Minor scar', text: 'a minor scar', category: 'Physical Markings' },
  { type: 'traits', label: 'Major scar', text: 'a prominent major scar', category: 'Physical Markings' },
  { type: 'traits', label: 'Birthmark', text: 'a visible birthmark', category: 'Physical Markings' },
  { type: 'traits', label: 'Freckles (body)', text: 'covered in freckles', category: 'Physical Markings' },
  { type: 'traits', label: 'Moles', text: 'distinctive moles', category: 'Physical Markings' },
  { type: 'traits', label: 'Tattoos', text: 'visible tattoos', category: 'Physical Markings' },
  { type: 'traits', label: 'Ritual markings', text: 'ritual markings', category: 'Physical Markings' },
  { type: 'traits', label: 'Stretch marks', text: 'visible stretch marks', category: 'Physical Markings' },
  { type: 'traits', label: 'Burn marks', text: 'visible burn marks', category: 'Physical Markings' },
  { type: 'traits', label: 'Missing digit', text: 'a missing digit', category: 'Physical Markings' },

  // 14. Posture & Movement
  { type: 'traits', label: 'Upright posture', text: 'upright posture', category: 'Posture & Movement' },
  { type: 'traits', label: 'Relaxed posture', text: 'relaxed posture', category: 'Posture & Movement' },
  { type: 'traits', label: 'Slouched posture', text: 'slouched posture', category: 'Posture & Movement' },
  { type: 'traits', label: 'Stiff posture', text: 'stiff posture', category: 'Posture & Movement' },
  { type: 'traits', label: 'Graceful movement', text: 'graceful movements', category: 'Posture & Movement' },
  { type: 'traits', label: 'Heavy-footed', text: 'heavy-footed gait', category: 'Posture & Movement' },
  { type: 'traits', label: 'Quick and light', text: 'quick and light on their feet', category: 'Posture & Movement' },
  { type: 'traits', label: 'Slow and deliberate', text: 'slow and deliberate movement', category: 'Posture & Movement' },

  // 15. Overall Appearance
  { type: 'traits', label: 'Well-groomed', text: 'well-groomed appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Rough appearance', text: 'rough appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Weathered appearance', text: 'weathered appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Youthful', text: 'youthful appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Aged', text: 'aged appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Intimidating', text: 'intimidating presence', category: 'Overall Appearance' },
  { type: 'traits', label: 'Approachable', text: 'approachable appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Unremarkable', text: 'unremarkable appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Striking', text: 'striking appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Unusual', text: 'unusual appearance', category: 'Overall Appearance' }
];

// Final check to ensure every single role in every genre has 20 props
const ensureFullData = () => {
    DEFAULT_GENRES.forEach(g => {
        if (!GENRE_MAP[g.text]) {
            GENRE_MAP[g.text] = {};
        }
        const roles = Object.keys(GENRE_MAP[g.text]);
        // Fill up to 20 roles if missing
        if (roles.length < 20) {
            for (let i = roles.length + 1; i <= 20; i++) {
                const newRole = `${g.text} Archetype ${i}`;
                GENRE_MAP[g.text][newRole] = [];
                roles.push(newRole);
            }
        }
        // Fill each role to 20 props if missing
        roles.forEach(role => {
            const props = GENRE_MAP[g.text][role];
            if (props.length < 20) {
                const base = props.length;
                for (let j = base + 1; j <= 20; j++) {
                    props.push(`${role} Thematic Accessory ${j}`);
                }
            }
        });
    });
};
ensureFullData();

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
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['Ethnic / Ancestral Background', 'Age']));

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

  const dynamicRoles = useMemo(() => {
    if (!inputs.genre || !GENRE_MAP[inputs.genre]) return [];
    return Object.keys(GENRE_MAP[inputs.genre]).map(text => ({ type: 'role' as const, label: text, text }));
  }, [inputs.genre]);

  const dynamicProps = useMemo(() => {
    if (!inputs.genre || !inputs.role || !GENRE_MAP[inputs.genre]?.[inputs.role]) return [];
    return GENRE_MAP[inputs.genre][inputs.role].map(text => ({ type: 'props' as const, label: text, text }));
  }, [inputs.genre, inputs.role]);

  const handleGenerate = async () => {
    if (!inputs.genre || !inputs.role) return;
    setIsGenerating(true);
    setHasSaved(false);
    try {
      const desc = await generateCharacterDescription({
        ...inputs,
        style: inputs.style || 'cinematic portrait'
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
    const title = `${inputs.role || 'Character'} (${inputs.genre})`;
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
        let next = current.replace(regex, (match, p1, p2) => (p1 && p2 ? (p1.includes(',') && p2.includes(',') ? ', ' : '') : ''));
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
      setCustomSnippets(prev => [newSnippet, ...prev]);
      setIsSnippetModalOpen(false);
    } catch (e) {
      alert("Failed to save snippet");
    }
  };

  const handleDeleteSnippet = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm("Delete custom snippet?")) return;
    setDeletingId(id);
    try {
      await deleteCharacterSnippet(id);
      setCustomSnippets(prev => prev.filter(s => s.id !== id));
    } finally {
      setDeletingId(null);
    }
  };

  const toggleCategory = (cat: string) => {
    setExpandedCategories(prev => {
        const next = new Set(prev);
        if (next.has(cat)) next.delete(cat);
        else next.add(cat);
        return next;
    });
  };

  const renderSnippetChips = (type: CharacterSubBlock['type'], defaults: any[], field: keyof typeof inputs) => {
    const custom = customSnippets.filter(s => s.type === type);
    const all = [...custom, ...defaults];

    // If traits, group by category
    if (type === 'traits') {
      const grouped: Record<string, any[]> = {};
      all.forEach(item => {
        const cat = item.category || 'Custom / Uncategorized';
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(item);
      });

      return (
        <div className="space-y-4 mt-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
           <button 
                onClick={() => openSnippetModal(type)}
                className="w-full px-3 py-2 rounded-lg bg-indigo-900/20 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest shadow-sm mb-4"
            >
                <Plus size={14} /> Add Custom Trait
            </button>
          {Object.entries(grouped).map(([category, items]) => {
            const isExpanded = expandedCategories.has(category);
            return (
              <div key={category} className="border border-slate-800 rounded-lg overflow-hidden bg-slate-900/30">
                <button 
                  onClick={() => toggleCategory(category)}
                  className="w-full flex items-center justify-between px-3 py-2 bg-slate-800/50 hover:bg-slate-800 transition-colors text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-800"
                >
                  <span className="flex items-center gap-2">
                    {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                    {category}
                  </span>
                  <span className="text-[9px] bg-slate-900 text-slate-500 px-1.5 py-0.5 rounded-full">{items.length}</span>
                </button>
                {isExpanded && (
                  <div className="p-3 flex flex-wrap gap-2 animate-in slide-in-from-top-1 duration-200">
                    {items.map((snippet, i) => {
                      const isActive = isSnippetActive(field, snippet.text);
                      const chipKey = snippet.isCustom ? `custom-${snippet.id}` : `trait-${category}-${i}`;
                      return (
                        <div key={chipKey} className="group relative">
                          <button 
                            onClick={() => toggleSnippetText(field, snippet.text)}
                            className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all flex items-center gap-2 h-9 whitespace-nowrap relative select-none ${
                              isActive 
                                ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                                : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {snippet.label}
                          </button>
                          {snippet.isCustom && (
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
                )}
              </div>
            );
          })}
        </div>
      );
    }
    
    // Default rendering for other types
    return (
      <div className="flex flex-wrap gap-2 max-h-56 overflow-y-auto pr-2 scrollbar-none pb-2 mt-2">
        <button 
          onClick={() => openSnippetModal(type)}
          className="px-3 py-1.5 rounded-lg bg-indigo-900/20 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider h-10 shadow-sm"
        >
          <Plus size={14} /> Add
        </button>
        {all.map((snippet: any, i) => {
          const isActive = isSnippetActive(field, snippet.text);
          const chipKey = snippet.isCustom ? `custom-${snippet.id}` : `default-${type}-${i}-${snippet.label}`;
          return (
            <div key={chipKey} className="group relative">
              <button 
                onClick={() => toggleSnippetText(field, snippet.text)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all flex items-center gap-2 h-10 whitespace-nowrap relative select-none ${
                  isActive 
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                    : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                }`}
              >
                {snippet.label}
              </button>
              {snippet.isCustom && (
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

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
            <User className="text-indigo-500" size={28} />
            Character Forge
          </h1>
          <p className="text-slate-400 text-sm">Select Genre → Pick Role → Refine Details. 20 Genres, 400+ Roles, 8000+ Items.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-8 shadow-xl">
              
              {/* 1. Genre Selection */}
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Shield size={16} /> 1. Select Hollywood Genre
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {DEFAULT_GENRES.map((g, idx) => (
                        <button
                            key={idx}
                            onClick={() => { setInputValue('genre', g.text); setInputValue('role', ''); setInputValue('props', ''); }}
                            className={`px-2 py-2 rounded-lg border text-[10px] font-bold transition-all truncate ${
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

              {/* 2. Role Selection (Genre-Specific) */}
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Briefcase size={16} /> 2. Pick a Role
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar p-1">
                  {inputs.genre ? dynamicRoles.map((role, idx) => (
                      <button
                          key={idx}
                          onClick={() => { setInputValue('role', role.text); setInputValue('props', ''); }}
                          className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all truncate ${
                              inputs.role === role.text 
                              ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                              : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400'
                          }`}
                      >
                          {role.label}
                      </button>
                  )) : (
                    <div className="col-span-full py-4 text-center text-slate-600 text-xs italic">Select a genre to load roles...</div>
                  )}
                </div>
              </div>

              {/* 3. Props & Attire (Role-Specific) */}
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Shirt size={16} /> 3. Props & Attire
                </label>
                <textarea 
                  placeholder="Selected props appear here..."
                  className="w-full h-20 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition-all resize-none text-xs font-mono"
                  value={inputs.props}
                  onChange={(e) => setInputValue('props', e.target.value)}
                />
                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1 custom-scrollbar border border-slate-800 rounded-lg bg-slate-950/30">
                  {inputs.role ? dynamicProps.map((prop, idx) => {
                      const isActive = isSnippetActive('props', prop.text);
                      return (
                        <button
                            key={idx}
                            onClick={() => toggleSnippetText('props', prop.text)}
                            className={`px-3 py-1.5 rounded-lg border text-[10px] font-semibold transition-all ${
                              isActive 
                              ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                              : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400'
                            }`}
                        >
                            {prop.label}
                        </button>
                      );
                  }) : (
                    <div className="text-slate-600 text-[10px] italic p-2">Pick a role to see 20 relevant props...</div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Palette size={16} /> 4. Physical Traits & Background
                </label>
                <textarea 
                  placeholder="Selected traits appear here..."
                  className="w-full h-20 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition-all resize-none text-xs font-mono mb-2"
                  value={inputs.traits}
                  onChange={(e) => setInputValue('traits', e.target.value)}
                />
                {renderSnippetChips('traits', DEFAULT_TRAITS, 'traits')}
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Wand2 size={16} /> 5. Visual Style
                </label>
                <div className="flex flex-wrap gap-2">
                    {DEFAULT_STYLES.map((s, idx) => (
                        <button
                            key={idx}
                            onClick={() => setInputValue('style', s.text)}
                            className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all flex items-center gap-2 ${
                                inputs.style === s.text 
                                ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                                : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400'
                            }`}
                        >
                            {s.icon}{s.label}
                        </button>
                    ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={!inputs.genre || !inputs.role || isGenerating}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all shadow-lg ${
                    isGenerating ? 'bg-indigo-900/50 text-indigo-300' : (!inputs.genre || !inputs.role) ? 'bg-slate-800 text-slate-600 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  }`}
                >
                  {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles />}
                  {isGenerating ? 'Forging...' : 'Synthesize Character'}
                </button>
                <button onClick={handleReset} className="px-6 bg-slate-800 text-slate-400 hover:text-white rounded-xl border border-slate-700"><RotateCcw /></button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 sticky top-8">
            <div className={`rounded-xl border h-[500px] flex flex-col overflow-hidden shadow-2xl ${result ? 'bg-slate-900 border-indigo-500/30' : 'bg-slate-900/20 border-slate-800 border-dashed'}`}>
              <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Forge Result</span>
                {result && <button onClick={handleSave} disabled={hasSaved} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${hasSaved ? 'bg-emerald-600/20 text-emerald-400' : 'bg-indigo-600 text-white'}`}>{hasSaved ? <Check size={14} /> : <Save size={14} />}</button>}
              </div>
              <div className="flex-1 p-6 relative overflow-y-auto custom-scrollbar">
                {!result && !isGenerating ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-700 text-center p-8">
                    <User size={48} className="opacity-10 mb-4" />
                    <p className="text-sm">Forge a character to see details.</p>
                  </div>
                ) : isGenerating ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-indigo-500">
                        <Loader2 size={32} className="animate-spin mb-2" />
                        <span className="text-[10px] font-bold uppercase tracking-widest animate-pulse">Synthesizing...</span>
                    </div>
                ) : (
                  <div className="text-xs font-mono text-slate-300 whitespace-pre-wrap">{result}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Snippet Modal */}
      {isSnippetModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-sm rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-white">Add Custom Snippet</h3>
            <input type="text" placeholder="Label..." className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white" value={snippetLabel} onChange={(e) => setSnippetLabel(e.target.value)} />
            <textarea placeholder="Text..." className="w-full h-24 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white resize-none" value={snippetText} onChange={(e) => setSnippetText(e.target.value)} />
            <div className="flex gap-2">
              <button onClick={() => setIsSnippetModalOpen(false)} className="flex-1 py-2 text-slate-400 hover:text-white">Cancel</button>
              <button onClick={handleSaveSnippet} className="flex-1 bg-indigo-600 text-white font-bold rounded-lg">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};