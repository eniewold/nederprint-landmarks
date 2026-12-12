// Droogbak 1 · Wachthuisje
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Klein gebouw op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012179621",
  origin: [121477.6, 488127.29],
  groundHeight: 45.13,
  groundSamplePoints: [[2.92, -1.13], [2.4, -1.82], [1.88, -2.52], [2.48, 1.51], [1.64, 2.16], [-0.78, -2.81]],
  groundNapM: 2.14,
  ring: [
    [2.129, 0.07],
    [-0.51, 2.11],
    [-2.111, -0.101],
    [0.51, -2.101],
  ],
  parts: [
    {
      vertices: [
        [1.998, -0.113, -0.55],
        [0.511, -2.106, -0.55],
        [-2.11, -0.107, -0.55],
        [-0.509, 2.104, -0.55],
        [1.992, 0.17, -0.55],
        [1.852, -0.016, -0.55],
        [-2.11, -0.107, 2.913],
        [0.511, -2.106, 2.926],
        [1.992, 0.17, 2.949],
        [-0.509, 2.104, 2.936],
        [1.852, -0.016, 2.947],
        [1.998, -0.113, 2.948],
      ],
      faces: [
        [5, 1, 2],
        [5, 3, 4],
        [1, 5, 0],
        [3, 5, 2],
        [6, 2, 1],
        [1, 7, 6],
        [3, 9, 4],
        [8, 4, 9],
        [6, 3, 2],
        [3, 6, 9],
        [4, 8, 10],
        [10, 5, 4],
        [5, 10, 0],
        [11, 0, 10],
        [0, 11, 7],
        [7, 1, 0],
        [9, 6, 10],
        [10, 8, 9],
        [7, 11, 10],
        [7, 10, 6],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

for (let i = 0; i < 4; i++) {
  const panel = wall(i, (i + 1) % 4);
  panel.opening(panel.width / 2, i === 3 ? 1.18 : panel.width - 0.89, i === 3 ? 0.08 : 1.02, 2.45, 0.19);
  panel.cornice(2.83, 0.17);
}

await save(
  "droogbak-1-kiosk-amsterdam",
  "Droogbak 1 · Wachthuisje",
  "Klein vrijstaand huisje op de hoek bij de rijbaan, met vensterstroken en een plat afgedekt dak.",
  [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02795/equirectangular/panorama_2000.jpg",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
