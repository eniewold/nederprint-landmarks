// Pand 12178279 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178279",
  origin: [121688.33,487542.37],
  groundHeight: 44.328,
  groundSamplePoints: [[-2.375,-5.452],[-2.487,-6.496],[-1.889,-5.504],[-2.0,-6.548]],
  groundNapM: 1.338,
  parts: [
  {
    vertices: [
      [1.587,4.33,-0.55],
      [2.416,3.93,-0.55],
      [-1.502,-4.184,-0.55],
      [-2.475,-4.081,-0.55],
      [2.416,3.93,13.953],
      [1.587,4.33,14.105],
      [-1.502,-4.184,13.992],
      [-2.475,-4.081,14.145],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.587,4.33],[-2.475,-4.081]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.85,0.556],[4.93,7.15,0.556],[8.05,10.27,0.556],[11.17,13.39,0.556]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178279-amsterdam",
  name: "Pand 12178279 (Amsterdam)",
  description: "Pand 12178279 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
