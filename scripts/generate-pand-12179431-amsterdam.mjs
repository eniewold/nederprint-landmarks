// Pand 12179431 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179431",
  origin: [121388.54,485755.67],
  groundHeight: 44.166,
  groundSamplePoints: [[-2.387,0.243],[-2.493,-0.802],[-2.282,1.288],[-3.432,0.349]],
  groundNapM: 1.176,
  parts: [
  {
    vertices: [
      [0.835,-2.19,-0.55],
      [-1.254,-1.979,-0.55],
      [-0.833,2.2,-0.55],
      [1.258,1.989,-0.55],
      [0.835,-2.19,2.747],
      [1.258,1.989,2.764],
      [-0.833,2.2,2.755],
      [-1.254,-1.979,2.738],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,3],
      [5,3,6],
      [7,2,1],
      [2,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.833,2.197],[-1.255,-1.982]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.835,-2.193],[1.257,1.986]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.07,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179431-amsterdam",
  name: "Pand 12179431 (Amsterdam)",
  description: "Pand 12179431 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
