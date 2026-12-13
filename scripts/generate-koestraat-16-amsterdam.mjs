// Koestraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178464",
  origin: [121720.01,487227.54],
  groundHeight: 43.605,
  groundSamplePoints: [[-3.19,-5.661],[-4.177,-5.091],[-2.204,-6.231],[-3.716,-6.57]],
  groundNapM: 0.615,
  parts: [
  {
    vertices: [
      [-0.542,-5.633,-0.55],
      [-4.487,-3.352,-0.55],
      [0.539,5.639,-0.55],
      [4.479,3.348,-0.55],
      [-4.487,-3.352,11.286],
      [-0.542,-5.633,11.286],
      [4.479,3.348,11.247],
      [0.539,5.639,11.247],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,4,1],
      [4,0,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,6,2],
      [3,2,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.479,3.349],[0.539,5.639]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.62,0.72],[3.81,5.39,0.65],[6.4,7.98,0.65],[8.99,10.57,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.21,
    sill: false,
    ledge: 3.14,
  },
  {
    line: [[-4.487,-3.352],[-0.542,-5.633]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.63,0.72],[3.82,5.41,0.65],[6.42,8.01,0.65],[9.02,10.61,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "koestraat-16-amsterdam",
  name: "Koestraat 16 (Amsterdam)",
  description: "Koestraat 16 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004023?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
