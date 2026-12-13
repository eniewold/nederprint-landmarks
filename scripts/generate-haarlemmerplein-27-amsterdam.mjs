// Haarlemmerplein 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176971",
  origin: [120688.05,488614.69],
  groundHeight: 44.811,
  groundSamplePoints: [[3.724,3.855],[4.57,3.023],[2.878,4.686],[4.46,4.603]],
  groundNapM: 1.821,
  parts: [
  {
    vertices: [
      [1.088,4.558,-0.55],
      [4.569,1.323,-0.55],
      [-1.173,-4.549,-0.55],
      [-4.533,-1.336,-0.55],
      [4.569,1.323,9.768],
      [1.088,4.558,9.844],
      [-1.173,-4.549,9.679],
      [-4.533,-1.336,9.754],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[4.469,1.229],[1.086,4.555]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.49,0.513],[4.57,6.38,0.513],[7.28,9.1,0.513]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.74,
    sill: true,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerplein-27-amsterdam",
  name: "Haarlemmerplein 27 (Amsterdam)",
  description: "Haarlemmerplein 27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003782?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
