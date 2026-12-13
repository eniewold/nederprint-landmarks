// Binnen Vissersstraat 15–17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179142",
  origin: [121356.15,488061.11],
  groundHeight: 43.811,
  groundSamplePoints: [[3.647,-1.523],[4.499,-0.143],[2.795,-2.903],[4.54,-2.075]],
  groundNapM: 0.821,
  parts: [
  {
    vertices: [
      [0.794,-3.579,-0.55],
      [-3.861,-1.266,-0.55],
      [-2.601,0.906,-0.55],
      [-1.16,3.53,-0.55],
      [2.455,1.394,-0.55],
      [3.169,2.552,-0.55],
      [4.203,1.941,-0.55],
      [1.579,1.912,-0.55],
      [-0.996,-2.69,-0.55],
      [2.455,1.394,10.275],
      [1.579,1.912,11.535],
      [3.169,2.552,10.207],
      [4.203,1.941,8.721],
      [-3.861,-1.266,7.258],
      [-0.996,-2.69,11.519],
      [-2.601,0.906,7.318],
      [-1.16,3.53,7.294],
      [0.794,-3.579,9.048],
    ],
    faces: [
      [4,5,6],
      [4,0,8],
      [8,1,2],
      [2,3,7],
      [0,4,6],
      [8,2,7],
      [7,4,8],
      [7,10,9],
      [9,4,7],
      [11,5,4],
      [4,9,11],
      [5,11,12],
      [12,6,5],
      [13,1,8],
      [8,14,13],
      [13,2,1],
      [2,13,15],
      [3,16,7],
      [10,7,16],
      [6,12,0],
      [17,0,12],
      [16,3,2],
      [2,15,16],
      [17,8,0],
      [8,17,14],
      [10,13,14],
      [15,10,16],
      [13,10,15],
      [9,10,14],
      [12,11,9],
      [14,17,9],
      [12,9,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.794,-3.573],[4.203,1.946]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.92,0.665],[4.11,5.93,0.65],[6.94,8.76,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.4,
    sill: false,
    ledge: 3.44,
  },
  {
    line: [[-1.161,3.536],[-3.862,-1.261]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.43,0.594],[3.62,4.95,0.594],[5.96,7.29,0.594]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-vissersstraat-1517-amsterdam",
  name: "Binnen Vissersstraat 15–17 (Amsterdam)",
  description: "Binnen Vissersstraat 15–17 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002943?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
