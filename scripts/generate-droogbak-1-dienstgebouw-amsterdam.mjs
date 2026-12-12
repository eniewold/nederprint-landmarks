// Droogbak 1 · Dienstgebouw
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Klein gebouw op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012179687",
  origin: [121458.99, 488197.55],
  groundHeight: 45.27,
  groundSamplePoints: [[7.66, -3.55], [7.14, -4.46], [6.63, -5.37], [2.27, -4.98], [1.56, 2.53], [-1.58, -2.51]],
  groundNapM: 2.28,
  ring: [
    [-6.876, 2.468],
    [5.164, -5.222],
    [6.774, -2.371],
    [-5.104, 5.159],
  ],
  parts: [
    {
      vertices: [
        [5.123, -4.954, -0.55],
        [5.013, -5.132, -0.55],
        [-6.875, 2.461, -0.55],
        [-5.104, 5.152, -0.55],
        [6.774, -2.378, -0.55],
        [5.267, -5.046, -0.55],
        [6.774, -2.378, 3.37],
        [-5.104, 5.152, 3.377],
        [5.013, -5.132, 3.398],
        [5.123, -4.954, 3.396],
        [-6.875, 2.461, 3.405],
        [5.267, -5.046, 3.396],
      ],
      faces: [
        [0, 1, 2],
        [0, 3, 4],
        [4, 5, 0],
        [3, 0, 2],
        [3, 7, 6],
        [6, 4, 3],
        [0, 9, 1],
        [8, 1, 9],
        [8, 2, 1],
        [2, 8, 10],
        [7, 3, 2],
        [2, 10, 7],
        [9, 0, 5],
        [5, 11, 9],
        [4, 6, 5],
        [11, 5, 6],
        [10, 8, 9],
        [6, 7, 9],
        [9, 11, 6],
        [10, 9, 7],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

for (const front of [wall(0, 1), wall(2, 3)]) {
  front.cornice(3.21, 0.21);
  for (let j = 0; j < 5; j++) front.opening((j + 0.5) * front.width / 5, 1.94, 0.12, 2.67, 0.15);
}
wall(1, 2).opening(1.58, 1.28, 0.08, 2.49, 0.2);

await save(
  "droogbak-1-dienstgebouw-amsterdam",
  "Droogbak 1 · Dienstgebouw",
  "Het langgerekte bijgebouw langs het spoor heeft een vlak dak met een lage lijst. De lange zijde is geleed met smalle, verdiepte deurpanelen.",
  [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02246/equirectangular/panorama_2000.jpg",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
