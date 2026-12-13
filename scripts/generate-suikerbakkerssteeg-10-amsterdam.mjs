// Suikerbakkerssteeg 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179268",
  origin: [121404.22,487628.56],
  groundHeight: 44.134,
  groundSamplePoints: [[-0.56,3.19],[-1.518,2.998],[0.399,3.382],[-0.766,4.22]],
  groundNapM: 1.144,
  parts: [
  {
    vertices: [
      [-2.212,1.47,-0.55],
      [1.622,2.236,-0.55],
      [2.18,-1.608,-0.55],
      [-1.669,-2.179,-0.55],
      [1.622,2.236,5.779],
      [-2.212,1.47,5.697],
      [2.18,-1.608,5.91],
      [-1.669,-2.179,5.821],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.622,2.25],[-2.212,1.483]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.9,0.72],[3.95,5.05,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 5.69,
    sill: true,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "suikerbakkerssteeg-10-amsterdam",
  name: "Suikerbakkerssteeg 10 (Amsterdam)",
  description: "Suikerbakkerssteeg 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005060?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
