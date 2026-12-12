// Lifthuis metrostation Rokin, noordzijde. Losse print met --scale 100.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { lift, publish } = await import("./rokin-a-paviljoens.mjs");

await publish({
  slug: "lift-metro-rokin-noord-amsterdam",
  solid: lift(1, 4.25, 4.97),
  catalog: {
    name: "Lifthuis metrostation Rokin, noordzijde",
    description: "Glazen lifthuis aan de Damzijde met een naar binnen hellende westwand en een ronde zuil op de zuidelijke sokkel.",
    origin: [121350.85, 487201.34],
    xAxis: [-0.990981667, 0.133997521],
    groundSamplePoints: [[-2.25, -0.85], [-2.25, 0.84], [0, -2.62]],
    groundHeight: 43.62,
    realWorld: { groundNapM: 0.74 },
    sources: [
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand",
      "https://www.benthemcrouwel.com/projects/north-south-metro-line",
      "https://over.gvb.nl/nieuws/een-inkijkje-in-de-stationsingangen/",
      "https://over.gvb.nl/content/uploads/2018/07/stationsingangen-6435-1024x683.jpg",
    ],
  },
});
