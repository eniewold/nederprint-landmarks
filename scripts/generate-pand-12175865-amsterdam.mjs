// Pand 12175865 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175865",
  origin: [121129.29,488571.56],
  groundHeight: 44.562,
  groundSamplePoints: [[-3.189,0.264],[-3.244,-0.385],[-3.135,0.914],[-4.236,0.352]],
  groundNapM: 1.572,
  parts: [
  {
    vertices: [
      [-1.738,1.442,-0.55],
      [1.948,1.135,-0.55],
      [1.731,-1.465,-0.55],
      [-1.955,-1.157,-0.55],
      [0.565,1.25,-0.55],
      [0.409,-1.355,-0.55],
      [0.565,1.25,2.965],
      [-1.738,1.442,2.533],
      [1.948,1.135,2.378],
      [-1.955,-1.157,2.486],
      [0.409,-1.355,2.93],
      [1.731,-1.465,2.369],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,11],
      [11,2,1],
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
    line: [[-1.735,1.451],[-1.953,-1.148]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.92,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.953,-1.148],[1.734,-1.457]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.91,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175865-amsterdam",
  name: "Pand 12175865 (Amsterdam)",
  description: "Pand 12175865 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
