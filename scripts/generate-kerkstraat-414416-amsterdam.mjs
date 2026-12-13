// Kerkstraat 414–416 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182808",
  origin: [121903.43,486268.91],
  groundHeight: 44.065,
  groundSamplePoints: [[1.054,-3.26],[3.397,-2.558],[-1.289,-3.961],[1.355,-4.266]],
  groundNapM: 1.075,
  parts: [
  {
    vertices: [
      [4.038,3.343,-0.55],
      [5.352,-0.562,-0.55],
      [-4.019,-3.37,-0.55],
      [-5.323,0.64,-0.55],
      [-0.067,2.123,-0.55],
      [4.68,1.433,-0.55],
      [-4.655,-1.414,-0.55],
      [-0.067,2.123,7.467],
      [-5.323,0.64,7.331],
      [4.038,3.343,7.498],
      [-4.655,-1.414,10.1],
      [-4.019,-3.37,7.524],
      [5.352,-0.562,7.442],
      [4.68,1.433,10.08],
    ],
    faces: [
      [4,1,2],
      [6,3,4],
      [4,0,5],
      [4,2,6],
      [1,4,5],
      [3,8,4],
      [7,4,8],
      [4,7,0],
      [9,0,7],
      [8,3,6],
      [6,10,8],
      [12,2,1],
      [2,12,11],
      [5,13,12],
      [12,1,5],
      [11,6,2],
      [6,11,10],
      [0,9,5],
      [13,5,9],
      [7,8,10],
      [13,9,7],
      [7,10,13],
      [13,10,11],
      [11,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.038,3.342],[-5.323,0.639]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.81,4.57,0.576],[5.51,7.49,0.576]],
    depth: 0.41,
    arch: 0,
    crown: 8.0,
    sill: true,
    ledge: 4.81,
    top: {"center":4.87,"width":8.66,"peak":11.56,"eave":7.85,"form":"hals","depth":0.17},
  },
  {
    line: [[-4.019,-3.37],[5.352,-0.563]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.33,0.578],[5.41,7.44,0.578]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-414416-amsterdam",
  name: "Kerkstraat 414–416 (Amsterdam)",
  description: "Kerkstraat 414–416 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01296/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
