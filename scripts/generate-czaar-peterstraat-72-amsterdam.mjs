// Czaar Peterstraat 72 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185416",
  origin: [123759.23,486926.49],
  groundHeight: 43.93,
  groundSamplePoints: [[-3.94,4.095],[-3.221,4.811],[-4.66,3.379],[-4.681,4.839]],
  groundNapM: 0.94,
  parts: [
  {
    vertices: [
      [-4.427,1.707,-0.55],
      [-1.549,4.572,-0.55],
      [4.089,-1.16,-0.55],
      [2.669,-2.569,-0.55],
      [3.477,-3.39,-0.55],
      [2.015,-4.841,-0.55],
      [-1.59,-1.177,-0.55],
      [1.253,1.724,-0.55],
      [2.719,-2.619,-0.55],
      [1.28,-4.095,-0.55],
      [-4.427,1.707,13.112],
      [-1.59,-1.177,16.9],
      [2.719,-2.619,12.623],
      [2.669,-2.569,12.696],
      [-1.549,4.572,13.091],
      [2.015,-4.841,12.657],
      [3.477,-3.39,12.627],
      [4.089,-1.16,12.633],
      [1.253,1.724,16.83],
      [1.28,-4.095,12.653],
    ],
    faces: [
      [7,0,1],
      [3,7,2],
      [9,8,4],
      [4,5,9],
      [0,7,6],
      [6,7,3],
      [8,9,3],
      [6,3,9],
      [10,0,6],
      [6,11,10],
      [3,13,12],
      [12,8,3],
      [0,10,14],
      [14,1,0],
      [16,5,4],
      [5,16,15],
      [17,3,2],
      [3,17,13],
      [7,18,17],
      [17,2,7],
      [1,14,7],
      [18,7,14],
      [19,9,5],
      [5,15,19],
      [19,6,9],
      [6,19,11],
      [8,12,4],
      [16,4,12],
      [10,11,18],
      [18,14,10],
      [17,18,13],
      [19,12,13],
      [11,13,18],
      [11,19,13],
      [19,15,16],
      [16,12,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.549,4.57],[-4.427,1.706]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.8,3.98,0.72],[4.77,6.89,0.58],[7.55,9.67,0.58],[10.52,12.63,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.55,
    sill: true,
    ledge: 4.22,
    top: {"center":2.03,"width":2.98,"peak":16.71,"eave":13.4,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-72-amsterdam",
  name: "Czaar Peterstraat 72 (Amsterdam)",
  description: "Czaar Peterstraat 72 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00292/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
