// PROTOTYPE - NOT FOR PRODUCTION
// Question: 자동 공격만 있는 닷지형 뱀서류에서, 대부분의 탄막은 피하고 특정 탄막은 패링해 큰 효과를 내는 것이 재미있는가?
// Date: 2026-12-10
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Parry: the mechanic under test ----
  parry_window: { value: 0.2, min: 0.05, max: 0.6, step: 0.01 },          // seconds the parry is active
  parry_radius: { value: 62, min: 20, max: 160, step: 2 },                // px around the player
  parry_arc: { value: 110, min: 30, max: 360, step: 10 },                 // degrees in front of the player that parry; an item widens it later (360 = all round)
  parry_cooldown: { value: 0.7, min: 0.1, max: 3, step: 0.05 },           // seconds after a miss
  parry_chain_cooldown: { value: 0.12, min: 0, max: 1, step: 0.01 },      // seconds after a hit
  parry_clear_radius: { value: 190, min: 0, max: 500, step: 10 },         // px: red bullets wiped on a parry
  parry_slow_time: { value: 0.3, min: 0, max: 1, step: 0.05 },            // seconds of slow motion on a parry
  parry_slowmo: { value: 0.3, min: 0.05, max: 1, step: 0.05 },            // world speed during slow motion
  counter_speed: { value: 760, min: 200, max: 1600, step: 20 },           // px/s: the reflected shot
  counter_damage: { value: 12, min: 1, max: 40, step: 1 },                // to the shooter
  counter_blast_radius: { value: 130, min: 0, max: 400, step: 10 },       // px around the shooter
  counter_blast_damage: { value: 4, min: 0, max: 20, step: 1 },           // to enemies in the blast
  overdrive_time: { value: 3, min: 0, max: 10, step: 0.25 },              // seconds of fast fire after a parry
  overdrive_fire_mult: { value: 0.4, min: 0.1, max: 1, step: 0.05 },      // fire interval multiplier

  // ---- Player ----
  player_speed: { value: 300, min: 100, max: 600, step: 10 },             // px/s
  player_hp: { value: 5, min: 1, max: 10, step: 1 },                      // hits
  player_hit_radius: { value: 7, min: 2, max: 20, step: 1 },              // px
  invuln_time: { value: 1.2, min: 0, max: 3, step: 0.1 },                 // seconds after a hit
  hurt_clear_radius: { value: 130, min: 0, max: 400, step: 10 },          // px: bullets wiped when hit
  fire_interval: { value: 0.42, min: 0.05, max: 2, step: 0.01 },          // seconds between auto shots
  shot_speed: { value: 560, min: 200, max: 1200, step: 20 },              // px/s
  shot_damage: { value: 1, min: 1, max: 10, step: 1 },

  // ---- The horde's ramp ----
  spawn_start: { value: 2.2, min: 0.3, max: 8, step: 0.1 },               // seconds between spawns at 0:00
  spawn_min: { value: 0.6, min: 0.2, max: 5, step: 0.1 },                 // seconds between spawns after the ramp
  ramp_time: { value: 90, min: 20, max: 600, step: 10 },                 // seconds to reach spawn_min
  max_enemies: { value: 22, min: 1, max: 40, step: 1 },
  bloom_from: { value: 12, min: 0, max: 120, step: 5 },                   // seconds before the Bloom kind arrives

  // ---- Darter: aimed shots, every Nth one parryable ----
  darter_hp: { value: 3, min: 1, max: 20, step: 1 },
  darter_speed: { value: 95, min: 20, max: 300, step: 5 },                // px/s
  darter_fire: { value: 1.3, min: 0.3, max: 5, step: 0.1 },               // seconds between shots
  darter_parry_every: { value: 3, min: 1, max: 8, step: 1 },              // every Nth shot is parryable
  bullet_speed: { value: 235, min: 60, max: 500, step: 5 },               // px/s

  // ---- Bloom: rings of red bullets, dodge only ----
  bloom_hp: { value: 6, min: 1, max: 30, step: 1 },
  bloom_speed: { value: 42, min: 0, max: 200, step: 2 },                  // px/s
  bloom_fire: { value: 2.9, min: 0.5, max: 8, step: 0.1 },                // seconds between rings
  bloom_count: { value: 16, min: 4, max: 40, step: 1 },                   // bullets a ring
  bloom_bullet_speed: { value: 140, min: 40, max: 400, step: 5 },         // px/s

  // ---- Lancer: a telegraphed parryable orb with two red escorts ----
  lancer_hp: { value: 5, min: 1, max: 30, step: 1 },
  lancer_speed: { value: 60, min: 0, max: 200, step: 5 },                 // px/s
  lancer_fire: { value: 2.8, min: 0.8, max: 8, step: 0.1 },               // seconds between orbs
  lancer_charge: { value: 0.7, min: 0.1, max: 2, step: 0.05 },            // seconds of warning glow
  orb_speed: { value: 250, min: 60, max: 600, step: 10 },                 // px/s
  escort_spread: { value: 0.24, min: 0.05, max: 1, step: 0.01 },          // radians either side of the orb

  // ---- Parryable patterns: each asks for a different timing ----
  parry_fast_mult: { value: 1.6, min: 1, max: 3, step: 0.05 },            // Darter's fast yellow shot, times bullet_speed
  wave_amp: { value: 48, min: 0, max: 160, step: 2 },                     // px: how wide the weaving yellow shot swings
  wave_freq: { value: 7, min: 1, max: 20, step: 0.5 },                    // radians/s of the weave
  stall_at: { value: 0.55, min: 0.1, max: 2, step: 0.05 },                // seconds before the feint orb stops
  stall_hold: { value: 0.45, min: 0.1, max: 2, step: 0.05 },              // seconds it hangs before re-aiming
  stall_dash_mult: { value: 1.8, min: 1, max: 4, step: 0.1 },             // its speed after the hang, times orb_speed
  double_gap: { value: 0.28, min: 0.1, max: 1, step: 0.02 },              // seconds between the Lancer's twin orbs
  bloom_parry_count: { value: 2, min: 0, max: 6, step: 1 },               // yellow bullets hidden in each ring; one is aimed at you

  // ---- Weaver: a sweeping stream with one yellow bullet hidden in it ----
  weaver_from: { value: 20, min: 0, max: 180, step: 5 },                  // seconds before the Weaver kind arrives
  weaver_hp: { value: 4, min: 1, max: 30, step: 1 },
  weaver_speed: { value: 80, min: 0, max: 300, step: 5 },                 // px/s
  weaver_fire: { value: 2.6, min: 0.8, max: 8, step: 0.1 },               // seconds between streams
  weaver_burst: { value: 7, min: 2, max: 16, step: 1 },                   // bullets a stream
  weaver_burst_gap: { value: 0.1, min: 0.04, max: 0.5, step: 0.01 },      // seconds between its bullets
  weaver_sweep: { value: 0.9, min: 0, max: 3, step: 0.05 },               // radians the stream sweeps across you
  weaver_bullet_speed: { value: 250, min: 60, max: 600, step: 10 },       // px/s

  // ---- Intruder: the hard kind. Fast, circles you, and throws a yellow boomerang that comes back from behind ----
  intruder_from: { value: 40, min: 0, max: 300, step: 5 },                // seconds before the Intruder kind arrives
  intruder_hp: { value: 10, min: 1, max: 60, step: 1 },
  intruder_speed: { value: 150, min: 20, max: 400, step: 5 },             // px/s
  intruder_fire: { value: 1.7, min: 0.4, max: 6, step: 0.1 },             // seconds between volleys
  intruder_chance: { value: 0.24, min: 0, max: 1, step: 0.02 },           // share of spawns once it has arrived
  boomer_offset: { value: 0.35, min: 0, max: 1.2, step: 0.05 },           // radians off-aim, so it passes beside you
  boomer_out: { value: 1.0, min: 0.3, max: 3, step: 0.05 },               // seconds it flies out before turning
  boomer_hold: { value: 0.15, min: 0, max: 1, step: 0.05 },               // seconds it hangs at the turn
  boomer_return_mult: { value: 1.7, min: 1, max: 4, step: 0.1 },          // its speed coming back, times bullet_speed

  // ---- Boss: the first at boss_first, then one every boss_interval; each is tougher than the last ----
  boss_first: { value: 60, min: 10, max: 900, step: 10 },                 // seconds before the first boss
  boss_warn: { value: 10, min: 0, max: 60, step: 1 },                     // seconds before a boss that the countdown turns red and flashes
  boss_interval: { value: 180, min: 20, max: 900, step: 10 },             // seconds between later bosses (?boss=20 in the address overrides, for testing)
  boss_hp: { value: 140, min: 20, max: 1000, step: 10 },                  // the first boss
  boss_hp_growth: { value: 1.5, min: 1, max: 3, step: 0.1 },              // each later boss, times this
  boss_speed: { value: 40, min: 0, max: 200, step: 5 },                   // px/s
  boss_phase_time: { value: 4.2, min: 2, max: 10, step: 0.2 },            // seconds a pattern lasts
  boss_bullet_speed: { value: 190, min: 60, max: 500, step: 10 },         // px/s
  boss_spiral_gap: { value: 0.09, min: 0.03, max: 0.5, step: 0.01 },      // seconds between spiral bullets
  boss_spiral_parry_every: { value: 7, min: 2, max: 30, step: 1 },        // every Nth spiral bullet is yellow
  boss_wall_count: { value: 36, min: 12, max: 72, step: 2 },              // bullets in its closing ring
  boss_counter_mult: { value: 2, min: 1, max: 10, step: 0.5 },            // a reflected shot's damage to a boss, times this
  boss_spawn_slow: { value: 2, min: 1, max: 6, step: 0.5 },               // ordinary spawns come this much slower while a boss lives
  boss_arc_reward: { value: 20, min: 0, max: 120, step: 5 },              // degrees of parry arc gained for beating one

  // ---- Upgrades: kills and parries fill the bar; each level (and each boss) offers one of three ----
  xp_first: { value: 6, min: 1, max: 50, step: 1 },                       // xp for the first level
  xp_growth: { value: 1.3, min: 1, max: 2.5, step: 0.05 },                // each later level needs this much more
  xp_parry: { value: 2, min: 0, max: 10, step: 1 },                       // xp for a parry (a kill gives 1, an Intruder 3)
  up_max: { value: 5, min: 1, max: 10, step: 1 },                         // levels each upgrade can reach
  up_rate_mult: { value: 0.85, min: 0.5, max: 1, step: 0.01 },            // fire interval, times this a level
  up_multi_spread: { value: 0.16, min: 0.02, max: 0.6, step: 0.01 },      // radians between the extra shots
  up_dmg: { value: 1, min: 1, max: 5, step: 1 },                          // shot damage added a level
  up_counter_radius: { value: 0.3, min: 0, max: 1, step: 0.05 },          // reflected blast radius added a level, as a share
  up_counter_damage: { value: 4, min: 0, max: 20, step: 1 },              // reflected damage added a level
  up_arc: { value: 15, min: 0, max: 60, step: 5 },                        // degrees of parry arc added a level
  // ---- Harder: groups, rushes, faster fire late, and more patterns ----
  pack_chance: { value: 0.45, min: 0, max: 1, step: 0.05 },               // at full ramp, the chance a spawn is a group
  pack_extra: { value: 2, min: 0, max: 6, step: 1 },                      // extra enemies in a group
  rush_every: { value: 45, min: 10, max: 300, step: 5 },                  // seconds between rushes (skipped while a boss lives)
  rush_size: { value: 6, min: 1, max: 20, step: 1 },                      // enemies in a rush, over the usual cap
  heat_fire_rate: { value: 1.4, min: 1, max: 3, step: 0.05 },             // how much faster everyone fires at full ramp
  chain_gap: { value: 0.14, min: 0.05, max: 0.6, step: 0.01 },            // seconds between the Darter's chain shots (red, red, yellow)
  chain_speed_mult: { value: 1.3, min: 1, max: 3, step: 0.05 },           // the chain's speed, times bullet_speed
  bloom_echo_gap: { value: 0.5, min: 0.1, max: 2, step: 0.05 },           // seconds before the Bloom's second, all-red ring
  bloom_echo_speed: { value: 1.3, min: 1, max: 3, step: 0.05 },           // that ring's speed, times bloom_bullet_speed
  home_speed: { value: 230, min: 60, max: 600, step: 10 },                // px/s: the curving orb
  home_turn: { value: 2.4, min: 0, max: 8, step: 0.1 },                   // radians/s it can turn toward you
  home_time: { value: 2.2, min: 0.2, max: 6, step: 0.1 },                 // seconds it keeps turning
  pincer_offset: { value: 1.1, min: 0.2, max: 2.5, step: 0.05 },          // radians off-aim the Lancer's pincer orbs start
  pincer_gap: { value: 0.45, min: 0.05, max: 2, step: 0.05 },             // seconds between the pincer's orbs

  // ---- Pierce effect ----
  pierce_fx_len: { value: 46, min: 0, max: 200, step: 2 },                // px the streak reaches past the pierced enemy
  pierce_fx_sparks: { value: 6, min: 0, max: 30, step: 1 },               // sparks thrown out the far side
  // ---- Quarter view (drawing only; ?view=top shows the flat view) ----
  view_zoom: { value: 0.84, min: 0.4, max: 1.5, step: 0.02 },             // scale of the tilted floor; 0.88 fits the whole floor on screen
  view_tilt: { value: 0.5, min: 0.3, max: 1, step: 0.02 },                // how flat the floor looks: 0.5 is the usual quarter view
  view_shift: { value: 30, min: -100, max: 100, step: 2 },                 // px the floor sits below the middle of the screen
  view_lift: { value: 12, min: 0, max: 60, step: 1 },                     // px the player, bullets and shots float above their shadows
  view_slab: { value: 22, min: 0, max: 80, step: 2 },                     // px thickness of the floor's front edge
  view_wall: { value: 64, min: 0, max: 160, step: 2 },                    // px height of the shop's two far walls
};
