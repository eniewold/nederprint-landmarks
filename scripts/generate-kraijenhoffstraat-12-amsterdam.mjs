// Kraijenhoffstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185493",
  origin: [123798.94,486857.99],
  groundHeight: 43.973,
  groundSamplePoints: [[-5.781,4.298],[-4.101,5.964],[-7.461,2.633],[-6.521,5.044]],
  groundNapM: 0.983,
  parts: [
  {
    vertices: [
      [-1.47,6.68,-0.55],
      [-1.158,6.381,-0.55],
      [0.34,7.867,-0.55],
      [6.006,2.171,-0.55],
      [5.911,2.077,-0.55],
      [6.408,1.578,-0.55],
      [-2.117,-5.851,-0.55],
      [-8.191,0.019,-0.55],
      [5.911,2.077,10.198],
      [6.006,2.171,10.199],
      [6.408,1.578,10.197],
      [0.34,7.867,10.21],
      [-1.158,6.381,10.205],
      [-1.47,6.68,10.205],
      [-8.191,0.019,10.182],
      [-2.117,-5.851,10.171],
    ],
    faces: [
      [4,2,3],
      [4,5,6],
      [1,7,0],
      [2,4,1],
      [7,1,6],
      [1,4,6],
      [8,4,3],
      [3,9,8],
      [4,8,10],
      [10,5,4],
      [2,11,9],
      [9,3,2],
      [0,13,12],
      [12,1,0],
      [7,14,0],
      [13,0,14],
      [15,7,6],
      [7,15,14],
      [1,12,2],
      [11,2,12],
      [15,6,5],
      [5,10,15],
      [13,14,12],
      [9,11,8],
      [15,10,8],
      [15,12,14],
      [12,8,11],
      [12,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.471,6.67],[-8.191,0.009]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.45,0.671],[4.58,6.64,0.65],[7.58,9.64,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.15,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "kraijenhoffstraat-12-amsterdam",
  name: "Kraijenhoffstraat 12 (Amsterdam)",
  description: "Kraijenhoffstraat 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00136/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004056?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
