// Todays date in MTL
function today() {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto" }).format(new Date());
}

export default function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("src/css");
    eleventyConfig.addPassthroughCopy("src/images");
    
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