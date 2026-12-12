// Lifthuis metrostation Rokin, zuidzijde. Losse print met --scale 100.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { lift, publish } = await import("./rokin-a-paviljoens.mjs");

await publish({
  slug: "lift-metro-rokin-zuid-amsterdam",
  solid: lift(-1, 4.24, 5.08),
  catalog: {
    name: "Lifthuis metrostation Rokin, zuidzijde",
    description: "Glazen lifthuis aan de zijde van het Spui met een naar binnen hellende westwand en een ronde zuil op de noordelijke sokkel.",
    origin: [121311.92, 486959.22],
    xAxis: [0.990981667, -0.133997521],
    groundSamplePoints: [[2.15, -0.9], [2.15, 0.85], [0, -2.52]],
    groundHeight: 43.64,
    realWorld: { groundNapM: 0.72 },
    sources: [
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand",
      "https://www.benthemcrouwel.com/projects/north-south-metro-line",
      "https://over.gvb.nl/nieuws/een-inkijkje-in-de-stationsingangen/",
      "https://over.gvb.nl/content/uploads/2018/07/stationsingangen-6419.jpg",
    ],
  },
});
