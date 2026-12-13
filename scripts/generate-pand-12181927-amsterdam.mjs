// Pand 12181927 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181927",
  origin: [122181.82,487407.27],
  groundHeight: 45.036,
  groundSamplePoints: [[-1.562,1.449],[-1.164,1.879],[-1.96,1.019],[-2.332,2.163]],
  groundNapM: 2.046,
  parts: [
  {
    vertices: [
      [0.226,1.387,-0.55],
      [1.375,0.323,-0.55],
      [-0.218,-1.397,-0.55],
      [-1.367,-0.332,-0.55],
      [1.375,0.323,3.938],
      [0.226,1.387,3.968],
      [-0.218,-1.397,3.874],
      [-1.367,-0.332,3.904],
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
    line: [[0.225,1.392],[-1.368,-0.328]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.24,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181927-amsterdam",
  name: "Pand 12181927 (Amsterdam)",
  description: "Pand 12181927 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
