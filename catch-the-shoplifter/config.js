// PROTOTYPE - NOT FOR PRODUCTION
// Question: 영상이 끊긴 30초~1분 동안, 수상한 손님을 찾아 탭하는 게 "한 판 더"를 부를 만큼 재미있는가?
// Date: 2026-12-10
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  start_muted: { value: 1, min: 0, max: 1, step: 1 }, // 1 = sound off when the game opens (shop floor)

  // ---- Run ----
  lives: { value: 3, min: 1, max: 6, step: 1 },                 // badges; a miss or a wrong tap costs one
  level_time: { value: 20, min: 8, max: 40, step: 1 },          // seconds per level
  first_thief_at: { value: 8, min: 2, max: 20, step: 0.5 },     // s: first thief enters CAM 02
  first_thief_slow: { value: 0.7, min: 0.4, max: 1, step: 0.05 }, // speed multiplier of the very first thief

  // ---- Thief spawning ----
  thief_interval: { value: 6, min: 2, max: 12, step: 0.5 },     // s between thieves at level 1
  thief_interval_mul: { value: 0.8, min: 0.5, max: 1, step: 0.05 }, // per level
  thief_interval_min: { value: 1.6, min: 0.6, max: 4, step: 0.1 },
  thieves_max_base: { value: 1, min: 1, max: 4, step: 1 },      // thieves at once at level 1
  thieves_max_cap: { value: 4, min: 1, max: 8, step: 1 },
  quick_from_level: { value: 2, min: 1, max: 6, step: 1 },      // 날쌘 손 appears from this level
  pro_from_level: { value: 3, min: 1, max: 6, step: 1 },        // 능숙한 도둑 from this level (~40 s)

  // ---- NVR difficulty: 4 channels is the base; 8 and 16 bring thieves sooner and more at once ----
  nvr8_interval_mul: { value: 0.85, min: 0.4, max: 1.2, step: 0.05 },  // x thief_interval on 8 channels
  nvr16_interval_mul: { value: 0.7, min: 0.3, max: 1.2, step: 0.05 },  // x thief_interval on 16 channels
  nvr8_extra_thieves: { value: 1, min: 0, max: 4, step: 1 },           // more thieves at once on 8 channels
  nvr16_extra_thieves: { value: 2, min: 0, max: 6, step: 1 },          // more thieves at once on 16 channels

  // ---- Shoppers (innocent) ----
  shoppers_base: { value: 1, min: 0, max: 4, step: 1 },         // per camera at level 1
  shoppers_per_level: { value: 0.5, min: 0, max: 2, step: 0.25 },
  shoppers_max: { value: 3, min: 1, max: 5, step: 1 },
  shopper_browse: { value: 2.5, min: 0.5, max: 6, step: 0.25 }, // s at a shelf (plus up to 2 s)
  glance_chance: { value: 0.35, min: 0, max: 1, step: 0.05 },   // level 2+: an innocent glances around
  glance_from_level: { value: 2, min: 1, max: 6, step: 1 },

  // ---- Movement ----
  walk_speed: { value: 55, min: 20, max: 140, step: 5 },        // px/s in a camera view
  speed_per_level: { value: 0.12, min: 0, max: 0.4, step: 0.01 }, // walk speed +12% a level

  // ---- Thief behaviour per kind: look (signal) s, steal s, flee speed multiplier ----
  normal_look: { value: 2.2, min: 0.4, max: 4, step: 0.1 },
  normal_steal: { value: 0.6, min: 0.1, max: 2, step: 0.05 },
  normal_flee: { value: 1.0, min: 0.5, max: 3, step: 0.05 },
  quick_look: { value: 1.4, min: 0.3, max: 4, step: 0.1 },
  quick_steal: { value: 0.3, min: 0.1, max: 2, step: 0.05 },
  quick_flee: { value: 2.2, min: 0.5, max: 4, step: 0.05 },
  pro_look: { value: 0.6, min: 0.2, max: 3, step: 0.1 },
  pro_steal: { value: 0.4, min: 0.1, max: 2, step: 0.05 },
  pro_flee: { value: 1.3, min: 0.5, max: 3, step: 0.05 },

  // ---- Scoring ----
  catch_points: { value: 100, min: 10, max: 500, step: 10 },    // caught after the steal (red-handed)
  early_points: { value: 50, min: 0, max: 500, step: 10 },      // caught while still looking around; no combo
  combo_step: { value: 0.25, min: 0, max: 1, step: 0.05 },      // multiplier added per catch in a row
  combo_max: { value: 3, min: 1, max: 6, step: 0.25 },
  hit_pad: { value: 12, min: 0, max: 40, step: 1 },             // px added round a figure for a tap

  // ---- Keyboard crosshair (desktop) ----
  cursor_speed: { value: 900, min: 200, max: 2000, step: 50 },  // px/s
};
