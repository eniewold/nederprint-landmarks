// Damrak 13 · Steigerhuis
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Losse kiosk op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012178820",
  origin: [121696.41, 487730.54],
  groundHeight: 42.94,
  groundSamplePoints: [[4.41, -2.49], [3.87, -3.15], [3.33, -3.81], [3.5, 0.61], [2.31, -0.78], [1.82, -1.45]],
  groundNapM: -0.05,
  ring: [
    [-3.668, 1.272],
    [1.983, -3.328],
    [3.662, -1.265],
    [-1.989, 3.334],
  ],
  parts: [
    {
      vertices: [
        [1.984, -3.325, -0.55],
        [-3.667, 1.274, -0.55],
        [-1.988, 3.337, -0.55],
        [3.662, -1.262, -0.55],
        [1.984, -3.325, 3.132],
        [3.662, -1.262, 3.174],
        [-1.988, 3.337, 3.179],
        [-3.667, 1.274, 3.137],
      ],
      faces: [
        [3, 1, 2],
        [1, 3, 0],
        [3, 5, 4],
        [4, 0, 3],
        [2, 6, 5],
        [5, 3, 2],
        [7, 2, 1],
        [2, 7, 6],
        [4, 1, 0],
        [1, 4, 7],
        [5, 6, 7],
        [7, 4, 5],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

const desk = wall(3, 0);
desk.opening(1.33, 1.52, 1.37, 2.95, 0.28);
desk.band(0.13, 2.52, 1.11, 1.37, 0.23);
for (const i of [0, 2]) {
  const long = wall(i, i + 1);
  long.bays(4, [[1.38, 2.94]], 0.61);
  long.cornice(3.19, 0.19);
  long.cornice(0.76, 0.14);
}
wall(1, 2).opening(1.28, 1.14, 0.83, 2.9, 0.27);

await save(
  "damrak-13-steiger-amsterdam",
  "Damrak 13 · Steigerhuis",
  "Smalle opbouw aan de noordelijke rondvaartsteiger met een loket op de kop, vier glasvakken en een lage dakkraag.",
  [
    "https://www.straatfoto-amsterdam.nl/d/damrak.htm",
    "https://www.stromma.com/nl-nl/amsterdam/klantenservice/ticket-shops-vertreklocaties/damrak/",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
