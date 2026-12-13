// Eerste Weteringdwarsstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177367",
  origin: [121002.99,486138.52],
  groundHeight: 43.692,
  groundSamplePoints: [[-1.383,-5.844],[-2.906,-5.471],[0.14,-6.217],[-1.633,-6.864]],
  groundNapM: 0.702,
  parts: [
  {
    vertices: [
      [1.984,-5.284,-0.55],
      [-4.109,-3.793,-0.55],
      [-2.008,5.241,-0.55],
      [4.101,3.827,-0.55],
      [0.995,4.546,-0.55],
      [-1.09,-4.531,-0.55],
      [4.101,3.827,6.904],
      [0.995,4.546,11.685],
      [-4.109,-3.793,6.997],
      [-1.09,-4.531,11.858],
      [1.984,-5.284,7.115],
      [-2.008,5.241,6.863],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.108,-3.787],[1.984,-5.278]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.22,0.651],[5.3,7.21,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.85,
    sill: true,
    ledge: 4.74,
    top: {"center":3.14,"width":5.19,"peak":13.22,"eave":7.7,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-9-amsterdam",
  name: "Eerste Weteringdwarsstraat 9 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00375/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
