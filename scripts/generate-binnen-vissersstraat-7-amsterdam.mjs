// Binnen Vissersstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171117",
  origin: [121354.28,488078.32],
  groundHeight: 43.867,
  groundSamplePoints: [[-4.49,2.955],[-5.205,1.72],[-3.775,4.191],[-5.399,3.481]],
  groundNapM: 0.877,
  parts: [
  {
    vertices: [
      [-1.891,4.745,-0.55],
      [3.707,0.935,-0.55],
      [3.124,0.058,-0.55],
      [4.512,-0.733,-0.55],
      [3.701,-2.221,-0.55],
      [3.657,-2.302,-0.55],
      [2.355,-4.693,-0.55],
      [-4.752,-0.197,-0.55],
      [-3.34,2.24,-0.55],
      [3.707,0.935,10.316],
      [-1.891,4.745,10.091],
      [3.124,0.058,11.846],
      [-3.34,2.24,14.289],
      [4.512,-0.733,11.713],
      [-4.752,-0.197,9.908],
      [2.355,-4.693,9.796],
      [3.701,-2.221,14.169],
      [3.657,-2.302,14.026],
      [3.656,-2.193,14.17],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [2,5,6],
      [2,7,8],
      [8,0,2],
      [5,2,4],
      [7,2,6],
      [0,10,1],
      [9,1,10],
      [1,9,2],
      [11,2,9],
      [10,0,8],
      [8,12,10],
      [2,11,13],
      [13,3,2],
      [14,8,7],
      [8,14,12],
      [15,7,6],
      [7,15,14],
      [3,13,4],
      [16,4,13],
      [4,16,17],
      [17,5,4],
      [5,17,15],
      [15,6,5],
      [15,12,14],
      [12,15,17],
      [17,16,18],
      [12,17,18],
      [9,10,11],
      [16,13,11],
      [12,18,11],
      [12,11,10],
      [16,11,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.891,4.75],[-4.752,-0.192]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.11,0.611],[4.19,5.67,0.58],[6.57,8.04,0.58],[8.94,10.42,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.78,
    sill: true,
    ledge: 3.35,
    top: {"center":2.86,"width":4.63,"peak":16.0,"eave":10.63,"form":"hals","depth":0.17},
  },
  {
    line: [[2.354,-4.687],[4.512,-0.727]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.1,0.72],[5.18,7.43,0.58],[8.33,10.58,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-vissersstraat-7-amsterdam",
  name: "Binnen Vissersstraat 7 (Amsterdam)",
  description: "Binnen Vissersstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02686/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002943?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
