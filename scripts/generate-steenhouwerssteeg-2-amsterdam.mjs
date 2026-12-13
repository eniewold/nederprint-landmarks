// Steenhouwerssteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180140",
  origin: [121469.14,487226.84],
  groundHeight: 44.312,
  groundSamplePoints: [[1.849,3.848],[0.858,4.313],[2.839,3.383],[2.295,4.798]],
  groundNapM: 1.322,
  parts: [
  {
    vertices: [
      [-0.71,3.544,-0.55],
      [3.253,1.684,-0.55],
      [0.689,-3.584,-0.55],
      [-3.251,-1.669,-0.55],
      [3.253,1.684,4.179],
      [-0.71,3.544,3.974],
      [0.689,-3.584,4.136],
      [-3.251,-1.669,3.932],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[3.256,1.696],[-0.706,3.556]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.34,0.72]],
    depth: 0.41,
    arch: 0.35,
    crown: 3.98,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "steenhouwerssteeg-2-amsterdam",
  name: "Steenhouwerssteeg 2 (Amsterdam)",
  description: "Steenhouwerssteeg 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005039?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
