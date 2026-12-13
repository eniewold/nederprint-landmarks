// Tuinstraat 33 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169446",
  origin: [120764.39,487845.28],
  groundHeight: 43.805,
  groundSamplePoints: [[-3.729,-0.2],[-2.723,-2.681],[-4.735,2.281],[-4.702,-0.595]],
  groundNapM: 0.815,
  parts: [
  {
    vertices: [
      [-4.49,5.276,-0.55],
      [-0.62,6.607,-0.55],
      [4.714,-6.535,-0.55],
      [2.604,-7.392,-0.55],
      [1.215,-3.966,-0.55],
      [-0.464,-4.647,-0.55],
      [3.431,-3.375,-0.55],
      [1.606,-4.931,-0.55],
      [-0.62,6.607,8.392],
      [-4.49,5.276,8.44],
      [-0.464,-4.647,8.35],
      [1.215,-3.966,8.329],
      [2.604,-7.392,2.839],
      [4.714,-6.535,2.762],
      [3.431,-3.375,8.301],
      [3.431,-3.375,2.632],
      [1.606,-4.931,2.737],
      [1.606,-4.931,8.321],
    ],
    faces: [
      [7,2,3],
      [6,7,4],
      [4,5,0],
      [4,1,6],
      [2,7,6],
      [1,4,0],
      [0,9,8],
      [8,1,0],
      [10,0,5],
      [0,10,9],
      [11,5,4],
      [5,11,10],
      [13,3,2],
      [3,13,12],
      [1,8,15],
      [15,6,1],
      [14,15,8],
      [16,7,3],
      [3,12,16],
      [16,4,7],
      [16,17,11],
      [4,16,11],
      [14,16,15],
      [16,14,17],
      [6,15,2],
      [13,2,15],
      [9,10,11],
      [14,8,11],
      [11,17,14],
      [9,11,8],
      [16,12,13],
      [13,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.621,6.6],[-4.491,5.269]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.19,0.72],[5.38,8.0,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.36,
    sill: false,
    ledge: 4.43,
  },
  {
    line: [[1.213,-3.973],[2.603,-7.398]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.11,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-33-amsterdam",
  name: "Tuinstraat 33 (Amsterdam)",
  description: "Tuinstraat 33 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00927/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
