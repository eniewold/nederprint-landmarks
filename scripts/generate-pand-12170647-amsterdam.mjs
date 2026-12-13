// Pand 12170647 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170647",
  origin: [123984.9,486846.81],
  groundHeight: 43.96,
  groundSamplePoints: [[1.928,-4.712],[1.405,-4.71],[2.45,-4.714],[1.925,-5.762]],
  groundNapM: 0.97,
  parts: [
  {
    vertices: [
      [0.886,-3.35,-0.55],
      [-2.978,3.399,-0.55],
      [-0.857,3.343,-0.55],
      [2.977,-3.356,-0.55],
      [0.623,0.757,-0.55],
      [-0.932,-0.174,-0.55],
      [0.886,-3.35,7.203],
      [2.977,-3.356,7.141],
      [-0.932,-0.174,6.524],
      [-0.857,3.343,7.091],
      [-2.978,3.399,7.67],
      [0.623,0.757,6.261],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [7,0,3],
      [0,7,6],
      [8,5,0],
      [0,6,8],
      [1,10,9],
      [9,2,1],
      [8,1,5],
      [1,8,10],
      [2,9,11],
      [11,4,2],
      [4,11,3],
      [7,3,11],
      [10,8,9],
      [11,9,8],
      [8,6,11],
      [7,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.886,-3.359],[2.977,-3.365]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.77,0.72],[4.85,6.42,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170647-amsterdam",
  name: "Pand 12170647 (Amsterdam)",
  description: "Pand 12170647 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
