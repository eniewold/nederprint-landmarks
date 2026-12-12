// Damrak 16 · Steigerhuis
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Losse kiosk op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012178822",
  origin: [121686.16, 487718.39],
  groundHeight: 42.94,
  groundSamplePoints: [[5.34, -2.99], [4.65, -3.82], [3.97, -4.65], [4.23, 0.44], [3.25, -1.28], [2.57, -2.11]],
  groundNapM: -0.05,
  ring: [
    [2.547, -4.263],
    [4.675, -1.67],
    [-2.553, 4.261],
    [-4.68, 1.669],
  ],
  parts: [
    {
      vertices: [
        [4.675, -1.668, -0.55],
        [2.548, -4.261, -0.55],
        [-4.68, 1.672, -0.55],
        [-2.553, 4.263, -0.55],
        [4.675, -1.668, 3.154],
        [-2.553, 4.263, 3.148],
        [-4.68, 1.672, 3.111],
        [2.548, -4.261, 3.117],
      ],
      faces: [
        [0, 1, 2],
        [2, 3, 0],
        [3, 5, 0],
        [4, 0, 5],
        [6, 3, 2],
        [3, 6, 5],
        [6, 2, 1],
        [1, 7, 6],
        [0, 4, 7],
        [7, 1, 0],
        [5, 6, 4],
        [7, 4, 6],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

for (let i = 0; i < 4; i++) {
  const face = wall(i, (i + 1) % 4);
  const bays = i % 2 ? 5 : 2;
  for (let j = 0; j < bays; j++) {
    const door = (i === 1 && j === 4) || (i === 2 && j === 0);
    face.opening(face.width * (j + 0.5) / bays, 1.15, door ? 0.77 : 1.35, 2.85, 0.25);
  }
  face.cornice(3.17, 0.19);
  face.cornice(0.77, 0.12);
}

await save(
  "damrak-16-steiger-amsterdam",
  "Damrak 16 · Steigerhuis",
  "Langgerekt rondvaartpaviljoen met een brede kopgevel, vijf vensterassen en een doorlopende dakrand.",
  [
    "https://www.straatfoto-amsterdam.nl/d/damrak.htm",
    "https://www.stromma.com/nl-nl/amsterdam/klantenservice/ticket-shops-vertreklocaties/damrak/",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
