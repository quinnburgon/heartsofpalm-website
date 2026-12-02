// ─── HOME PAGE FEED ────────────────────────────────────
// Items appear on the home page in this order, top to bottom.
// Two kinds:
//   { type: "release", title, cover, link, tracks(optional) }  → album cover linking out
//   { type: "video",   title, youtube }      → embedded YouTube video
//                                              (youtube = the ID from the URL,
//                                               e.g. youtube.com/watch?v=THIS_PART)
// ────────────────────────────────────────────────────────

export default [
  {
    type: "release",
    title: "Chopping Down Trees",
    kind: "album",
    date: "2026-04-03",
    cover: "/images/covers/albumcover.png",
    link: "https://bfan.link/chopping-down-trees",
    tracks: [
        { title: "Shitty Runner", time: "4:37" },
        { title: "Dominoes", time: "4:09" },
        { title: "2001", time: "3:47" },
        { title: "Older Younger Brother", time: "3:56" },
        { title: "Black Cat", time: "4:36" },
        { title: "Westchester Bourne", time: "3:41" },
        { title: "Bad Mood", time: "4:17" },
        { title: "Latin Class, Broken Wrist", time: "6:59" },
        { title: "Honda Odyssey", time: "4:27" },
    ]
  },
  {
    type: "video",
    title: "WB lyric video",
    youtube: "T6YzRAsQBpQ",
  },
  {
    type: "release",
    title: "Bad Mood / Westchester Bourne",
    kind: "single",
    date: "2026-03-13",
    cover: "/images/covers/bmwb-cover.png",
    link: "https://bfan.link/bad-mood-westchester-bourne",
    tracks: [
        { title: "Bad Mood", time: "4:17" },
        { title: "Westchester Bourne", time: "3:41" },
    ]
  },
  {
    type: "release",
    title: "We Love You, Hearts of Palm",
    kind: "ep",
    date: "2024-08-02",
    cover: "/images/weloveHOP2.png",
    link: "https://heartsofpalmband.bandcamp.com/album/we-love-you-hearts-of-palm",
    tracks: [
        { title: "We Love You, Hearts of Palm", time: "0:06" },
        { title: "Dummer", time: "3:51" },
        { title: "May 1st", time: "5:06" },
        { title: "The Bird", time: "4:52" },
        { title: "Summer Here Before", time: "2:48" },
    ]
  },
];