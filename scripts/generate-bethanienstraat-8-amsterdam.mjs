// Bethaniënstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178717",
  origin: [121689.69,487206.47],
  groundHeight: 43.7,
  groundSamplePoints: [[3.642,-1.853],[4.584,0.017],[2.699,-3.724],[4.579,-2.326]],
  groundNapM: 0.71,
  parts: [
  {
    vertices: [
      [0.551,-4.987,-0.55],
      [-4.324,-2.502,-0.55],
      [-0.556,4.978,-0.55],
      [4.322,2.494,-0.55],
      [-2.527,1.066,-0.55],
      [0.407,4.488,-0.55],
      [0.407,4.488,14.362],
      [-0.556,4.978,11.127],
      [4.322,2.494,14.462],
      [0.407,4.488,14.418],
      [-2.527,1.066,11.94],
      [-2.527,1.066,14.402],
      [-1.763,0.742,14.41],
      [0.551,-4.987,14.452],
      [-4.324,-2.502,14.397],
      [0.243,4.172,14.417],
    ],
    faces: [
      [4,2,5],
      [4,3,0],
      [0,1,4],
      [3,4,5],
      [2,7,5],
      [6,5,7],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [11,12,10],
      [3,8,13],
      [13,0,3],
      [10,4,1],
      [10,14,11],
      [14,10,1],
      [14,1,0],
      [0,13,14],
      [7,2,4],
      [4,10,7],
      [9,6,15],
      [15,6,7],
      [15,10,12],
      [10,15,7],
      [13,8,12],
      [11,14,12],
      [9,15,8],
      [13,12,14],
      [15,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.321,2.495],[-0.556,4.979]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.591],[3.9,5.6,0.591],[6.61,8.3,0.591],[9.31,11.01,0.591],[12.02,13.72,0.591]],
    depth: 0.41,
    arch: 0,
    crown: 14.36,
    sill: false,
    ledge: 3.23,
  },
  {
    line: [[0.551,-4.987],[4.321,2.495]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.72,0.624],[3.91,5.62,0.624],[6.63,8.33,0.624],[9.34,11.05,0.624],[12.06,13.77,0.624]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethanienstraat-8-amsterdam",
  name: "Bethaniënstraat 8 (Amsterdam)",
  description: "Bethaniënstraat 8 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002919?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
