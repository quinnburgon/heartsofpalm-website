// ─── HOME PAGE FEED ────────────────────────────────────
// Items appear on the home page in this order, top to bottom.
// Two kinds:
//   { type: "release", title, cover, link }  → album cover linking out
//   { type: "video",   title, youtube }      → embedded YouTube video
//                                              (youtube = the ID from the URL,
//                                               e.g. youtube.com/watch?v=THIS_PART)
// ────────────────────────────────────────────────────────

export default [
  {
    type: "release",
    title: "Chopping Down Trees",
    cover: "/images/covers/albumcover.png",
    link: "https://bfan.link/chopping-down-trees",
  },
  {
    type: "video",
    title: "WB lyric video",
    youtube: "T6YzRAsQBpQ",
  },
  {
    type: "release",
    title: "Bad Mood / Westchester Bourne",
    cover: "/images/covers/bmwb-cover.png",
    link: "https://bfan.link/bad-mood-westchester-bourne",
  },
  {
    type: "release",
    title: "We Love You, Hearts of Palm",
    cover: "/images/weloveHOP2.png",
    link: "https://heartsofpalmband.bandcamp.com/album/we-love-you-hearts-of-palm",
  },
];