// Nassaukade 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012225420",
  origin: [120482.96,488418.92],
  groundHeight: 43.189,
  groundSamplePoints: [[1.578,-1.371],[2.139,-0.733],[1.018,-2.01]],
  groundNapM: 0.199,
  parts: [
  {
    vertices: [
      [-0.558,-1.757,-0.55],
      [-1.689,-0.787,-0.55],
      [0.553,1.766,-0.55],
      [1.684,0.796,-0.55],
      [-0.558,-1.757,2.911],
      [1.684,0.796,2.865],
      [0.553,1.766,2.912],
      [-1.689,-0.787,2.957],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.557,-1.757],[1.685,0.796]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.21,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-30-amsterdam",
  name: "Nassaukade 30",
  description: "De gevel aan de waterzijde is circa 3,4 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001951/pano_0000_000514/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
