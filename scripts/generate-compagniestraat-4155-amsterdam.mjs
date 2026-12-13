// Compagniestraat 41–55 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180783",
  origin: [123486.73,486961.67],
  groundHeight: 45.162,
  groundSamplePoints: [[-5.258,5.157],[-2.803,7.6],[-7.713,2.713],[-5.999,5.901]],
  groundNapM: 2.172,
  parts: [
  {
    vertices: [
      [0.604,9.098,-0.55],
      [9.216,0.696,-0.55],
      [-0.614,-9.088,-0.55],
      [-9.216,-0.677,-0.55],
      [9.216,0.696,11.401],
      [0.604,9.098,11.391],
      [-0.614,-9.088,11.387],
      [-9.216,-0.677,11.377],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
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
    line: [[-0.614,-9.098],[9.216,0.685]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.65,0.638],[3.84,5.46,0.638],[6.47,8.08,0.638],[9.09,10.71,0.638]],
    depth: 0.41,
    arch: 0,
    crown: 11.35,
    sill: false,
    ledge: 3.17,
  },
  {
    line: [[0.604,9.087],[-9.216,-0.687]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.65,0.638],[3.84,5.45,0.638],[6.46,8.08,0.638],[9.09,10.7,0.638]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "compagniestraat-4155-amsterdam",
  name: "Compagniestraat 41–55 (Amsterdam)",
  description: "Compagniestraat 41–55 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005805?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
