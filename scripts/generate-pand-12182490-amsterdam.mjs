// Pand 12182490 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182490",
  origin: [121854.77,486075.69],
  groundHeight: 44.146,
  groundSamplePoints: [[0.555,-2.045],[1.623,-1.742],[-0.512,-2.348],[0.842,-3.055]],
  groundNapM: 1.156,
  parts: [
  {
    vertices: [
      [2.322,-0.14,-0.55],
      [-1.948,-1.35,-0.55],
      [-2.377,0.018,-0.55],
      [1.785,1.43,-0.55],
      [-1.948,-1.35,2.682],
      [2.322,-0.14,2.684],
      [1.785,1.43,2.491],
      [-2.377,0.018,2.515],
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
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.948,-1.352],[2.322,-0.141]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.97,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.786,1.429],[-2.376,0.016]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182490-amsterdam",
  name: "Pand 12182490 (Amsterdam)",
  description: "Pand 12182490 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
