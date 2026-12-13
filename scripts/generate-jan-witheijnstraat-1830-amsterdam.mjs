// Jan Witheijnstraat 18–30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181663",
  origin: [123372.59,487329.59],
  groundHeight: 44.324,
  groundSamplePoints: [[-5.298,-5.304],[-2.374,-8.217],[-8.223,-2.391],[-6.039,-6.048]],
  groundNapM: 1.334,
  parts: [
  {
    vertices: [
      [10.184,-1.478,-0.55],
      [1.504,-10.164,-0.55],
      [-10.193,1.488,-0.55],
      [-1.501,10.186,-0.55],
      [2.526,-9.14,-0.55],
      [8.171,-3.492,-0.55],
      [-1.501,10.186,11.136],
      [-10.193,1.488,11.137],
      [1.504,-10.164,11.159],
      [10.184,-1.478,11.158],
      [8.171,-3.492,11.158],
      [2.526,-9.14,13.856],
      [2.526,-9.14,11.159],
      [8.171,-3.492,13.857],
      [6.432,-1.672,13.85],
      [6.432,-1.672,11.155],
      [0.617,-7.142,11.155],
      [0.617,-7.142,13.848],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [3,5,2],
      [6,3,2],
      [2,7,6],
      [7,2,1],
      [1,8,7],
      [3,6,0],
      [9,0,6],
      [9,10,0],
      [5,0,10],
      [10,13,12],
      [4,5,10],
      [11,12,13],
      [12,4,10],
      [16,17,15],
      [14,15,17],
      [15,14,10],
      [13,10,14],
      [17,16,12],
      [12,11,17],
      [4,12,8],
      [8,1,4],
      [13,14,17],
      [17,11,13],
      [9,6,15],
      [15,10,9],
      [8,12,16],
      [7,15,6],
      [7,8,16],
      [16,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[10.183,-1.489],[-1.502,10.176]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.59,0.639],[3.78,5.33,0.639],[6.34,7.9,0.639],[8.91,10.46,0.639]],
    depth: 0.41,
    arch: 0,
    crown: 11.1,
    sill: false,
    ledge: 3.11,
  },
  {
    line: [[-10.194,1.478],[1.503,-10.174]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.59,0.639],[3.78,5.34,0.639],[6.35,7.9,0.639],[8.91,10.46,0.639]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-witheijnstraat-1830-amsterdam",
  name: "Jan Witheijnstraat 18–30 (Amsterdam)",
  description: "Jan Witheijnstraat 18–30 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01074/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
