// Planciusstraat 77 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173219",
  origin: [120769.75,488777.0],
  groundHeight: 44.278,
  groundSamplePoints: [[-5.042,1.006],[-5.599,-0.266],[-4.485,2.278],[-6.004,1.427]],
  groundNapM: 1.288,
  parts: [
  {
    vertices: [
      [-2.69,3.011,-0.55],
      [3.97,2.487,-0.55],
      [3.671,-2.959,-0.55],
      [-4.92,-2.078,-0.55],
      [-3.614,0.903,-0.55],
      [3.834,0.017,-0.55],
      [3.724,-1.988,-0.55],
      [-4.318,-0.704,-0.55],
      [-2.69,3.011,8.999],
      [-3.614,0.903,12.28],
      [3.97,2.487,8.949],
      [3.834,0.017,12.674],
      [-4.92,-2.078,9.582],
      [3.671,-2.959,9.585],
      [-4.318,-0.704,9.763],
      [3.724,-1.988,9.709],
    ],
    faces: [
      [5,0,1],
      [7,2,3],
      [0,5,4],
      [2,7,6],
      [6,4,5],
      [4,6,7],
      [8,0,4],
      [4,9,8],
      [0,8,10],
      [10,1,0],
      [1,10,5],
      [11,5,10],
      [12,3,2],
      [2,13,12],
      [12,7,3],
      [7,12,14],
      [14,4,7],
      [4,14,9],
      [5,11,15],
      [15,6,5],
      [6,15,13],
      [13,2,6],
      [8,9,11],
      [11,10,8],
      [9,15,11],
      [15,9,14],
      [14,12,13],
      [13,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.691,3.009],[-4.92,-2.08]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.45,0.598],[4.53,6.33,0.58],[7.23,9.02,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.66,
    sill: true,
    ledge: 3.97,
    top: {"center":2.78,"width":4.48,"peak":13.72,"eave":9.51,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.92,-2.08],[3.67,-2.961]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.43,0.515],[4.51,6.29,0.515],[7.19,8.97,0.515]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "planciusstraat-77-amsterdam",
  name: "Planciusstraat 77 (Amsterdam)",
  description: "Planciusstraat 77 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00963/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004394?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
