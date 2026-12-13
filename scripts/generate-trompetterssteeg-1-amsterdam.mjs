// Trompetterssteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179018",
  origin: [121645.44,487442.92],
  groundHeight: 43.669,
  groundSamplePoints: [[-1.594,-3.293],[-0.63,-3.742],[-2.557,-2.844],[-2.037,-4.244]],
  groundNapM: 0.679,
  parts: [
  {
    vertices: [
      [-0.894,2.974,-0.55],
      [2.937,1.15,-0.55],
      [0.904,-2.963,-0.55],
      [-2.95,-1.167,-0.55],
      [2.937,1.15,8.031],
      [-0.894,2.974,8.09],
      [0.904,-2.963,7.969],
      [-2.95,-1.167,8.027],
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
    line: [[-2.951,-1.171],[0.904,-2.967]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.27,0.72],[5.35,7.31,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.95,
    sill: true,
    ledge: 4.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "trompetterssteeg-1-amsterdam",
  name: "Trompetterssteeg 1 (Amsterdam)",
  description: "Trompetterssteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005155?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
