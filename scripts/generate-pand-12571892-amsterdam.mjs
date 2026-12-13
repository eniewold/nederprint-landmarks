// Pand 12571892 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571892",
  origin: [121419.01,486056.77],
  groundHeight: 43.976,
  groundSamplePoints: [[0.57,2.495],[0.037,2.617],[1.102,2.372],[0.805,3.518]],
  groundNapM: 0.986,
  parts: [
  {
    vertices: [
      [-0.799,1.437,-0.55],
      [1.331,0.948,-0.55],
      [0.787,-1.412,-0.55],
      [-1.343,-0.921,-0.55],
      [1.331,0.948,3.9],
      [-0.799,1.437,4.075],
      [0.787,-1.412,4.012],
      [-1.343,-0.921,4.187],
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
    line: [[1.332,0.934],[-0.798,1.424]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.3,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12571892-amsterdam",
  name: "Pand 12571892 (Amsterdam)",
  description: "Pand 12571892 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
