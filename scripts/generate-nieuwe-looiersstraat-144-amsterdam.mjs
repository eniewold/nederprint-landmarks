// Nieuwe Looiersstraat 144 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180063",
  origin: [121505.79,485940.98],
  groundHeight: 43.531,
  groundSamplePoints: [[0.821,4.077],[-0.376,4.327],[2.018,3.827],[1.036,5.105]],
  groundNapM: 0.541,
  parts: [
  {
    vertices: [
      [1.864,-3.208,-0.55],
      [-2.937,-2.265,-0.55],
      [-1.851,3.269,-0.55],
      [2.938,2.268,-0.55],
      [2.433,-0.31,-0.55],
      [-2.358,0.682,-0.55],
      [2.433,-0.31,10.676],
      [2.938,2.268,8.062],
      [-2.358,0.682,10.666],
      [-2.937,-2.265,7.785],
      [-1.851,3.269,8.043],
      [1.864,-3.208,7.842],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [9,1,0],
      [0,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [8,9,6],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.939,2.255],[-1.85,3.256]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.57,0.531],[5.65,7.91,0.531]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.55,
    sill: true,
    ledge: 5.09,
  },
  {
    line: [[-2.936,-2.279],[1.865,-3.221]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.42,0.531],[5.5,7.61,0.531]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-looiersstraat-144-amsterdam",
  name: "Nieuwe Looiersstraat 144 (Amsterdam)",
  description: "Nieuwe Looiersstraat 144 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00921/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003914?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
