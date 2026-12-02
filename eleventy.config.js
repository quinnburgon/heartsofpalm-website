import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

// Todays date in MTL
function today() {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto" }).format(new Date());
}

export default function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("src/css");
    eleventyConfig.addPassthroughCopy("src/images");
    
    eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
        formats: ["avif", "webp", "jpeg"],
        widths: [600, 1200, 2000],
        htmlOptions: {
            imgAttributes: {
                loading: "lazy",
                decoding: "async",
            },
        },
    });
    //Only shows from today onward, soonest first
    eleventyConfig.addFilter("upcoming", (shows) =>
        shows
            .filter((show) => show.date >= today())
            .sort((a, b) => a.date.localeCompare(b.date))
    );

    //YYYY-MM-DD -> MM/DD/YY
    eleventyConfig.addFilter("shortDate", (iso) => {
        const [year, month, day] = iso.split("-");
        return `${month}/${day}/${year.slice(2)}`;
    });

    // Hide releases older than the newest album. Videos always show.
    eleventyConfig.addFilter("featured", (items) => {
        const albumDates = items
            .filter((item) => item.type === "release" && item.kind.toLowerCase() === "album")
            .map((album) => album.date)
            .sort();
        const latestAlbum = albumDates.at(-1);
        if (!latestAlbum) return items;
        return items.filter((item) => item.type !== "release" || item.date >= latestAlbum);
    });

    return {
        dir: { input: "src", output: "_site" },
    };
}