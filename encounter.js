/* Hearthroll encounter tables and generator. All text is original to Hearthroll. No named monsters: describe foes in plain words and use any stat block you like. */
window.HR_ENC = {
  places: [
    "A rope bridge over a fast, cold river", "A crossroads with a broken signpost", "A burned-out farmhouse at dusk",
    "A narrow mountain pass under loose scree", "A flooded cellar beneath an inn", "A misty bog with a sunken boardwalk",
    "A busy market square on festival day", "An abandoned watchtower on a hill", "A forest clearing ringed by standing stones",
    "A city alley behind a tannery", "A frozen lake under a pale moon", "A ruined chapel with a collapsed roof",
    "A ferry halfway across a wide river", "A quarry pit full of rainwater", "A cave mouth hung with old bones",
    "A road through a field of tall barley", "A shipwreck stranded at low tide", "A rooftop chase across a sleeping town",
    "An old mine junction with three tunnels", "A lantern-lit graveyard after the funeral"
  ],
  foes: [
    "A pack of starving wolves", "Bandits who would rather rob than kill", "A swarm of giant beetles",
    "A lone ogre-sized brute with a grudge", "Cultists mid-ritual", "Restless dead, newly risen",
    "A territorial bear and its cub", "Mercenaries hired to stop anyone passing", "Goblin scavengers",
    "A spider the size of a cart", "Smugglers moving cargo at night", "A troll-like thing under the bridge",
    "Animated armor guarding an old door", "A rival adventuring party", "Toll-collectors with no right to the toll",
    "A shapechanger posing as a traveler", "Feral hounds from a ruined kennel", "Deserters from a nearby army",
    "A hungry drake circling overhead", "A mob stirred up by a loud stranger"
  ],
  sizes: [
    "One, but dangerous", "A few, led by one clever one", "About as many as the party",
    "A small group, with more nearby", "Too many to fight head-on", "A handful, already wounded"
  ],
  wants: [
    "Food, and they'll take it from anyone", "To guard something they don't understand",
    "Revenge on someone the party resembles", "To be left alone, and they're scared", "A toll, a trade or a bribe",
    "To capture someone alive", "To get away with stolen goods", "To protect their young",
    "To finish a job they were paid for", "Shelter from something worse that's coming",
    "A lost item they think the party has", "To prove themselves to their leader"
  ],
  twists: [
    "It starts raining hard halfway through", "A third group arrives and attacks whoever is winning",
    "The ground gives way under one side", "One foe begs to switch sides", "A bystander is caught in the middle",
    "The foes' leader is someone the party has met", "Fire breaks out nearby", "The real threat is watching from hiding",
    "Something valuable will be destroyed if the fight drags on", "Fog rolls in and hides everyone",
    "The foes were sent by someone the party trusts", "A bell rings in the distance, and the foes panic",
    "One of the foes carries a message meant for the party", "Nothing happens: they're just passing by, if no one strikes first"
  ],
  outs: [
    "Offer food or coin", "Scare them off with fire or noise", "Talk to the leader alone", "Trade information for passage",
    "Help them with the worse thing that's coming", "Hand over the item they want, or a fake one",
    "Sneak around while they argue among themselves", "Prove the party isn't who they think",
    "Call on a local who knows them", "Out-wait them: they won't stay past dawn"
  ],
  rewards: [
    "A crumpled map with one place circled", "A purse of coins and a name scrawled inside it",
    "A badge from a guard company that doesn't exist anymore", "A prisoner who knows something useful",
    "Fresh tracks leading somewhere new", "A letter sealed with a noble house's wax", "A key to a nearby building",
    "A grateful bystander who owes the party a favor", "Supplies: rope, rations and a lantern",
    "A strange coin that's warm to the touch", "Rumors of a bigger prize down the road", "Nothing, but a new enemy"
  ],
  moods: ["Tense standoff", "Sudden ambush", "Chance meeting", "Already underway", "Slow, creeping dread", "Chaotic brawl"],
  make: function (r, h) {
    var E = window.HR_ENC;
    return {
      place: h.pick(r, E.places), mood: h.pick(r, E.moods), foe: h.pick(r, E.foes), size: h.pick(r, E.sizes),
      want: h.pick(r, E.wants), twist: h.pick(r, E.twists), out: h.pick(r, E.outs), reward: h.pick(r, E.rewards)
    };
  },
  html: function (d, esc) {
    return '<p class="kind">Encounter</p><h2>' + esc(d.place) + "</h2>" +
      '<p class="vibe">' + esc(d.mood) + "</p>" +
      '<dl class="npc"><dt>Who</dt><dd>' + esc(d.foe) + "</dd>" +
      "<dt>How many</dt><dd>" + esc(d.size) + "</dd>" +
      "<dt>They want</dt><dd>" + esc(d.want) + "</dd>" +
      '<dt>Twist</dt><dd class="secret">' + esc(d.twist) + "</dd>" +
      "<dt>Way out</dt><dd>" + esc(d.out) + "</dd>" +
      "<dt>Aftermath</dt><dd>" + esc(d.reward) + "</dd></dl>" +
      '<p class="seed">Use any stat block that fits your table and party level.</p>';
  },
  text: function (d) {
    return [d.place + " (" + d.mood + ")", "Who: " + d.foe, "How many: " + d.size, "They want: " + d.want,
      "Twist: " + d.twist, "Way out: " + d.out, "Aftermath: " + d.reward].join("\n");
  }
};
