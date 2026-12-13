// Bloemstraat 65 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169085",
  origin: [120496.47,487454.14],
  groundHeight: 43.576,
  groundSamplePoints: [[2.245,-6.205],[3.244,-5.843],[1.245,-6.566],[2.602,-7.192]],
  groundNapM: 0.586,
  parts: [
  {
    vertices: [
      [3.788,-4.221,-0.55],
      [-0.21,-5.668,-0.55],
      [-3.727,4.308,-0.55],
      [0.115,5.694,-0.55],
      [-1.652,5.057,-0.55],
      [2.024,-4.861,-0.55],
      [0.115,5.694,9.04],
      [-1.652,5.057,12.415],
      [-3.727,4.308,8.834],
      [-0.21,-5.668,8.498],
      [3.788,-4.221,8.986],
      [2.024,-4.861,12.355],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,10],
      [10,0,3],
      [9,1,5],
      [5,11,9],
      [10,5,0],
      [5,10,11],
      [8,11,7],
      [11,8,9],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.112,5.704],[-3.731,4.318]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.57,0.72],[4.65,6.52,0.58],[7.42,9.3,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.94,
    sill: true,
    ledge: 4.09,
    top: {"center":2.04,"width":3.01,"peak":13.28,"eave":9.79,"form":"hals","depth":0.17},
  },
  {
    line: [[-0.214,-5.658],[3.785,-4.212]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.54,0.72],[4.62,6.48,0.58],[7.38,9.23,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-65-amsterdam",
  name: "Bloemstraat 65 (Amsterdam)",
  description: "Bloemstraat 65 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00880/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
