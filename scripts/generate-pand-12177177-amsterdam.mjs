// Pand 12177177 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177177",
  origin: [120984.48,487230.07],
  groundHeight: 44.039,
  groundSamplePoints: [[2.968,-0.354],[2.784,-1.909],[3.152,1.201],[4.011,-0.477]],
  groundNapM: 1.049,
  parts: [
  {
    vertices: [
      [-1.257,3.315,-0.55],
      [1.997,2.929,-0.55],
      [1.26,-3.291,-0.55],
      [-1.994,-2.905,-0.55],
      [1.997,2.929,16.482],
      [-1.257,3.315,16.536],
      [1.26,-3.291,16.504],
      [-1.994,-2.905,16.558],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[1.259,-3.305],[1.996,2.915]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.6,0.651],[4.68,6.79,0.58],[7.69,9.8,0.58],[10.7,12.81,0.58],[13.71,15.81,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177177-amsterdam",
  name: "Pand 12177177 (Amsterdam)",
  description: "Pand 12177177 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
