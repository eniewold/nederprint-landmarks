// Pand 12171049 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171049",
  origin: [121649.11,486233.44],
  groundHeight: 44.076,
  groundSamplePoints: [[2.576,0.799],[2.831,-0.025],[2.322,1.624],[3.58,1.109]],
  groundNapM: 1.086,
  parts: [
  {
    vertices: [
      [1.795,-1.247,-0.55],
      [-0.784,-2.041,-0.55],
      [-1.799,1.255,-0.55],
      [0.779,2.05,-0.55],
      [1.795,-1.247,3.533],
      [0.779,2.05,3.569],
      [-1.799,1.255,2.948],
      [-0.784,-2.041,2.912],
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
    line: [[1.795,-1.247],[0.778,2.05]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.8,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.8,1.255],[-0.784,-2.042]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.36,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12171049-amsterdam",
  name: "Pand 12171049 (Amsterdam)",
  description: "Pand 12171049 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
