// Kerkstraat 132 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177089",
  origin: [120983.46,486325.47],
  groundHeight: 44.208,
  groundSamplePoints: [[-7.124,-6.806],[-8.095,-5.793],[-6.153,-7.818],[-7.882,-7.532]],
  groundNapM: 1.218,
  parts: [
  {
    vertices: [
      [-4.209,-7.903,-0.55],
      [-8.092,-3.852,-0.55],
      [4.332,7.873,-0.55],
      [8.114,4.033,-0.55],
      [6.359,5.815,-0.55],
      [-6.166,-5.86,-0.55],
      [-4.209,-7.903,7.116],
      [8.114,4.033,7.707],
      [-6.166,-5.86,11.608],
      [4.332,7.873,7.494],
      [-8.092,-3.852,7.579],
      [6.359,5.815,11.676],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [6,0,3],
      [3,7,6],
      [6,5,0],
      [5,6,8],
      [1,10,9],
      [9,2,1],
      [10,1,5],
      [5,8,10],
      [4,11,7],
      [7,3,4],
      [2,9,4],
      [11,4,9],
      [6,11,8],
      [11,6,7],
      [10,8,9],
      [11,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.115,4.039],[4.332,7.879]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.54,0.583],[5.62,7.84,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.48,
    sill: true,
    ledge: 5.06,
    top: {"center":2.7,"width":4.31,"peak":11.44,"eave":8.33,"form":"tuit","depth":0.17},
  },
  {
    line: [[-8.091,-3.846],[-4.208,-7.897]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.43,0.603],[5.51,7.64,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-132-amsterdam",
  name: "Kerkstraat 132 (Amsterdam)",
  description: "Kerkstraat 132 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00223/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
