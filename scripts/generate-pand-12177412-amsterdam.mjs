// Pand 12177412 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177412",
  origin: [121043.28,488066.57],
  groundHeight: 43.509,
  groundSamplePoints: [[-2.94,1.813],[-2.265,2.878],[-3.615,0.748],[-3.827,2.375]],
  groundNapM: 0.519,
  parts: [
  {
    vertices: [
      [-0.451,3.232,-0.55],
      [3.114,1.215,-0.55],
      [0.51,-3.287,-0.55],
      [-3.149,-1.029,-0.55],
      [3.114,1.215,7.5],
      [-0.451,3.232,2.814],
      [0.51,-3.287,7.326],
      [-3.149,-1.029,2.413],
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
      [7,6,4],
      [4,5,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.45,3.221],[-3.149,-1.04]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.42,0.548]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.114,1.202],[-0.45,3.221]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.16,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177412-amsterdam",
  name: "Pand 12177412 (Amsterdam)",
  description: "Pand 12177412 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
