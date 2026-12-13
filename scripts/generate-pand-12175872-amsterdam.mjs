// Pand 12175872 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175872",
  origin: [121115.99,488633.07],
  groundHeight: 44.324,
  groundSamplePoints: [[-0.289,-3.327],[0.633,-3.409],[-1.21,-3.246],[-0.197,-2.281]],
  groundNapM: 1.334,
  parts: [
  {
    vertices: [
      [1.762,-1.108,-0.55],
      [-1.925,-0.783,-0.55],
      [-1.76,1.088,-0.55],
      [1.925,0.76,-0.55],
      [-1.925,-0.783,2.463],
      [1.762,-1.108,2.882],
      [1.925,0.76,2.857],
      [-1.76,1.088,2.438],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.921,-0.774],[1.765,-1.099]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175872-amsterdam",
  name: "Pand 12175872 (Amsterdam)",
  description: "Pand 12175872 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
