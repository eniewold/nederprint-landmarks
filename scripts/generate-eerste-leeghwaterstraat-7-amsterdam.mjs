// Eerste Leeghwaterstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180860",
  origin: [123862.75,486971.98],
  groundHeight: 44.121,
  groundSamplePoints: [[3.08,-3.105],[1.629,-4.542],[4.53,-1.667],[3.819,-3.85]],
  groundNapM: 1.131,
  parts: [
  {
    vertices: [
      [-0.77,-5.019,-0.55],
      [-5.035,-0.727,-0.55],
      [0.74,4.997,-0.55],
      [2.132,3.648,-0.55],
      [5.029,0.731,-0.55],
      [2.215,-2.06,-0.55],
      [-2.058,2.224,-0.55],
      [-0.77,-5.019,13.488],
      [2.215,-2.06,16.411],
      [2.132,3.648,12.464],
      [0.74,4.997,12.478],
      [-2.058,2.224,16.355],
      [5.029,0.731,12.511],
      [-5.035,-0.727,13.44],
    ],
    faces: [
      [6,0,1],
      [3,6,2],
      [5,3,4],
      [0,6,5],
      [3,5,6],
      [7,0,5],
      [5,8,7],
      [2,10,9],
      [9,3,2],
      [6,11,10],
      [10,2,6],
      [3,9,4],
      [12,4,9],
      [13,1,0],
      [0,7,13],
      [12,5,4],
      [5,12,8],
      [1,13,6],
      [11,6,13],
      [10,11,9],
      [12,9,8],
      [8,9,11],
      [7,8,11],
      [11,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.771,-5.021],[5.029,0.729]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.25,0.613],[4.44,6.65,0.613],[7.66,9.86,0.613],[10.87,13.08,0.613]],
    depth: 0.41,
    arch: 0,
    crown: 13.72,
    sill: false,
    ledge: 3.77,
    top: {"center":4.08,"width":7.09,"peak":16.32,"eave":13.57,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.036,-0.729],[-0.771,-5.021]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.26,0.636],[4.45,6.67,0.636],[7.68,9.9,0.636],[10.91,13.14,0.636]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.029,0.729],[0.74,4.996]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.06,0.636],[4.25,6.27,0.636],[7.28,9.3,0.636],[10.31,12.33,0.636]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-leeghwaterstraat-7-amsterdam",
  name: "Eerste Leeghwaterstraat 7 (Amsterdam)",
  description: "Eerste Leeghwaterstraat 7 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track30_Sphere_00033/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002549?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
