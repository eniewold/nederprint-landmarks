// Westeinde 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178337",
  origin: [121710.56,485783.21],
  groundHeight: 43.252,
  groundSamplePoints: [[-8.25,-2.221],[-7.885,-3.629],[-8.615,-0.814],[-9.267,-2.485]],
  groundNapM: 0.262,
  parts: [
  {
    vertices: [
      [-7.674,0.922,-0.55],
      [6.208,4.675,-0.55],
      [7.682,-0.947,-0.55],
      [-6.213,-4.708,-0.55],
      [-0.353,2.901,-0.55],
      [1.267,-2.683,-0.55],
      [-0.353,2.901,15.974],
      [-7.674,0.922,13.67],
      [6.208,4.675,13.668],
      [-6.213,-4.708,13.643],
      [1.267,-2.683,15.998],
      [7.682,-0.947,13.743],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.681,-0.935],[6.207,4.686]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.79,0.619],[4.87,7.04,0.58],[7.94,10.11,0.58],[11.01,13.18,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.82,
    sill: true,
    ledge: 4.31,
  },
  {
    line: [[-7.674,0.933],[-6.213,-4.697]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.77,0.619],[4.85,7.01,0.58],[7.91,10.07,0.58],[10.97,13.13,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westeinde-12-amsterdam",
  name: "Westeinde 12 (Amsterdam)",
  description: "Westeinde 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01023/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004847?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
