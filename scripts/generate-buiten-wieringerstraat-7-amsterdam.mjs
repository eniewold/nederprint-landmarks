// Buiten Wieringerstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171142",
  origin: [121347.52,488140.72],
  groundHeight: 44.772,
  groundSamplePoints: [[-2.599,2.022],[-4.599,-0.93],[-0.599,4.975],[-3.469,2.611]],
  groundNapM: 1.782,
  parts: [
  {
    vertices: [
      [-5.447,-4.595,-0.55],
      [0.042,3.532,-0.55],
      [2.52,7.163,-0.55],
      [5.574,4.717,-0.55],
      [-2.644,-7.313,-0.55],
      [-4.101,-5.944,-0.55],
      [-4.015,-5.821,-0.55],
      [4.135,5.869,-0.55],
      [4.135,5.869,16.141],
      [2.52,7.163,13.056],
      [0.042,3.532,13.126],
      [-4.015,-5.821,16.152],
      [-4.101,-5.944,16.152],
      [-5.447,-4.595,13.351],
      [-2.644,-7.313,13.042],
      [5.574,4.717,13.25],
    ],
    faces: [
      [6,4,5],
      [6,0,1],
      [1,2,7],
      [1,4,6],
      [3,1,7],
      [4,1,3],
      [2,9,7],
      [8,7,9],
      [9,2,1],
      [1,10,9],
      [11,6,5],
      [5,12,11],
      [13,0,6],
      [6,11,13],
      [14,5,4],
      [5,14,12],
      [10,1,0],
      [0,13,10],
      [7,8,15],
      [15,3,7],
      [3,15,14],
      [14,4,3],
      [10,8,9],
      [11,10,13],
      [10,11,8],
      [11,12,14],
      [15,8,11],
      [11,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.519,7.17],[-5.482,-4.64]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.8,0.579],[4.88,7.05,0.579],[7.95,10.13,0.579],[11.03,13.21,0.579]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.85,
    sill: false,
    ledge: 4.32,
  },
  {
    line: [[-5.482,-4.64],[-2.644,-7.307]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.9,0.72],[4.98,7.24,0.58],[8.14,10.39,0.58],[11.29,13.54,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-wieringerstraat-7-amsterdam",
  name: "Buiten Wieringerstraat 7 (Amsterdam)",
  description: "Buiten Wieringerstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track16_Sphere_00097/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003038?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
