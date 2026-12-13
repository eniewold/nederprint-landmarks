// Pand 12177087 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177087",
  origin: [121026.63,486337.63],
  groundHeight: 44.345,
  groundSamplePoints: [[-3.251,2.969],[-3.939,2.243],[-2.563,3.696],[-4.014,3.691]],
  groundNapM: 1.355,
  parts: [
  {
    vertices: [
      [3.38,-0.871,-0.55],
      [0.629,-3.776,-0.55],
      [-3.647,0.583,-0.55],
      [-0.896,3.488,-0.55],
      [0.599,1.965,-0.55],
      [1.288,2.692,-0.55],
      [2.689,1.264,-0.55],
      [2.0,0.535,-0.55],
      [0.629,-3.776,2.966],
      [3.38,-0.871,3.202],
      [2.0,0.535,3.194],
      [1.288,2.692,3.245],
      [0.599,1.965,3.186],
      [2.689,1.264,3.253],
      [-3.647,0.583,2.942],
      [-0.896,3.488,3.178],
    ],
    faces: [
      [7,1,2],
      [2,3,4],
      [4,5,6],
      [1,7,0],
      [7,4,6],
      [4,7,2],
      [0,9,8],
      [8,1,0],
      [7,10,0],
      [9,0,10],
      [12,5,4],
      [5,12,11],
      [5,11,6],
      [13,6,11],
      [14,2,1],
      [1,8,14],
      [14,3,2],
      [3,14,15],
      [6,13,10],
      [10,7,6],
      [3,15,4],
      [12,4,15],
      [13,11,12],
      [8,9,10],
      [15,14,12],
      [10,13,12],
      [8,10,14],
      [10,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.895,3.495],[-3.646,0.588]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.32,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177087-amsterdam",
  name: "Pand 12177087 (Amsterdam)",
  description: "Pand 12177087 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
