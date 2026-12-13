// Nieuwe Kerkstraat 63 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181847",
  origin: [122172.3,486369.09],
  groundHeight: 44.897,
  groundSamplePoints: [[2.167,-7.285],[0.41,-7.805],[3.924,-6.765],[2.465,-8.292]],
  groundNapM: 1.907,
  parts: [
  {
    vertices: [
      [5.295,-4.948,-0.55],
      [-1.733,-7.028,-0.55],
      [-5.302,4.953,-0.55],
      [1.724,7.031,-0.55],
      [4.751,-3.122,-0.55],
      [-2.325,-5.038,-0.55],
      [-2.325,-5.038,15.31],
      [-2.325,-5.038,12.24],
      [4.751,-3.122,12.373],
      [4.751,-3.122,15.316],
      [1.724,7.031,15.198],
      [-5.302,4.953,15.194],
      [-1.733,-7.028,12.411],
      [5.295,-4.948,12.53],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [6,7,8],
      [8,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [10,3,11],
      [7,5,1],
      [1,12,7],
      [12,1,0],
      [0,13,12],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.73,-7.031],[5.298,-4.95]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.91,0.709],[4.1,5.97,0.65],[6.98,8.85,0.65],[9.86,11.73,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.37,
    sill: false,
    ledge: 3.43,
  },
  {
    line: [[1.727,7.029],[-5.299,4.95]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.87,0.708],[4.06,5.92,0.65],[6.93,8.78,0.65],[9.79,11.65,0.65],[12.66,14.52,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-63-amsterdam",
  name: "Nieuwe Kerkstraat 63 (Amsterdam)",
  description: "Nieuwe Kerkstraat 63 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02548/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
