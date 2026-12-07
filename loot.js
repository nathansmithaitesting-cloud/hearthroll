/* Hearthroll loot tables and generator. All text is original to Hearthroll. */
window.HR_LOOT = {
  containers: [
    "A moth-eaten leather purse", "A dented iron strongbox", "A sack tied with a bootlace", "A hollowed-out book",
    "A rotting wooden chest", "A wax-sealed clay jar", "A silk pouch embroidered with bees", "A bundle wrapped in an old cloak",
    "A false bottom in a drawer", "A tin box that smells of pipe smoke", "A dead adventurer's backpack", "A locked music box",
    "A boot with something heavy in the toe", "A sealed scroll case", "A bird's nest woven with copper wire", "A coffer with a broken lock",
    "A barrel marked 'PICKLES'", "A velvet-lined jewelry case", "A satchel stitched shut", "A cracked stone urn"
  ],
  trinkets: [
    "A brass key to no known lock", "A child's wooden horse with one leg", "A glass eye that seems to follow you",
    "A love letter signed only 'M'", "A tarnished locket with two portraits scratched out", "A whistle that makes no sound",
    "A deck of cards with one extra queen", "A pressed blue flower that never wilts", "A tiny painted soldier",
    "A map of a city that doesn't exist", "A spoon bent into a spiral", "A wax seal stamped with an unknown crest",
    "A tooth on a leather cord", "A pocket diary written in mirror script", "A compass that points toward the nearest bakery",
    "A ring of keys, all identical", "A chipped teacup with a tiny crown on it", "A smooth stone that's always warm",
    "A sketch of you, drawn yesterday", "A button made of bone", "A jar of buttons, sorted by color",
    "A bell with no clapper", "A bundle of very old letters, unopened", "A dice set where every face shows a six",
    "A feather that floats a little too slowly", "A hand-drawn wanted poster of a cat", "A ticket for a ship that sank",
    "A small mirror that fogs when someone lies nearby", "A knitted doll with button eyes", "A puzzle box missing one piece",
    "A pouch of seeds labelled 'DO NOT PLANT'", "A silver thimble engraved with a skull"
  ],
  // [name, min cp, max cp]
  valuables: [
    ["Silver hairpin set with garnets", 1000, 3000], ["Gold signet ring", 2000, 5000], ["Polished jade figurine", 1500, 4000],
    ["String of river pearls", 3000, 8000], ["Small ruby, uncut", 5000, 10000], ["Ivory comb carved with vines", 800, 2000],
    ["Silver goblet, slightly dented", 1000, 2500], ["Amber pendant with a trapped beetle", 1200, 3000],
    ["Painted miniature on enamel", 2000, 6000], ["Bolt of fine dyed silk", 1500, 4000], ["Gold-thread embroidered gloves", 800, 2500],
    ["Brass astrolabe", 4000, 9000], ["Moonstone earrings", 2500, 6000], ["Electrum torc", 3000, 7500],
    ["Ornate dagger with an onyx pommel", 2500, 6000], ["Box of rare spices", 600, 2000], ["Bottle of very old brandy", 1000, 5000],
    ["Silver bracelet shaped like a snake", 1500, 3500], ["Lapis lazuli scarab", 1800, 4500], ["Crystal perfume flask, still full", 1200, 3000],
    ["Sapphire chip in a copper setting", 4000, 9000], ["Antique silver-bound prayer book", 2000, 5000],
    ["Set of six gold buttons", 1200, 2400], ["Carved walnut chess set", 1500, 3500], ["Small gold idol of a frog", 5000, 12000],
    ["Platinum toe ring", 3000, 6000], ["Embroidered tapestry fragment", 1000, 3000], ["Opal-studded belt buckle", 4000, 8000],
    ["Silver flute", 2000, 4500], ["Engraved bronze spyglass", 3000, 7000]
  ],
  curios: [
    "A candle that lights itself when someone says 'dark'", "A cup that keeps any drink at the perfect temperature",
    "A quill that writes in whatever color you think of", "A pebble that skips perfectly, every time, then rolls back to you",
    "A pocket watch that runs one minute ahead of disaster", "A hat that always lands right side up",
    "A small sack that is slightly larger on the inside", "A ribbon that ties and unties itself on command",
    "A coin that always lands on the side you didn't call", "A lantern whose light can't be seen by animals",
    "A bottle of ink that dries only when you're finished writing", "A key that unlocks any door, once, then crumbles",
    "A tiny bell that rings when the bearer is lied to", "A comb that leaves hair perfectly neat for a day",
    "A whistle that calls the nearest stray cat", "A blanket that's always dry", "A chalk stick that draws glowing lines",
    "A seashell that whispers the weather tomorrow", "A rope that coils itself neatly after use",
    "A pair of dice that never roll the same number twice in a row", "A spoon that tastes like honey",
    "A mirror that shows the room as it was an hour ago", "A seed that grows into a sapling overnight",
    "A cloak pin that keeps the wearer from slipping on ice", "A book whose last page is always blank, no matter how much you write",
    "A boot polish that makes footsteps silent for an hour", "A jar of fireflies that never die",
    "A clockwork mouse that fetches small objects", "A map that redraws itself to show where you've been",
    "A pair of spectacles that let you read any handwriting"
  ],
  make: function (r, h) {
    var L = window.HR_LOOT;
    var coins = { gp: h.randInt(r, 0, 40), sp: h.randInt(r, 0, 60), cp: h.randInt(r, 0, 90) };
    var v = h.pick(r, L.valuables);
    return {
      container: h.pick(r, L.containers),
      coins: [coins.gp + " gp", coins.sp + " sp", coins.cp + " cp"].join(", "),
      valuable: { name: v[0], price: h.formatPrice(h.randInt(r, v[1], v[2])) },
      trinkets: h.pickN(r, L.trinkets, 2),
      curio: r() < 0.5 ? h.pick(r, L.curios) : null
    };
  }
};
