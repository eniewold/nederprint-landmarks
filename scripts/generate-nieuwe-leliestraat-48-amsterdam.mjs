// Nieuwe Leliestraat 48 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168751",
  origin: [120595.29,487649.81],
  groundHeight: 43.978,
  groundSamplePoints: [[-2.624,7.365],[-3.601,7.02],[-1.647,7.711],[-2.974,8.355]],
  groundNapM: 0.988,
  parts: [
  {
    vertices: [
      [0.282,-6.8,-0.55],
      [-4.127,5.41,-0.55],
      [-0.218,6.791,-0.55],
      [3.837,-4.689,-0.55],
      [2.343,-6.072,-0.55],
      [-4.127,5.41,10.76],
      [0.282,-6.8,10.851],
      [2.343,-6.072,10.849],
      [3.837,-4.689,10.84],
      [-0.218,6.791,10.754],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [5,1,0],
      [0,6,5],
      [7,0,4],
      [0,7,6],
      [8,4,3],
      [4,8,7],
      [1,5,9],
      [9,2,1],
      [2,9,3],
      [8,3,9],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.28,-6.807],[4.104,-5.456]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.39,0.72],[4.58,6.87,0.65],[7.88,10.17,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.81,
    sill: false,
    ledge: 3.91,
  },
  {
    line: [[-0.22,6.783],[-4.129,5.402]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.36,0.72],[4.55,6.81,0.65],[7.82,10.08,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-48-amsterdam",
  name: "Nieuwe Leliestraat 48 (Amsterdam)",
  description: "Nieuwe Leliestraat 48 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00059/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
