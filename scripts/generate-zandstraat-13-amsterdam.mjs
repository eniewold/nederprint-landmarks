// Zandstraat 1–3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171544",
  origin: [121732.03,487053.15],
  groundHeight: 43.764,
  groundSamplePoints: [[-1.865,-4.228],[-4.375,-3.286],[0.645,-5.169],[-2.234,-5.211]],
  groundNapM: 0.774,
  parts: [
  {
    vertices: [
      [-6.272,-0.953,-0.55],
      [-6.341,-0.928,-0.55],
      [-3.749,4.738,-0.55],
      [6.407,1.225,-0.55],
      [3.629,-4.846,-0.55],
      [-6.366,-1.097,-0.55],
      [5.363,-1.057,-0.55],
      [-4.749,2.55,-0.55],
      [6.407,1.225,14.269],
      [-3.749,4.738,14.378],
      [5.363,-1.057,15.992],
      [-4.749,2.55,16.03],
      [-6.366,-1.097,12.183],
      [3.629,-4.846,11.979],
      [-6.272,-0.953,12.345],
      [-6.341,-0.928,12.346],
    ],
    faces: [
      [2,3,6],
      [0,4,5],
      [0,1,7],
      [7,2,6],
      [7,4,0],
      [4,7,6],
      [2,9,8],
      [8,3,2],
      [3,8,6],
      [10,6,8],
      [9,2,7],
      [7,11,9],
      [13,5,4],
      [5,13,12],
      [6,10,13],
      [13,4,6],
      [12,0,5],
      [0,12,14],
      [14,1,0],
      [1,14,15],
      [15,7,1],
      [7,15,11],
      [8,9,10],
      [11,10,9],
      [13,10,11],
      [14,12,13],
      [11,15,14],
      [14,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.411,-1.081],[3.629,-4.846]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.94,0.522],[4.13,6.03,0.522],[7.04,8.94,0.522],[9.95,11.85,0.522]],
    depth: 0.41,
    arch: 0,
    crown: 12.49,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "zandstraat-13-amsterdam",
  name: "Zandstraat 1–3 (Amsterdam)",
  description: "Zandstraat 1–3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1041_Track20_Sphere_00179/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005552?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
