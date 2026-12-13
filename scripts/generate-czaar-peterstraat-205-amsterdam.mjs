// Czaar Peterstraat 205 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180815",
  origin: [123959.77,487166.01],
  groundHeight: 43.964,
  groundSamplePoints: [[3.946,-4.062],[3.193,-4.818],[4.7,-3.306],[5.443,-4.047]],
  groundNapM: 0.974,
  parts: [
  {
    vertices: [
      [4.497,-1.595,-0.55],
      [1.484,-4.619,-0.55],
      [-4.18,1.103,-0.55],
      [-2.788,2.498,-0.55],
      [-3.492,3.208,-0.55],
      [-1.868,4.837,-0.55],
      [-0.601,3.556,-0.55],
      [-3.471,0.386,-0.55],
      [1.849,1.08,-0.55],
      [-1.103,-2.006,-0.55],
      [4.497,-1.595,15.318],
      [1.849,1.08,17.23],
      [-3.492,3.208,13.03],
      [-2.788,2.498,13.054],
      [-1.868,4.837,13.032],
      [-4.18,1.103,13.052],
      [-1.103,-2.006,17.305],
      [1.484,-4.619,15.438],
      [-3.471,0.386,15.705],
      [-3.471,0.386,13.076],
      [-0.601,3.556,13.074],
      [-0.601,3.556,15.574],
    ],
    faces: [
      [3,4,5],
      [9,0,1],
      [8,7,3],
      [7,2,3],
      [3,5,6],
      [0,9,8],
      [7,8,9],
      [8,3,6],
      [8,11,10],
      [10,0,8],
      [12,4,3],
      [3,13,12],
      [12,5,4],
      [5,12,14],
      [15,3,2],
      [3,15,13],
      [17,9,1],
      [9,17,16],
      [0,10,1],
      [17,1,10],
      [19,7,9],
      [19,16,18],
      [16,19,9],
      [15,2,7],
      [7,19,15],
      [5,14,6],
      [20,6,14],
      [21,20,19],
      [19,18,21],
      [20,21,11],
      [8,6,20],
      [20,11,8],
      [17,10,16],
      [11,16,10],
      [13,15,19],
      [14,12,13],
      [19,20,13],
      [14,13,20],
      [18,16,11],
      [11,21,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.483,-4.621],[4.497,-1.597]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.38,0.72],[4.46,6.4,0.58],[7.3,9.25,0.58],[10.15,12.09,0.58],[12.99,14.93,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.57,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-205-amsterdam",
  name: "Czaar Peterstraat 205 (Amsterdam)",
  description: "Czaar Peterstraat 205 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_0915_Track26_Sphere_00112/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
