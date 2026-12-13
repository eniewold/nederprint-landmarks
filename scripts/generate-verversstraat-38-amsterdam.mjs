// Verversstraat 38 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178367",
  origin: [121698.7,486832.75],
  groundHeight: 44.212,
  groundSamplePoints: [[4.68,-3.037],[4.049,-3.95],[5.311,-2.125],[5.543,-3.635]],
  groundNapM: 1.222,
  parts: [
  {
    vertices: [
      [4.834,-0.457,-0.55],
      [2.308,-4.108,-0.55],
      [-4.054,-0.324,-0.55],
      [-3.073,1.326,-0.55],
      [-4.311,2.061,-0.55],
      [-2.966,4.266,-0.55],
      [2.308,-4.108,9.717],
      [4.834,-0.457,9.714],
      [-4.311,2.061,9.893],
      [-3.073,1.326,9.865],
      [-2.966,4.266,9.894],
      [-4.054,-0.324,9.864],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [9,4,3],
      [4,9,8],
      [8,5,4],
      [5,8,10],
      [5,10,7],
      [7,0,5],
      [11,3,2],
      [3,11,9],
      [6,2,1],
      [2,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.307,-4.095],[4.832,-0.444]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.46,0.72],[4.54,6.34,0.58],[7.24,9.05,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.69,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "verversstraat-38-amsterdam",
  name: "Verversstraat 38 (Amsterdam)",
  description: "Verversstraat 38 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005281?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
