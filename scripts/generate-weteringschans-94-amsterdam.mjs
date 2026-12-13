// Weteringschans 94 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179721",
  origin: [121464.28,485819.59],
  groundHeight: 44.339,
  groundSamplePoints: [[0.879,8.785],[-1.106,8.982],[2.864,8.588],[0.982,9.83]],
  groundNapM: 1.349,
  parts: [
  {
    vertices: [
      [-3.224,7.838,-0.55],
      [4.716,7.05,-0.55],
      [3.22,-7.839,-0.55],
      [-4.72,-7.041,-0.55],
      [4.716,7.05,14.278],
      [-3.224,7.838,14.265],
      [3.22,-7.839,13.857],
      [-4.72,-7.041,13.845],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.716,7.048],[-3.225,7.836]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.81,4.19,0.603],[5.27,7.54,0.58],[8.44,10.7,0.58],[11.6,13.86,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.22,
    sill: true,
    ledge: 4.43,
  },
  {
    line: [[-4.721,-7.043],[3.219,-7.841]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.79,0.603],[4.87,7.04,0.58],[7.94,10.11,0.58],[11.01,13.18,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-94-amsterdam",
  name: "Weteringschans 94 (Amsterdam)",
  description: "Weteringschans 94 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00628/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
