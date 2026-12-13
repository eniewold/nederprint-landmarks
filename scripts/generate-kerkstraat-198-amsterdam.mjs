// Kerkstraat 198 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167565",
  origin: [121167.24,486244.41],
  groundHeight: 44.685,
  groundSamplePoints: [[1.544,6.818],[2.593,6.575],[0.496,7.061],[1.781,7.841]],
  groundNapM: 1.695,
  parts: [
  {
    vertices: [
      [0.845,-5.977,-0.55],
      [-3.312,-5.048,-0.55],
      [-0.857,6.002,-0.55],
      [3.336,5.03,-0.55],
      [1.243,5.515,-0.55],
      [-1.444,-5.465,-0.55],
      [-1.444,-5.465,11.883],
      [0.845,-5.977,8.119],
      [-0.857,6.002,8.368],
      [-3.312,-5.048,8.685],
      [3.336,5.03,8.519],
      [1.243,5.515,11.97],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [7,5,0],
      [5,7,6],
      [8,2,1],
      [1,9,8],
      [9,1,5],
      [5,6,9],
      [3,10,7],
      [7,0,3],
      [4,11,10],
      [10,3,4],
      [2,8,4],
      [11,4,8],
      [6,7,10],
      [10,11,6],
      [11,8,9],
      [9,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.336,5.017],[-0.857,5.989]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.89,0.72],[4.08,5.86,0.65],[6.87,8.66,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.3,
    sill: false,
    ledge: 3.41,
    top: {"center":2.15,"width":3.22,"peak":11.95,"eave":9.15,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.312,-5.061],[0.844,-5.989]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.96,0.72],[4.15,6.0,0.65],[7.01,8.87,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-198-amsterdam",
  name: "Kerkstraat 198 (Amsterdam)",
  description: "Kerkstraat 198 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00336/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
