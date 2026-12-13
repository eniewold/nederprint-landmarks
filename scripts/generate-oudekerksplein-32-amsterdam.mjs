// Oudekerksplein 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178481",
  origin: [121673.83,487544.38],
  groundHeight: 44.437,
  groundSamplePoints: [[-2.704,-4.491],[-0.765,-5.375],[-4.643,-3.606],[-3.14,-5.446]],
  groundNapM: 1.447,
  parts: [
  {
    vertices: [
      [-2.235,5.365,-0.55],
      [5.957,1.644,-0.55],
      [2.585,-5.066,-0.55],
      [2.063,-4.977,-0.55],
      [1.766,-4.961,-0.55],
      [1.734,-5.028,-0.55],
      [-2.869,-3.104,-0.55],
      [-6.021,-1.489,-0.55],
      [-2.869,-3.104,12.263],
      [1.734,-5.028,12.274],
      [1.766,-4.961,12.273],
      [-6.021,-1.489,12.255],
      [-2.235,5.365,12.24],
      [2.063,-4.977,12.274],
      [2.585,-5.066,12.275],
      [5.957,1.644,12.259],
    ],
    faces: [
      [3,1,2],
      [4,5,6],
      [6,7,0],
      [4,1,3],
      [1,4,6],
      [1,6,0],
      [8,6,5],
      [5,9,8],
      [4,10,5],
      [9,5,10],
      [11,7,6],
      [6,8,11],
      [12,0,7],
      [7,11,12],
      [13,3,2],
      [2,14,13],
      [10,4,3],
      [3,13,10],
      [1,15,2],
      [14,2,15],
      [0,12,1],
      [15,1,12],
      [13,14,15],
      [8,9,10],
      [12,11,8],
      [13,15,10],
      [8,10,15],
      [12,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.022,-1.493],[1.734,-5.032]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.87,0.631],[4.06,5.89,0.631],[6.9,8.74,0.631],[9.75,11.58,0.631]],
    depth: 0.41,
    arch: 0,
    crown: 12.22,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudekerksplein-32-amsterdam",
  name: "Oudekerksplein 32 (Amsterdam)",
  description: "Oudekerksplein 32 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track12_Sphere_00011/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004771?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
