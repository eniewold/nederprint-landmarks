// Pand 12171083 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171083",
  origin: [121647.11,486392.52],
  groundHeight: 43.823,
  groundSamplePoints: [[-0.924,3.372],[1.8,4.179],[-3.649,2.565],[-1.223,4.379]],
  groundNapM: 0.833,
  parts: [
  {
    vertices: [
      [-5.989,0.451,-0.55],
      [4.91,3.681,-0.55],
      [5.96,-0.456,-0.55],
      [2.693,-1.424,-0.55],
      [-4.711,-3.765,-0.55],
      [4.91,3.681,2.939],
      [-5.989,0.451,2.902],
      [-4.711,-3.765,2.918],
      [2.693,-1.424,2.942],
      [5.96,-0.456,2.953],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [0,6,1],
      [5,1,6],
      [6,0,4],
      [4,7,6],
      [7,4,3],
      [3,8,7],
      [8,3,2],
      [2,9,8],
      [1,5,2],
      [9,2,5],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.909,3.692],[-5.991,0.463]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.23,0.552]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.713,-3.753],[5.958,-0.444]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.24,0.543]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12171083-amsterdam",
  name: "Pand 12171083 (Amsterdam)",
  description: "Pand 12171083 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
