// Bloemstraat 124 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167947",
  origin: [120415.21,487445.64],
  groundHeight: 43.481,
  groundSamplePoints: [[-3.897,-1.458],[-2.852,-4.316],[-4.941,1.4],[-4.883,-1.819]],
  groundNapM: 0.491,
  parts: [
  {
    vertices: [
      [-4.713,4.712,-0.55],
      [0.589,6.648,-0.55],
      [4.688,-4.699,-0.55],
      [-0.536,-6.72,-0.55],
      [-2.102,5.666,-0.55],
      [2.181,-5.669,-0.55],
      [0.589,6.648,9.143],
      [-2.102,5.666,14.128],
      [4.688,-4.699,9.57],
      [-4.713,4.712,9.484],
      [-0.536,-6.72,9.382],
      [2.181,-5.669,14.249],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [4,7,6],
      [6,1,4],
      [1,6,2],
      [8,2,6],
      [0,9,4],
      [7,4,9],
      [10,0,3],
      [0,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [9,11,7],
      [11,9,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.54,-6.711],[4.684,-4.689]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.78,0.602],[4.86,6.88,0.58],[7.78,9.8,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.44,
    sill: true,
    ledge: 4.3,
    top: {"center":2.8,"width":4.52,"peak":14.05,"eave":10.29,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-124-amsterdam",
  name: "Bloemstraat 124 (Amsterdam)",
  description: "Bloemstraat 124 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00590/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
