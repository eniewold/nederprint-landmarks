// Galgenstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176907",
  origin: [120960.49,488765.12],
  groundHeight: 44.366,
  groundSamplePoints: [[0.618,7.127],[-0.422,7.234],[1.658,7.019],[0.726,8.171]],
  groundNapM: 1.376,
  parts: [
  {
    vertices: [
      [-2.582,-5.558,-0.55],
      [-1.602,6.001,-0.55],
      [2.558,5.572,-0.55],
      [1.588,-5.988,-0.55],
      [-1.894,2.06,-0.55],
      [2.23,1.66,-0.55],
      [1.911,-2.14,-0.55],
      [-2.231,-1.677,-0.55],
      [-2.231,-1.677,11.628],
      [-2.582,-5.558,7.726],
      [-1.894,2.06,8.966],
      [1.588,-5.988,7.703],
      [1.911,-2.14,11.57],
      [2.23,1.66,8.866],
      [2.558,5.572,8.63],
      [-1.602,6.001,8.729],
    ],
    faces: [
      [4,1,2],
      [7,6,0],
      [6,3,0],
      [5,4,2],
      [6,7,5],
      [4,5,7],
      [9,7,0],
      [7,9,8],
      [10,4,7],
      [7,8,10],
      [11,0,3],
      [0,11,9],
      [6,12,11],
      [11,3,6],
      [5,13,6],
      [12,6,13],
      [2,14,5],
      [13,5,14],
      [1,15,14],
      [14,2,1],
      [15,1,4],
      [4,10,15],
      [8,9,12],
      [11,12,9],
      [8,12,13],
      [13,10,8],
      [13,14,10],
      [15,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.581,-5.561],[1.589,-5.991]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,2.8,0.72],[3.79,5.21,0.65],[6.42,7.84,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.2,
    sill: false,
    ledge: 3.04,
  },
  {
    line: [[2.559,5.569],[-1.601,5.999]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.67,0.72],[3.86,5.43,0.65],[6.44,8.0,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "galgenstraat-10-amsterdam",
  name: "Galgenstraat 10 (Amsterdam)",
  description: "Galgenstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00708/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003672?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
