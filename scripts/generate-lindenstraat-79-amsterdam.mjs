// Lindenstraat 79 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169180",
  origin: [120717.2,488054.52],
  groundHeight: 43.662,
  groundSamplePoints: [[2.354,-8.032],[3.406,-7.724],[1.303,-8.34],[2.649,-9.04]],
  groundNapM: 0.672,
  parts: [
  {
    vertices: [
      [4.079,-6.11,-0.55],
      [-0.127,-7.341,-0.55],
      [-4.087,6.184,-0.55],
      [0.151,7.302,-0.55],
      [2.497,-0.709,-0.55],
      [-1.708,-1.943,-0.55],
      [-1.856,6.772,-0.55],
      [-1.708,-1.943,8.068],
      [-1.708,-1.943,2.881],
      [0.529,-1.287,3.002],
      [0.529,-1.287,12.129],
      [-0.127,-7.341,2.791],
      [-4.087,6.184,8.213],
      [4.079,-6.11,3.018],
      [0.151,7.302,8.931],
      [-1.856,6.772,12.229],
      [2.497,-0.709,3.108],
      [2.497,-0.709,8.87],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [7,8,9],
      [9,10,7],
      [11,5,1],
      [5,11,8],
      [8,2,5],
      [8,7,12],
      [2,8,12],
      [11,1,0],
      [0,13,11],
      [6,15,14],
      [14,3,6],
      [2,12,6],
      [15,6,12],
      [17,9,16],
      [9,17,10],
      [3,14,16],
      [16,4,3],
      [17,16,14],
      [4,16,13],
      [13,0,4],
      [10,12,7],
      [12,10,15],
      [15,10,17],
      [17,14,15],
      [8,11,9],
      [16,9,13],
      [13,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.15,7.289],[-4.088,6.173]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.41,3.37,0.72],[4.28,6.1,0.58],[7.0,8.82,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.74,
    sill: true,
    ledge: 4.0,
    top: {"center":2.19,"width":3.3,"peak":13.17,"eave":9.59,"form":"hals","depth":0.17},
  },
  {
    line: [[-0.128,-7.352],[4.078,-6.121]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.17,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindenstraat-79-amsterdam",
  name: "Lindenstraat 79 (Amsterdam)",
  description: "Lindenstraat 79 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00078/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004185?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
