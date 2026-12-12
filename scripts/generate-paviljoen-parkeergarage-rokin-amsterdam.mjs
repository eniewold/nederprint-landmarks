// Paviljoen parkeergarage Rokin. Losse print met --scale 100.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { garage, publish } = await import("./rokin-a-paviljoens.mjs");

await publish({
  slug: "paviljoen-parkeergarage-rokin-amsterdam",
  solid: garage(),
  catalog: {
    name: "Paviljoen parkeergarage Rokin",
    description: "Toegang op de middenstrook van het Rokin tot de parkeergarage en de fietsenstalling. Glazen paviljoen met schuifpui, bovenlichten en zichtbare dakliggers.",
    origin: [121331.97, 487078.75],
    xAxis: [0.143939846, 0.989586439],
    groundSamplePoints: [[-4.5, -2.5], [0.08, -2.5], [4.5, -2.5]],
    groundHeight: 43.55,
    realWorld: { groundNapM: 0.59 },
    sources: [
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand",
      "https://www.benthemcrouwel.com/projects/north-south-metro-line",
      "https://www.benthemcrouwel.com/news/the-rokin-parking-garage-is-now-open",
      "https://cms.benthemcrouwel.com/dynamic/images/Fietsenstalling_en_Parkeergarage_Rokin_2.jpg",
    ],
  },
});
