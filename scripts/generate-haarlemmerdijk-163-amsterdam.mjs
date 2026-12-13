// Haarlemmerdijk 163 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172832",
  origin: [120774.23,488581.55],
  groundHeight: 45.256,
  groundSamplePoints: [[5.802,5.92],[4.789,6.86],[6.815,4.98],[6.516,6.689]],
  groundNapM: 2.266,
  parts: [
  {
    vertices: [
      [2.859,6.813,-0.55],
      [6.401,3.527,-0.55],
      [6.052,3.13,-0.55],
      [6.667,2.79,-0.55],
      [-0.961,-5.418,-0.55],
      [-3.27,-3.178,-0.55],
      [-6.545,-6.678,-0.55],
      [-8.156,-5.082,-0.55],
      [-8.156,-5.082,3.904],
      [-6.545,-6.678,3.902],
      [-3.27,-3.178,3.897],
      [6.667,2.79,3.88],
      [6.052,3.13,3.881],
      [-0.961,-5.418,3.894],
      [2.859,6.813,3.885],
      [6.401,3.527,3.88],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [5,6,7],
      [5,0,2],
      [2,4,5],
      [0,5,7],
      [9,7,6],
      [7,9,8],
      [5,10,6],
      [9,6,10],
      [2,12,11],
      [11,3,2],
      [3,11,4],
      [13,4,11],
      [14,0,7],
      [7,8,14],
      [13,5,4],
      [5,13,10],
      [1,15,2],
      [12,2,15],
      [0,14,15],
      [15,1,0],
      [13,11,12],
      [8,9,10],
      [15,14,12],
      [10,13,12],
      [8,10,14],
      [10,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.91,3.05],[2.858,6.81]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.2,0.596]],
    depth: 0.41,
    arch: 0,
    crown: 3.84,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerdijk-163-amsterdam",
  name: "Haarlemmerdijk 163 (Amsterdam)",
  description: "Haarlemmerdijk 163 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track12_Sphere_00582/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003780?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
