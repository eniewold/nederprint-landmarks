// Korte Dijkstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171997",
  origin: [121948.52,487087.6],
  groundHeight: 44.527,
  groundSamplePoints: [[2.649,1.924],[1.952,2.892],[3.347,0.956],[3.501,2.538]],
  groundNapM: 1.537,
  parts: [
  {
    vertices: [
      [-2.894,0.753,-0.55],
      [0.159,3.071,-0.55],
      [2.948,-0.801,-0.55],
      [-0.25,-3.011,-0.55],
      [0.159,3.071,11.51],
      [-2.894,0.753,11.203],
      [2.948,-0.801,11.687],
      [-0.25,-3.011,11.369],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.949,-0.801],[0.159,3.07]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.19,0.517],[5.27,7.61,0.517],[8.51,10.85,0.517]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.49,
    sill: true,
    ledge: 4.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-dijkstraat-14-amsterdam",
  name: "Korte Dijkstraat 14 (Amsterdam)",
  description: "Korte Dijkstraat 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track04_Sphere_00068/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004071?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
