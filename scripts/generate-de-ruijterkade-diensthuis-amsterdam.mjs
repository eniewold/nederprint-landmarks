// De Ruijterkade · Diensthuis bij het Havengebouw
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Klein gebouw op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012179690",
  origin: [121475.36, 488313.12],
  groundHeight: 43.75,
  groundSamplePoints: [[4.83, -4.11], [3.72, -4.94], [2.6, -5.78], [5.22, 0.05], [3.35, 2.52], [-1.49, -5.0]],
  groundNapM: 0.76,
  ring: [
    [-0.646, 5.57],
    [-5.189, 2.135],
    [0.635, -5.568],
    [5.19, -2.15],
  ],
  parts: [
    {
      vertices: [
        [5.19, -2.157, -0.55],
        [0.636, -5.575, -0.55],
        [-5.189, 2.128, -0.55],
        [-0.646, 5.563, -0.55],
        [0.636, -5.575, 3.059],
        [5.19, -2.157, 2.795],
        [-0.646, 5.563, 2.921],
        [-5.189, 2.128, 3.185],
      ],
      faces: [
        [3, 1, 2],
        [1, 3, 0],
        [5, 1, 0],
        [1, 5, 4],
        [3, 6, 5],
        [5, 0, 3],
        [4, 2, 1],
        [2, 4, 7],
        [2, 7, 6],
        [6, 3, 2],
        [4, 5, 6],
        [6, 7, 4],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

const front = wall(1, 2);
front.opening(2.11, 1.69, 0.12, 2.63, 0.23);
front.opening(6.13, 3.41, 0.83, 2.62, 0.22);
wall(3, 0).bays(3, [[1.06, 2.55]], 0.52);
for (let i = 0; i < 4; i++) wall(i, (i + 1) % 4).cornice(2.91, 0.2);

await save(
  "de-ruijterkade-diensthuis-amsterdam",
  "De Ruijterkade · Diensthuis bij het Havengebouw",
  "Laag rechthoekig bijgebouw aan de westzijde van het station, met een vlakke dakrand en verdiept aangebrachte toegang.",
  [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_09-10-34_01731/equirectangular/panorama_2000.jpg",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
