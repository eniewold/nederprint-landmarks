// Plantage Kerklaan 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181243",
  origin: [122617.86,486572.14],
  groundHeight: 43.598,
  groundSamplePoints: [[-7.342,4.032],[-7.967,2.948],[-6.717,5.116],[-8.251,4.557]],
  groundNapM: 0.608,
  parts: [
  {
    vertices: [
      [-7.425,1.188,-0.55],
      [-4.924,5.523,-0.55],
      [8.651,-2.294,-0.55],
      [7.401,-4.465,-0.55],
      [4.151,-2.593,-0.55],
      [2.901,-4.76,-0.55],
      [6.569,-1.096,-0.55],
      [4.502,-2.795,-0.55],
      [-4.924,5.523,18.117],
      [-7.425,1.188,18.112],
      [2.901,-4.76,17.387],
      [4.151,-2.593,17.39],
      [4.502,-2.795,17.365],
      [4.502,-2.795,14.648],
      [6.569,-1.096,14.605],
      [6.569,-1.096,17.31],
      [7.401,-4.465,14.55],
      [8.651,-2.294,14.535],
    ],
    faces: [
      [4,1,6],
      [6,2,3],
      [4,5,0],
      [6,3,7],
      [1,4,0],
      [6,7,4],
      [9,1,0],
      [1,9,8],
      [10,0,5],
      [0,10,9],
      [4,11,10],
      [10,5,4],
      [15,13,14],
      [13,15,12],
      [16,7,3],
      [7,16,13],
      [1,8,14],
      [14,6,1],
      [15,14,8],
      [2,17,3],
      [16,3,17],
      [13,4,7],
      [13,12,11],
      [4,13,11],
      [6,14,17],
      [17,2,6],
      [9,10,11],
      [15,8,11],
      [11,12,15],
      [9,11,8],
      [13,16,14],
      [17,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.922,5.525],[-7.423,1.19]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.01,0.544],[5.09,7.49,0.544],[8.39,10.8,0.544],[11.7,14.11,0.544],[15.01,17.42,0.544]],
    depth: 0.41,
    arch: 0.35,
    crown: 18.06,
    sill: true,
    ledge: 4.53,
  },
  {
    line: [[4.153,-2.591],[7.403,-4.463]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.01,0.72],[5.09,7.43,0.58],[8.33,10.66,0.58],[11.56,13.89,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-kerklaan-32-amsterdam",
  name: "Plantage Kerklaan 32 (Amsterdam)",
  description: "Plantage Kerklaan 32 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01539/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004537?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
