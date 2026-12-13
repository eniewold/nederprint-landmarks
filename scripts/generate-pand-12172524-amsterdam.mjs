// Pand 12172524 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172524",
  origin: [120674.71,488285.99],
  groundHeight: 43.372,
  groundSamplePoints: [[0.623,-2.44],[0.129,-2.565],[1.117,-2.315],[0.881,-3.458]],
  groundNapM: 0.382,
  parts: [
  {
    vertices: [
      [-1.272,0.899,-0.55],
      [0.705,1.399,-0.55],
      [1.281,-0.871,-0.55],
      [-0.697,-1.372,-0.55],
      [0.705,1.399,2.518],
      [-1.272,0.899,2.512],
      [1.281,-0.871,2.452],
      [-0.697,-1.372,2.447],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.697,-1.382],[1.28,-0.881]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.78,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172524-amsterdam",
  name: "Pand 12172524 (Amsterdam)",
  description: "Pand 12172524 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
