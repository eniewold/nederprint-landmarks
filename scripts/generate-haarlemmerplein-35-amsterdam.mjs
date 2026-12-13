// Haarlemmerplein 35 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168773",
  origin: [120655.2,488645.46],
  groundHeight: 45.331,
  groundSamplePoints: [[2.866,7.08],[1.652,7.582],[4.08,6.577],[3.268,8.05]],
  groundNapM: 2.341,
  parts: [
  {
    vertices: [
      [-0.077,6.84,-0.55],
      [4.779,4.829,-0.55],
      [0.115,-6.831,-0.55],
      [-4.409,-4.958,-0.55],
      [-4.791,-4.748,-0.55],
      [4.779,4.829,16.308],
      [-0.077,6.84,16.298],
      [-4.791,-4.748,16.698],
      [-4.409,-4.958,16.701],
      [0.115,-6.831,16.711],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [0,6,1],
      [5,1,6],
      [6,0,4],
      [4,7,6],
      [7,4,3],
      [3,8,7],
      [8,3,2],
      [2,9,8],
      [1,5,2],
      [9,2,5],
      [7,8,6],
      [5,6,8],
      [9,5,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.777,4.827],[-0.078,6.838]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.09,0.57],[4.28,6.36,0.57],[7.37,9.45,0.57],[10.46,12.55,0.57],[13.56,15.64,0.57]],
    depth: 0.41,
    arch: 0,
    crown: 16.28,
    sill: false,
    ledge: 3.61,
  },
  {
    line: [[-4.791,-4.751],[0.113,-6.834]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.17,0.577],[4.36,6.51,0.577],[7.52,9.68,0.577],[10.69,12.85,0.577],[13.86,16.01,0.577]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerplein-35-amsterdam",
  name: "Haarlemmerplein 35 (Amsterdam)",
  description: "Haarlemmerplein 35 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_10-48-55_00823/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003782?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
