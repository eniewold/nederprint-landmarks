// Sint Jacobsdwarsstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180280",
  origin: [121497.69,487734.44],
  groundHeight: 44.175,
  groundSamplePoints: [[4.102,-0.53],[4.014,-1.314],[4.191,0.254],[5.146,-0.648]],
  groundNapM: 1.185,
  parts: [
  {
    vertices: [
      [3.019,1.166,-0.55],
      [2.585,-1.962,-0.55],
      [-3.008,-1.204,-0.55],
      [-2.583,1.925,-0.55],
      [2.585,-1.962,9.952],
      [3.019,1.166,9.948],
      [-2.583,1.925,9.989],
      [-3.008,-1.204,9.993],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.584,-1.947],[2.938,1.19]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.09,0.72],[4.28,6.27,0.65],[7.28,9.27,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.91,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-jacobsdwarsstraat-4-amsterdam",
  name: "Sint Jacobsdwarsstraat 4 (Amsterdam)",
  description: "Sint Jacobsdwarsstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005012?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
