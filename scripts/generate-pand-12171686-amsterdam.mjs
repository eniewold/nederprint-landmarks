// Pand 12171686 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171686",
  origin: [122050.26,486384.4],
  groundHeight: 43.974,
  groundSamplePoints: [[-3.742,-1.135],[-4.17,0.277],[-3.315,-2.547],[-4.747,-1.439]],
  groundNapM: 0.984,
  parts: [
  {
    vertices: [
      [-3.306,2.081,-0.55],
      [1.577,3.585,-0.55],
      [3.321,-2.078,-0.55],
      [-1.595,-3.567,-0.55],
      [1.577,3.585,3.295],
      [-3.306,2.081,3.321],
      [3.321,-2.078,3.274],
      [-1.595,-3.567,3.301],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.306,2.081],[-1.595,-3.568]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.62,0.626]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.577,3.585],[-3.306,2.081]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.62,0.555]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.595,-3.568],[3.322,-2.078]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.6,0.558]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12171686-amsterdam",
  name: "Pand 12171686 (Amsterdam)",
  description: "Pand 12171686 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
