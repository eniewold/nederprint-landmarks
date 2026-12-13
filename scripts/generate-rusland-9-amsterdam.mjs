// Rusland 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177870",
  origin: [121577.65,487036.2],
  groundHeight: 43.867,
  groundSamplePoints: [[-1.416,-4.627],[-2.83,-4.195],[-0.001,-5.06],[-1.723,-5.632]],
  groundNapM: 0.877,
  parts: [
  {
    vertices: [
      [1.804,-4.212,-0.55],
      [-3.853,-2.482,-0.55],
      [-1.788,4.236,-0.55],
      [3.846,2.388,-0.55],
      [0.911,3.35,-0.55],
      [-0.957,-3.368,-0.55],
      [3.846,2.388,11.795],
      [0.911,3.35,17.107],
      [-3.853,-2.482,11.657],
      [-0.957,-3.368,17.18],
      [1.804,-4.212,12.208],
      [-1.788,4.236,11.929],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.85,-2.471],[1.808,-4.202]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.72,0.627],[3.91,5.35,0.627],[6.22,7.66,0.627],[8.8,10.24,0.627],[11.22,12.66,0.627]],
    depth: 0.41,
    arch: 0,
    crown: 13.04,
    sill: false,
    ledge: 2.96,
    top: {"center":2.96,"width":4.84,"peak":17.61,"eave":12.89,"form":"trap","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "rusland-9-amsterdam",
  name: "Rusland 9 (Amsterdam)",
  description: "Rusland 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00102/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004432?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
