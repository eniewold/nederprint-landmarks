// Lindengracht 208 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168665",
  origin: [120686.11,488154.95],
  groundHeight: 43.377,
  groundSamplePoints: [[1.471,-6.367],[2.858,-6.037],[0.083,-6.696],[1.713,-7.388]],
  groundNapM: 0.387,
  parts: [
  {
    vertices: [
      [3.935,-4.383,-0.55],
      [-1.616,-5.702,-0.55],
      [-3.959,4.165,-0.55],
      [-0.082,5.085,-0.55],
      [0.319,6.127,-0.55],
      [1.356,6.373,-0.55],
      [-3.577,2.56,-0.55],
      [1.959,3.861,-0.55],
      [-3.577,2.56,17.027],
      [-1.616,-5.702,16.535],
      [0.319,6.127,11.352],
      [-0.082,5.085,13.372],
      [1.356,6.373,11.338],
      [-3.959,4.165,13.422],
      [3.935,-4.383,16.494],
      [1.959,3.861,16.985],
    ],
    faces: [
      [6,2,3],
      [3,4,5],
      [1,7,0],
      [7,1,6],
      [7,3,5],
      [7,6,3],
      [9,6,1],
      [6,9,8],
      [10,4,3],
      [3,11,10],
      [4,10,12],
      [12,5,4],
      [2,13,11],
      [11,3,2],
      [14,1,0],
      [1,14,9],
      [7,15,14],
      [14,0,7],
      [5,12,7],
      [15,7,12],
      [13,2,6],
      [6,8,13],
      [8,9,15],
      [14,15,9],
      [12,10,11],
      [13,8,11],
      [15,12,11],
      [15,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.616,-5.712],[3.934,-4.394]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.43,3.51,0.61],[4.41,6.53,0.58],[7.43,9.54,0.58],[10.55,12.67,0.58],[13.61,15.73,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.49,
    sill: true,
    ledge: 4.13,
  },
  {
    line: [[-0.082,5.075],[-3.959,4.154]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.01,0.72],[5.09,7.42,0.58],[8.32,10.65,0.58],[11.55,13.88,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-208-amsterdam",
  name: "Lindengracht 208 (Amsterdam)",
  description: "Lindengracht 208 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01241/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
