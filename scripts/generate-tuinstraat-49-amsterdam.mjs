// Tuinstraat 49 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173630",
  origin: [120739.65,487840.94],
  groundHeight: 43.703,
  groundSamplePoints: [[-1.395,3.792],[-2.401,3.45],[-0.389,4.135],[-1.734,4.786]],
  groundNapM: 0.713,
  parts: [
  {
    vertices: [
      [3.076,-1.722,-0.55],
      [-1.185,-3.193,-0.55],
      [-2.969,1.837,-0.55],
      [1.053,3.208,-0.55],
      [-1.058,2.488,-0.55],
      [1.03,-2.428,-0.55],
      [1.053,3.208,7.802],
      [-1.058,2.488,11.398],
      [-2.969,1.837,8.296],
      [-1.185,-3.193,7.916],
      [3.076,-1.722,8.026],
      [1.03,-2.428,11.518],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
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
    line: [[1.052,3.2],[-2.971,1.829]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.79,0.72],[3.98,5.68,0.65],[6.69,8.38,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.02,
    sill: false,
    ledge: 3.31,
    top: {"center":2.13,"width":3.17,"peak":11.52,"eave":8.87,"form":"tuit","depth":0.17},
  },
  {
    line: [[-1.187,-3.201],[3.075,-1.729]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.72,0.72],[3.91,5.53,0.65],[6.54,8.16,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-49-amsterdam",
  name: "Tuinstraat 49 (Amsterdam)",
  description: "Tuinstraat 49 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00931/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
