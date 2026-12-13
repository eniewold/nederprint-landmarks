// Pand 12177234 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177234",
  origin: [120867.77,487311.99],
  groundHeight: 43.902,
  groundSamplePoints: [[3.177,-0.199],[3.091,-1.546],[3.264,1.148],[4.225,-0.266]],
  groundNapM: 0.912,
  parts: [
  {
    vertices: [
      [2.003,2.597,-0.55],
      [1.658,-2.793,-0.55],
      [1.246,-2.767,-0.55],
      [1.148,-4.276,-0.55],
      [-1.959,-4.076,-0.55],
      [-1.418,4.332,-0.55],
      [1.689,4.133,-0.55],
      [1.592,2.624,-0.55],
      [-1.959,-4.076,3.326],
      [1.148,-4.276,3.337],
      [1.246,-2.767,3.352],
      [1.592,2.624,3.405],
      [1.689,4.133,3.419],
      [2.003,2.597,3.406],
      [-1.418,4.332,3.409],
      [1.658,-2.793,3.353],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [7,5,6],
      [7,0,2],
      [5,7,4],
      [7,2,4],
      [8,4,3],
      [3,9,8],
      [2,10,9],
      [9,3,2],
      [6,12,11],
      [11,7,6],
      [7,11,0],
      [13,0,11],
      [8,5,4],
      [5,8,14],
      [5,14,6],
      [12,6,14],
      [10,2,1],
      [1,15,10],
      [0,13,15],
      [15,1,0],
      [8,9,10],
      [12,14,11],
      [15,13,10],
      [8,11,14],
      [11,10,13],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.657,-2.807],[2.003,2.582]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.68,0.584]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.688,4.119],[-1.418,4.318]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177234-amsterdam",
  name: "Pand 12177234 (Amsterdam)",
  description: "Pand 12177234 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
