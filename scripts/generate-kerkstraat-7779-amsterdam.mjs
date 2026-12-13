// Kerkstraat 77–79 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177470",
  origin: [120905.38,486439.79],
  groundHeight: 44.495,
  groundSamplePoints: [[3.958,3.876],[2.391,5.476],[5.526,2.275],[4.709,4.61]],
  groundNapM: 1.505,
  parts: [
  {
    vertices: [
      [6.129,-0.284,-0.55],
      [0.193,-6.127,-0.55],
      [-6.153,0.199,-0.55],
      [-0.142,6.118,-0.55],
      [-4.598,1.729,-0.55],
      [-1.522,4.758,-0.55],
      [3.289,-3.079,-0.55],
      [-4.598,1.729,13.53],
      [-6.153,0.199,11.771],
      [0.193,-6.127,11.827],
      [3.289,-3.079,15.331],
      [6.129,-0.284,12.234],
      [-0.142,6.118,12.111],
      [-1.522,4.758,13.617],
      [-1.075,1.281,15.298],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [6,5,0],
      [1,4,6],
      [5,6,4],
      [2,8,4],
      [7,4,8],
      [9,1,6],
      [6,10,9],
      [3,12,0],
      [11,0,12],
      [8,2,1],
      [1,9,8],
      [11,6,0],
      [6,11,10],
      [5,13,12],
      [12,3,5],
      [4,7,5],
      [13,5,7],
      [11,12,14],
      [14,10,11],
      [13,14,12],
      [9,10,14],
      [7,8,14],
      [9,14,8],
      [14,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.152,0.213],[0.194,-6.112]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.86,0.535],[4.05,5.87,0.535],[6.88,8.7,0.535],[9.71,11.54,0.535]],
    depth: 0.41,
    arch: 0,
    crown: 12.18,
    sill: false,
    ledge: 3.38,
  },
  {
    line: [[6.129,-0.27],[-0.141,6.132]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.94,0.535],[4.13,6.03,0.535],[7.04,8.94,0.535],[9.95,11.86,0.535]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-7779-amsterdam",
  name: "Kerkstraat 77–79 (Amsterdam)",
  description: "Kerkstraat 77–79 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0954_Track17_Sphere_00026/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
