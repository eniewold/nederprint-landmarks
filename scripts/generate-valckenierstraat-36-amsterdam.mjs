// Valckenierstraat 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181087",
  origin: [122532.66,486132.44],
  groundHeight: 43.246,
  groundSamplePoints: [[-1.336,4.09],[0.356,4.643],[-3.028,3.536],[-1.663,5.088]],
  groundNapM: 0.256,
  parts: [
  {
    vertices: [
      [4.297,-1.691,-0.55],
      [-2.47,-3.903,-0.55],
      [-4.304,1.703,-0.55],
      [2.463,3.916,-0.55],
      [-2.47,-3.903,3.0],
      [4.297,-1.691,2.837],
      [2.463,3.916,2.815],
      [-4.304,1.703,2.978],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.467,3.913],[-4.3,1.7]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.16,0.548]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.466,-3.906],[4.3,-1.694]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.18,0.548]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-36-amsterdam",
  name: "Valckenierstraat 36 (Amsterdam)",
  description: "Valckenierstraat 36 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005250?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
