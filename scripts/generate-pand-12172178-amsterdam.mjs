// Pand 12172178 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172178",
  origin: [120842.63,486971.43],
  groundHeight: 44.015,
  groundSamplePoints: [[2.794,-0.354],[2.847,0.462],[2.741,-1.17],[3.842,-0.422]],
  groundNapM: 1.025,
  parts: [
  {
    vertices: [
      [-0.174,-1.784,-0.55],
      [-1.808,0.076,-0.55],
      [-1.709,1.592,-0.55],
      [1.554,1.381,-0.55],
      [1.341,-1.883,-0.55],
      [0.857,-1.851,-0.55],
      [-1.733,1.229,-0.55],
      [1.332,1.395,-0.55],
      [0.857,-1.851,2.956],
      [1.341,-1.883,2.642],
      [-1.709,1.592,2.655],
      [-1.733,1.229,2.921],
      [1.332,1.395,2.786],
      [1.554,1.381,2.643],
      [-1.808,0.076,2.461],
      [-0.174,-1.784,2.513],
      [0.176,0.436,3.493],
    ],
    faces: [
      [7,0,1],
      [7,6,2],
      [7,3,4],
      [0,7,5],
      [6,7,1],
      [5,7,4],
      [9,5,4],
      [5,9,8],
      [10,2,6],
      [6,11,10],
      [2,10,7],
      [12,7,10],
      [3,13,9],
      [9,4,3],
      [14,1,0],
      [0,15,14],
      [14,6,1],
      [6,14,11],
      [15,0,5],
      [5,8,15],
      [7,12,13],
      [13,3,7],
      [11,16,10],
      [12,10,16],
      [11,14,16],
      [8,16,15],
      [14,15,16],
      [8,9,16],
      [12,16,13],
      [9,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.341,-1.898],[1.553,1.365]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.3,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.553,1.365],[-1.711,1.577]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.39,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172178-amsterdam",
  name: "Pand 12172178 (Amsterdam)",
  description: "Pand 12172178 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
