// Palmgracht 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176786",
  origin: [120717.44,488401.46],
  groundHeight: 43.619,
  groundSamplePoints: [[-3.61,-0.789],[-3.88,0.445],[-3.34,-2.022],[-4.636,-1.013]],
  groundNapM: 0.629,
  parts: [
  {
    vertices: [
      [-2.83,1.97,-0.55],
      [1.751,2.976,-0.55],
      [2.833,-1.957,-0.55],
      [-1.751,-2.963,-0.55],
      [-0.291,2.528,-0.55],
      [0.788,-2.406,-0.55],
      [1.751,2.976,6.679],
      [-0.291,2.528,11.003],
      [2.833,-1.957,6.578],
      [-2.83,1.97,6.373],
      [-1.751,-2.963,6.281],
      [0.788,-2.406,10.909],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [10,0,3],
      [0,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [9,11,7],
      [11,9,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.831,1.967],[-1.751,-2.967]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.85,0.549],[4.93,6.56,0.549]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.2,
    sill: true,
    ledge: 4.37,
  },
  {
    line: [[2.833,-1.961],[1.751,2.972]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.12,0.549],[5.2,7.02,0.549]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-32-amsterdam",
  name: "Palmgracht 32 (Amsterdam)",
  description: "Palmgracht 32 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
