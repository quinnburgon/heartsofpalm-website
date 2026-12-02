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

    return {
        dir: { input: "src", output: "_site" },
    };
}