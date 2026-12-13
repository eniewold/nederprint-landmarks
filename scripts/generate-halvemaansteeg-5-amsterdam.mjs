// Halvemaansteeg 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180340",
  origin: [121537.87,486653.75],
  groundHeight: 43.54,
  groundSamplePoints: [[-4.627,-0.421],[-4.704,0.606],[-4.55,-1.449],[-5.674,-0.5]],
  groundNapM: 0.55,
  parts: [
  {
    vertices: [
      [-3.127,-2.37,-0.55],
      [-3.15,-2.296,-0.55],
      [-3.434,1.738,-0.55],
      [3.059,2.444,-0.55],
      [3.486,-1.752,-0.55],
      [-3.3,-0.176,-0.55],
      [3.262,0.449,-0.55],
      [-3.15,-2.296,9.372],
      [-3.127,-2.37,9.254],
      [3.486,-1.752,9.238],
      [-3.3,-0.176,12.74],
      [-3.434,1.738,9.899],
      [3.059,2.444,9.776],
      [3.262,0.449,12.743],
    ],
    faces: [
      [2,6,5],
      [6,2,3],
      [1,4,0],
      [4,5,6],
      [5,4,1],
      [8,1,0],
      [1,8,7],
      [9,0,4],
      [0,9,8],
      [7,5,1],
      [5,7,10],
      [11,2,5],
      [5,10,11],
      [2,11,12],
      [12,3,2],
      [3,12,6],
      [13,6,12],
      [6,13,9],
      [9,4,6],
      [11,10,12],
      [13,12,10],
      [7,13,10],
      [9,7,8],
      [7,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.435,1.734],[-3.127,-2.375]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.56,3.88,0.72],[5.07,7.15,0.58],[8.19,10.26,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.62,
    sill: true,
    ledge: 4.38,
    top: {"center":2.06,"width":3.04,"peak":15.12,"eave":10.47,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "halvemaansteeg-5-amsterdam",
  name: "Halvemaansteeg 5 (Amsterdam)",
  description: "Halvemaansteeg 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03442/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003330?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
