// Laurierstraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173960",
  origin: [120588.62,487282.55],
  groundHeight: 43.83,
  groundSamplePoints: [[-3.067,7.376],[-3.995,6.978],[-2.139,7.773],[-3.481,8.341]],
  groundNapM: 0.84,
  parts: [
  {
    vertices: [
      [-4.391,5.327,-0.55],
      [-0.68,6.916,-0.55],
      [4.389,-5.384,-0.55],
      [0.659,-6.922,-0.55],
      [3.091,-5.919,-0.55],
      [-0.788,-3.413,-0.55],
      [2.871,-1.699,-0.55],
      [2.871,-1.699,9.396],
      [2.871,-1.699,6.948],
      [-0.68,6.916,9.514],
      [1.73,-2.233,9.415],
      [1.73,-2.233,6.945],
      [-0.788,-3.413,3.401],
      [0.659,-6.922,3.484],
      [-4.391,5.327,9.577],
      [-0.788,-3.413,9.457],
      [1.73,-2.233,3.421],
      [3.091,-5.919,3.506],
      [3.091,-5.919,6.907],
      [4.389,-5.384,6.909],
    ],
    faces: [
      [4,3,5],
      [6,0,1],
      [4,6,2],
      [6,4,5],
      [0,6,5],
      [1,9,8],
      [8,6,1],
      [7,8,9],
      [7,11,8],
      [11,7,10],
      [12,5,3],
      [3,13,12],
      [12,0,5],
      [12,15,14],
      [0,12,14],
      [0,14,9],
      [9,1,0],
      [11,12,16],
      [11,10,15],
      [12,11,15],
      [11,16,17],
      [17,18,11],
      [6,8,19],
      [19,2,6],
      [13,3,4],
      [4,17,13],
      [17,4,2],
      [17,19,18],
      [19,17,2],
      [9,14,10],
      [10,7,9],
      [15,10,14],
      [16,12,17],
      [13,17,12],
      [8,11,19],
      [18,19,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.68,6.93],[-4.391,5.34]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.38,0.72],[4.46,6.2,0.58],[7.1,8.84,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.48,
    sill: true,
    ledge: 3.9,
    top: {"center":2.02,"width":2.96,"peak":13.13,"eave":9.33,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "laurierstraat-25-amsterdam",
  name: "Laurierstraat 25 (Amsterdam)",
  description: "Laurierstraat 25 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01495/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004137?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
