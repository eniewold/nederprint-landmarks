// Zeedijk 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571536",
  origin: [121881.74,487652.9],
  groundHeight: 45.751,
  groundSamplePoints: [[-4.343,-3.724],[-3.761,-4.515],[-4.926,-2.933],[-5.189,-4.346]],
  groundNapM: 2.761,
  parts: [
  {
    vertices: [
      [1.891,4.418,-0.55],
      [4.541,1.464,-0.55],
      [-2.092,-4.503,-0.55],
      [-4.422,-1.338,-0.55],
      [1.325,3.902,-0.55],
      [3.618,0.634,-0.55],
      [3.618,0.634,3.046],
      [4.541,1.464,2.773],
      [-2.092,-4.503,9.253],
      [3.618,0.634,9.267],
      [-4.422,-1.338,9.4],
      [1.891,4.418,2.579],
      [1.325,3.902,2.748],
      [1.325,3.902,9.416],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [6,2,5],
      [6,9,8],
      [2,6,8],
      [8,3,2],
      [3,8,10],
      [0,11,1],
      [7,1,11],
      [4,12,11],
      [11,0,4],
      [3,10,12],
      [12,4,3],
      [13,12,10],
      [12,13,6],
      [9,6,13],
      [7,11,12],
      [12,6,7],
      [10,8,9],
      [9,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.421,-1.341],[-2.091,-4.506]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.87,0.72],[4.06,5.83,0.65],[6.84,8.61,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.25,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-23-amsterdam",
  name: "Zeedijk 23 (Amsterdam)",
  description: "Zeedijk 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00110/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
