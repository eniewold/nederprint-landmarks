// Pand 12178195 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178195",
  origin: [121667.01,487213.93],
  groundHeight: 43.925,
  groundSamplePoints: [[-0.952,-1.87],[-1.688,-1.519],[-0.216,-2.22],[-1.404,-2.818]],
  groundNapM: 0.935,
  parts: [
  {
    vertices: [
      [-1.09,1.352,-0.55],
      [1.854,-0.051,-0.55],
      [1.1,-1.352,-0.55],
      [-1.843,0.049,-0.55],
      [1.854,-0.051,11.46],
      [-1.09,1.352,11.496],
      [1.1,-1.352,11.313],
      [-1.843,0.049,11.349],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-1.844,0.05],[1.1,-1.352]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.13,0.72],[5.21,7.5,0.58],[8.4,10.69,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178195-amsterdam",
  name: "Pand 12178195 (Amsterdam)",
  description: "Pand 12178195 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
