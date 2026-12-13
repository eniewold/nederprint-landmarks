// Gravenstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175431",
  origin: [121327.87,487488.67],
  groundHeight: 44.786,
  groundSamplePoints: [[-0.131,3.856],[-1.181,3.786],[0.919,3.926],[-0.201,4.904]],
  groundNapM: 1.796,
  parts: [
  {
    vertices: [
      [-2.139,2.356,-0.55],
      [2.061,2.634,-0.55],
      [2.113,-2.504,-0.55],
      [-2.089,-2.538,-0.55],
      [2.061,2.634,8.616],
      [-2.139,2.356,8.536],
      [2.113,-2.504,8.837],
      [-2.089,-2.538,8.747],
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
    line: [[2.059,2.649],[-2.141,2.369]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.56,0.72],[5.64,7.9,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.54,
    sill: true,
    ledge: 5.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "gravenstraat-5-amsterdam",
  name: "Gravenstraat 5 (Amsterdam)",
  description: "Gravenstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003742?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
