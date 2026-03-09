import { ComplexityOption, NavLink, ServiceOption, WorkItem } from "./types";

export const NAV_LINKS: NavLink[] = [
  { label: "Profile", href: "#about" },
  { label: "Works", href: "#works" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: ServiceOption[] = [
  { id: "prop", label: "Prop Modeling", basePrice: 500 },
  { id: "char", label: "Character Design", basePrice: 1200 },
  { id: "scene", label: "Level & Scene Art", basePrice: 1500 },
  { id: "tex", label: "Texturing Only", basePrice: 800 },
];

export const COMPLEXITY_OPTIONS: Record<string, ComplexityOption> = {
  '1': { value: '1', label: 'Standard', multiplier: 1 },
  '2': { value: '2', label: 'High Detail', multiplier: 1.5 },
  '3': { value: '3', label: 'Cinematic', multiplier: 2.2 },
};

export const WORKS: WorkItem[] = [
  // --- WoW Universe ---
  {
    id: 1,
    title: "Sylvanas Windrunner",
    category: "Character Sculpt / ZBrush",
    image: "https://i.pinimg.com/1200x/e3/3e/26/e33e2693142b736d2b77b272cf778847.jpg",
    span: "large",
    universe: "WoW",
    tab: "FanArt"
  },
  {
    id: 2,
    title: "Illidan Stormrage",
    category: "Character Art / ZBrush",
    // Temporary placeholder. Replace this string with your Pinterest URL when ready.
    image: "https://cdn.jsdelivr.net/gh/TrueFansArt/assets@main/Illidan_ForSite.jpg",
    span: "large",
    universe: "WoW",
    tab: "FanArt"
  },
  {
    id: 3,
    title: "Blood Elf Mage",
    category: "OC Design / Maya",
    image: "https://i.pinimg.com/1200x/0f/02/0d/0f020d07cdcff312343a09e17e88852b.jpg",
    span: "small",
    universe: "WoW",
    tab: "OCs"
  },

  // --- BG3 Universe ---
  {
    id: 4,
    title: "Karlach",
    category: "Character Art",
    image: "https://cdn.jsdelivr.net/gh/TrueFansArt/assets@main/Illidan_ForSite.jpg",
    span: "large",
    universe: "BG3",
    tab: "FanArt"
  },
  {
    id: 5,
    title: "Nautiloid Wreck",
    category: "Level Art / Houdini",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop", 
    span: "large",
    universe: "BG3",
    tab: "FanArt"
  },
   {
    id: 6,
    title: "Tav: Rogue",
    category: "Original Character",
    image: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1000&auto=format&fit=crop",
    span: "small",
    universe: "BG3",
    tab: "OCs"
  },

  // --- D&D Universe (New) ---
  {
    id: 10,
    title: "Vecna's Hand",
    category: "Prop / ZBrush",
    image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1000&auto=format&fit=crop",
    span: "large",
    universe: "D&D",
    tab: "FanArt"
  },
  {
    id: 11,
    title: "Dragonborn Paladin",
    category: "Character Commission",
    image: "https://images.unsplash.com/photo-1598556851364-38411046a8de?q=80&w=1000&auto=format&fit=crop",
    span: "small",
    universe: "D&D",
    tab: "OCs"
  },
  {
    id: 12,
    title: "Mind Flayer Lair",
    category: "Level Art / UE5",
    image: "https://images.unsplash.com/photo-1516410541193-6dbf07915819?q=80&w=1000&auto=format&fit=crop",
    span: "large",
    universe: "D&D",
    tab: "FanArt"
  },

  // --- Adventurers Universe ---
  {
    id: 7,
    title: "Dwarven Smith",
    category: "Concept 3D",
    image: "https://images.unsplash.com/photo-1565373676955-f7294fb89e94?q=80&w=1000&auto=format&fit=crop",
    span: "large",
    universe: "Adventurers",
    tab: "OCs"
  },
  {
    id: 8,
    title: "Lost Temple",
    category: "Scenery / UE5",
    image: "https://images.unsplash.com/photo-1599592456488-82500c25d81b?q=80&w=1000&auto=format&fit=crop",
    span: "large",
    universe: "Adventurers",
    tab: "OCs"
  },
  {
    id: 9,
    title: "Forest Spirit",
    category: "Creature Design",
    image: "https://images.unsplash.com/photo-1484406566174-9da000fda645?q=80&w=1000&auto=format&fit=crop",
    span: "small",
    universe: "Adventurers",
    tab: "OfficialArt" 
  }
];

export const TECH_STACK = [
  "Maya", "ZBrush", "Houdini", "Substance", "Unreal Engine 5"
];