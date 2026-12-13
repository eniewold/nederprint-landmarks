// Romeinsarmsteeg 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171302",
  origin: [120968.41,487150.89],
  groundHeight: 43.452,
  groundSamplePoints: [[0.531,4.201],[-0.43,4.32],[1.492,4.081],[0.66,5.243]],
  groundNapM: 0.462,
  parts: [
  {
    vertices: [
      [-1.557,3.115,-0.55],
      [2.294,2.688,-0.55],
      [1.557,-3.122,-0.55],
      [-2.286,-2.635,-0.55],
      [0.372,2.901,-0.55],
      [-0.074,-2.915,-0.55],
      [2.294,2.688,11.109],
      [0.372,2.901,14.135],
      [-2.286,-2.635,10.734],
      [-0.074,-2.915,14.09],
      [1.557,-3.122,11.518],
      [-1.557,3.115,11.211],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [1,5,4],
      [3,4,5],
      [4,7,6],
      [6,1,4],
      [8,3,5],
      [5,9,8],
      [1,6,2],
      [10,2,6],
      [8,0,3],
      [0,8,11],
      [10,5,2],
      [5,10,9],
      [0,11,4],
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
    line: [[2.286,2.622],[-1.558,3.1]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.33,0.72],[5.41,7.9,0.58],[8.8,11.29,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.93,
    sill: true,
    ledge: 4.85,
    top: {"center":1.94,"width":2.79,"peak":14.32,"eave":11.78,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "romeinsarmsteeg-9-amsterdam",
  name: "Romeinsarmsteeg 9 (Amsterdam)",
  description: "Romeinsarmsteeg 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01489/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004412?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
