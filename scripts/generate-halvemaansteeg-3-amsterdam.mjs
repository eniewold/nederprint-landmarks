// Halvemaansteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180339",
  origin: [121537.52,486657.74],
  groundHeight: 43.529,
  groundSamplePoints: [[-4.565,-0.439],[-4.498,-1.394],[-4.631,0.517],[-5.612,-0.512]],
  groundNapM: 0.539,
  parts: [
  {
    vertices: [
      [-3.351,1.571,-0.55],
      [3.019,2.286,-0.55],
      [3.409,-1.546,-0.55],
      [-3.084,-2.252,-0.55],
      [-3.209,-0.459,-0.55],
      [3.238,0.134,-0.55],
      [-3.351,1.571,9.876],
      [-3.209,-0.459,12.918],
      [-3.084,-2.252,9.85],
      [3.019,2.286,9.602],
      [3.409,-1.546,9.95],
      [3.238,0.134,12.836],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [8,3,2],
      [2,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,9],
      [11,9,7],
      [8,11,7],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.351,1.566],[-3.085,-2.256]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.88,0.72],[4.96,7.05,0.58],[7.95,10.04,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.68,
    sill: true,
    ledge: 4.4,
    top: {"center":1.92,"width":2.75,"peak":15.44,"eave":10.53,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "halvemaansteeg-3-amsterdam",
  name: "Halvemaansteeg 3 (Amsterdam)",
  description: "Halvemaansteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03443/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003330?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
