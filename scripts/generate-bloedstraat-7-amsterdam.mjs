// Bloedstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171853",
  origin: [121758.76,487347.88],
  groundHeight: 43.626,
  groundSamplePoints: [[3.649,-1.509],[3.192,-2.932],[4.107,-0.087],[4.649,-1.831]],
  groundNapM: 0.636,
  parts: [
  {
    vertices: [
      [1.449,-3.941,-0.55],
      [-3.551,-1.351,-0.55],
      [-1.156,3.817,-0.55],
      [3.279,1.748,-0.55],
      [1.139,2.746,-0.55],
      [-1.043,-2.651,-0.55],
      [1.139,2.746,11.663],
      [-1.156,3.817,8.739],
      [3.279,1.748,8.825],
      [-3.551,-1.351,8.51],
      [-1.043,-2.651,11.763],
      [1.449,-3.941,8.402],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,11],
      [11,0,3],
      [9,2,1],
      [2,9,7],
      [11,5,0],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.551,-1.351],[1.449,-3.941]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.604],[4.02,5.74,0.604],[6.75,8.48,0.604]],
    depth: 0.41,
    arch: 0,
    crown: 9.12,
    sill: false,
    ledge: 3.35,
    top: {"center":2.82,"width":4.55,"peak":11.69,"eave":8.97,"form":"tuit","depth":0.17},
  },
  {
    line: [[1.449,-3.941],[3.279,1.749]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.81,0.631],[4.0,5.72,0.631],[6.73,8.44,0.631]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloedstraat-7-amsterdam",
  name: "Bloedstraat 7 (Amsterdam)",
  description: "Bloedstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02911/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002956?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
