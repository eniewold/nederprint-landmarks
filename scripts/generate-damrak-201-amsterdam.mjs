// Damrak 201 · Kadepaviljoen
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Losse kiosk op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012252170",
  origin: [121611.78, 487658.48],
  groundHeight: 44.08,
  groundSamplePoints: [[-1.97, -2.35], [-2.47, -1.93], [-2.97, -1.51], [-1.57, 2.79], [-2.28, 1.95], [-3.0, 1.1]],
  groundNapM: 1.09,
  ring: [
    [2.376, 0.246],
    [-0.137, 2.385],
    [-2.377, -0.245],
    [0.141, -2.371],
  ],
  parts: [
    {
      vertices: [
        [-0.074, 2.334, -0.55],
        [2.377, 0.249, -0.55],
        [0.142, -2.369, -0.55],
        [-2.377, -0.243, -0.55],
        [-0.317, 2.175, -0.55],
        [-0.207, 2.091, -0.55],
        [0.142, -2.369, 3.197],
        [2.377, 0.249, 3.197],
        [-0.317, 2.175, 3.165],
        [-2.377, -0.243, 3.165],
        [-0.207, 2.091, 3.166],
        [-0.074, 2.334, 3.166],
      ],
      faces: [
        [5, 1, 2],
        [5, 3, 4],
        [1, 5, 0],
        [3, 5, 2],
        [1, 7, 6],
        [6, 2, 1],
        [8, 4, 3],
        [3, 9, 8],
        [9, 3, 2],
        [2, 6, 9],
        [4, 8, 5],
        [10, 5, 8],
        [11, 0, 5],
        [5, 10, 11],
        [0, 11, 1],
        [7, 1, 11],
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
  const face = wall(i, (i + 1) % 4);
  face.opening(0.87, 1.13, i === 2 ? 0.12 : 0.89, 2.68, 0.33);
  face.opening(face.width - 0.87, 1.14, 0.89, 2.68, 0.29);
  face.cornice(3.19, 0.29);
}
wall(1, 2).band(0.21, 3.16, 0.61, 0.89, 0.31);

await save(
  "damrak-201-amsterdam",
  "Damrak 201 · Kadepaviljoen",
  "Kleine vierkante kiosk naast nummer 199 met een geprofileerde dakrand, terugliggende toegang en gekoppelde vensters.",
  [
    "https://www.straatfoto-amsterdam.nl/d/damrak.htm",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
