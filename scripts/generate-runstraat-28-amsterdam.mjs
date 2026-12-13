// Runstraat 28 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173547",
  origin: [120670.47,486907.57],
  groundHeight: 44.359,
  groundSamplePoints: [[-0.286,-4.484],[0.67,-4.544],[-1.243,-4.424],[-0.352,-5.532]],
  groundNapM: 1.369,
  parts: [
  {
    vertices: [
      [-1.71,3.306,-0.55],
      [2.116,3.061,-0.55],
      [1.713,-3.241,-0.55],
      [1.653,-3.311,-0.55],
      [-2.063,-2.988,-0.55],
      [-2.113,-3.001,-0.55],
      [-0.228,-3.148,-0.55],
      [0.422,3.169,-0.55],
      [-2.063,-2.988,9.176],
      [-0.228,-3.148,12.09],
      [-1.71,3.306,8.693],
      [-2.113,-3.001,9.098],
      [1.713,-3.241,9.059],
      [2.116,3.061,9.424],
      [0.422,3.169,12.073],
      [1.653,-3.311,9.141],
    ],
    faces: [
      [6,2,3],
      [0,6,4],
      [4,5,0],
      [2,7,1],
      [7,6,0],
      [2,6,7],
      [8,4,6],
      [6,9,8],
      [10,0,5],
      [5,11,10],
      [11,5,4],
      [4,8,11],
      [1,13,12],
      [12,2,1],
      [7,14,13],
      [13,1,7],
      [2,12,3],
      [15,3,12],
      [15,6,3],
      [6,15,9],
      [0,10,7],
      [14,7,10],
      [8,14,10],
      [10,11,8],
      [14,8,9],
      [12,13,9],
      [9,15,12],
      [14,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.115,-3.016],[1.712,-3.257]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.54,0.72],[4.62,6.47,0.58],[7.37,9.22,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.86,
    sill: true,
    ledge: 4.06,
    top: {"center":1.92,"width":2.75,"peak":12.25,"eave":9.71,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "runstraat-28-amsterdam",
  name: "Runstraat 28 (Amsterdam)",
  description: "Runstraat 28 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03420/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004431?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
