// Herengracht 198 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177551",
  origin: [120879.87,487376.0],
  groundHeight: 44.059,
  groundSamplePoints: [[-5.531,0.352],[-5.742,-2.941],[-5.319,3.645],[-6.579,0.42]],
  groundNapM: 1.069,
  parts: [
  {
    vertices: [
      [-3.759,6.865,-0.55],
      [4.603,6.329,-0.55],
      [3.756,-6.843,-0.55],
      [-4.606,-6.305,-0.55],
      [4.603,6.329,3.716],
      [-3.759,6.865,3.514],
      [3.756,-6.843,3.715],
      [-4.606,-6.305,3.513],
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
    line: [[-3.76,6.851],[-4.607,-6.32]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,2.85,0.542]],
    depth: 0.41,
    arch: 0.35,
    crown: 3.49,
    sill: true,
    ledge: null,
  },
  {
    line: [[-4.607,-6.32],[3.755,-6.858]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.87,0.624]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.602,6.314],[-3.76,6.851]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.87,0.624]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-198-12177551-amsterdam",
  name: "Herengracht 198 (Amsterdam)",
  description: "Herengracht 198 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003533?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
