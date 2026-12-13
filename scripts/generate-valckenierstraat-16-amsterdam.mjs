// Valckenierstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181084",
  origin: [122467.62,486111.01],
  groundHeight: 43.249,
  groundSamplePoints: [[1.374,-4.132],[2.902,-3.626],[-0.154,-4.638],[1.705,-5.128]],
  groundNapM: 0.259,
  parts: [
  {
    vertices: [
      [4.003,-1.834,-0.55],
      [-2.109,-3.858,-0.55],
      [-4.004,1.834,-0.55],
      [2.106,3.864,-0.55],
      [-2.109,-3.858,2.971],
      [4.003,-1.834,2.978],
      [2.106,3.864,3.005],
      [-4.004,1.834,2.997],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.109,3.86],[-4.0,1.83]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.32,0.662]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.106,-3.862],[4.006,-1.838]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.29,0.662]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-16-amsterdam",
  name: "Valckenierstraat 16 (Amsterdam)",
  description: "Valckenierstraat 16 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02670/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005250?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
