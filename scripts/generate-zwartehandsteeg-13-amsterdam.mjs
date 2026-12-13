// Zwartehandsteeg 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571551",
  origin: [121284.8,487525.01],
  groundHeight: 44.099,
  groundSamplePoints: [[1.349,-5.989],[0.399,-6.259],[2.299,-5.719],[1.637,-6.999]],
  groundNapM: 1.109,
  parts: [
  {
    vertices: [
      [0.967,5.079,-0.55],
      [2.882,-4.164,-0.55],
      [-0.919,-5.246,-0.55],
      [-2.891,4.28,-0.55],
      [-0.919,-5.246,10.062],
      [2.882,-4.164,10.084],
      [-2.891,4.28,10.312],
      [0.967,5.079,10.328],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.92,-5.231],[2.88,-4.15]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.61,0.72],[4.69,6.6,0.58],[7.5,9.4,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.04,
    sill: true,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwartehandsteeg-13-amsterdam",
  name: "Zwartehandsteeg 13 (Amsterdam)",
  description: "Zwartehandsteeg 13 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005411?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
