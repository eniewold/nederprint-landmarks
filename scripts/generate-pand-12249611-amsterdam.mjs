// Pand 12249611 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249611",
  origin: [120797.8,488354.03],
  groundHeight: 43.703,
  groundSamplePoints: [[-2.29,-0.528],[-2.459,0.203],[-2.12,-1.259],[-3.313,-0.765]],
  groundNapM: 0.713,
  parts: [
  {
    vertices: [
      [0.635,1.7,-0.55],
      [1.313,-1.222,-0.55],
      [-0.635,-1.675,-0.55],
      [-1.312,1.248,-0.55],
      [-0.635,-1.675,2.537],
      [1.313,-1.222,2.487],
      [-1.312,1.248,2.53],
      [0.635,1.7,2.48],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [6,3,2],
      [2,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.313,1.238],[-0.636,-1.685]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.85,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12249611-amsterdam",
  name: "Pand 12249611 (Amsterdam)",
  description: "Pand 12249611 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
