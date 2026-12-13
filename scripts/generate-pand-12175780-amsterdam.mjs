// Pand 12175780 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175780",
  origin: [121109.38,488557.37],
  groundHeight: 44.757,
  groundSamplePoints: [[-2.489,0.216],[-2.569,-0.706],[-2.409,1.137],[-3.535,0.307]],
  groundNapM: 1.767,
  parts: [
  {
    vertices: [
      [-0.986,1.934,-0.55],
      [1.302,1.735,-0.55],
      [0.978,-1.951,-0.55],
      [-1.307,-1.753,-0.55],
      [1.302,1.735,2.906],
      [-0.986,1.934,2.882],
      [0.978,-1.951,2.427],
      [-1.307,-1.753,2.402],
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
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.984,1.942],[-1.304,-1.744]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175780-amsterdam",
  name: "Pand 12175780 (Amsterdam)",
  description: "Pand 12175780 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
