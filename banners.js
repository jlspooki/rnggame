const banners = {
  halloween: {
    name: "🎃 Halloween Banner",
    expires: "2025-10-31T23:59:59",
    pool: {
      Common: { name: "Pumpkin Token", bonus: 2, next: "Rare" },
      Rare: { name: "Ghost Charm", bonus: 5, next: "Epic" },
      Epic: { name: "Witch's Wand", bonus: 10, next: "Legendary" },
      Legendary: { name: "Vampire Fang", bonus: 20, next: "Mythic" },
      Mythic: { name: "Necro Crown", bonus: 40, next: null }
    }
  },
  cyber: {
    name: "💾 Cyber Banner",
    expires: "2025-11-15T23:59:59",
    pool: {
      Common: { name: "Circuit Chip", bonus: 3, next: "Rare" },
      Rare: { name: "Neon Blade", bonus: 6, next: "Epic" },
      Epic: { name: "Quantum Core", bonus: 12, next: "Legendary" },
      Legendary: { name: "AI Matrix", bonus: 25, next: "Mythic" },
      Mythic: { name: "Singularity Crown", bonus: 50, next: null }
    }
  },
  default: {
    name: "⭐ Standard Banner",
    expires: "9999-12-31T23:59:59",
    pool: {
      Common: { name: "Rusty Coin", bonus: 1, next: "Rare" },
      Rare: { name: "Silver Token", bonus: 3, next: "Epic" },
      Epic: { name: "Golden Relic", bonus: 7, next: "Legendary" },
      Legendary: { name: "Celestial Core", bonus: 15, next: "Mythic" },
      Mythic: { name: "Eternal Crown", bonus: 30, next: null }
    }
  }
};
