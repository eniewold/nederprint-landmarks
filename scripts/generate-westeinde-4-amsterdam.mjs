// Westeinde 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178343",
  origin: [121703.5,485810.43],
  groundHeight: 44.974,
  groundSamplePoints: [[8.258,2.136],[8.619,0.746],[7.898,3.526],[9.275,2.399]],
  groundNapM: 1.984,
  parts: [
  {
    vertices: [
      [-7.647,0.969,-0.55],
      [6.232,4.565,-0.55],
      [7.673,-0.995,-0.55],
      [-6.238,-4.6,-0.55],
      [-0.27,2.88,-0.55],
      [1.233,-2.664,-0.55],
      [6.232,4.565,11.953],
      [-0.27,2.88,14.151],
      [-6.238,-4.6,11.928],
      [1.233,-2.664,14.171],
      [7.673,-0.995,11.994],
      [-7.647,0.969,11.937],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [4,7,6],
      [6,1,4],
      [8,3,5],
      [5,9,8],
      [1,6,2],
      [10,2,6],
      [8,0,3],
      [0,8,11],
      [0,11,4],
      [7,4,11],
      [10,5,2],
      [5,10,9],
      [8,9,7],
      [7,11,8],
      [6,7,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.672,-0.983],[6.231,4.577]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.24,0.613],[4.32,6.1,0.58],[7.0,8.78,0.58],[9.68,11.45,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.09,
    sill: true,
    ledge: 3.76,
  },
  {
    line: [[-7.648,0.98],[-6.239,-4.589]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.37,0.614],[5.45,7.98,0.58],[8.88,11.4,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westeinde-4-amsterdam",
  name: "Westeinde 4 (Amsterdam)",
  description: "Westeinde 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01018/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004847?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
