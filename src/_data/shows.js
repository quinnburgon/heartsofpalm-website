// ─── SHOWS ─────────────────────────────────────────────
// To add a show: copy a block, paste it, change the details.
// Order doesn't matter (they sort by date), and shows
// disappear on their own once the date has passed.
//
//   date:    "YYYY-MM-DD"
//   city, venue: text
//   bands:   optional, other bands on the bill
//   tickets: optional, leave it out for door-only shows
//   poster: optional, filename in src/images/posters/
// ────────────────────────────────────────────────────────

export default [
        // ─── DUMMY SHOWS: delete before going live ───
    {
        // Past date: should NOT appear
        date: "2026-11-20",
        city: "Montréal",
        venue: "Should Be Hidden",
        tickets: "https://example.com",
        poster: "BlueDogNov22.jpg",
    },
    {
        // No bands, door only: no "with", no link, no hover
        date: "2027-01-15",
        city: "Toronto",
        venue: "The Garrison",
        poster: "torontotour.png",
    },
    {
        // One band: "with A"
        date: "2027-03-02",
        city: "Ottawa",
        venue: "House of Targ",
        bands: ["Test Band One"],
        tickets: "https://example.com",
        poster: "ottawatour.png",
    },
    {
        // Three bands: "with A, B and C"
        date: "2027-02-10",
        city: "Québec",
        venue: "L'Anti",
        bands: ["First Band", "Second Band", "Third Band"],
        tickets: "https://example.com",
        poster: "CasaJan12.png",
    },
    {
        // Long names: checks wrapping and the dots shrinking
        date: "2027-04-18",
        city: "Saint-Jean-sur-Richelieu",
        venue: "A Very Long Venue Name For Testing Purposes",
        bands: ["An Extremely Long Band Name", "Another Quite Long Band Name"],
        poster: "ptitMay27.jpg",
    },
    {
        // Empty bands list: should behave like no bands
        date: "2027-05-01",
        city: "Hamilton",
        venue: "Mills Hardware",
        bands: [],
        tickets: "https://example.com",
        poster: "hamiltontour.png",
    },
    {
        date: "2026-12-06",
        city: "Montréal",
        venue: "La Sotterenea",
        bands: ["Pascale Pascale", "Ahren Strange"],
        tickets: "https://tickets.venuepilot.com/e/pascale-pascale-hearts-of-palm-ahren-strange-sotterenea-dec-6th-2026-12-06-la-sotterenea-montreal-5d72ac",
        poster: "sottdec6.jpg",
    },
];