// Schippersstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239608",
  origin: [122208.69,487402.66],
  groundHeight: 44.683,
  groundSamplePoints: [[3.3,-3.008],[2.688,-3.703],[3.913,-2.313],[4.088,-3.702]],
  groundNapM: 1.693,
  parts: [
  {
    vertices: [
      [-1.03,3.474,-0.55],
      [3.513,-0.731,-0.55],
      [1.063,-3.51,-0.55],
      [-3.546,0.758,-0.55],
      [1.063,-3.51,10.559],
      [3.513,-0.731,10.808],
      [-3.546,0.758,10.604],
      [-1.03,3.474,10.853],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,4],
      [4,2,1],
      [4,3,2],
      [3,4,6],
      [6,0,3],
      [0,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.063,-3.505],[3.512,-0.726]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.31,0.72],[4.5,6.72,0.65],[7.73,9.94,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.58,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "schippersstraat-6-amsterdam",
  name: "Schippersstraat 6 (Amsterdam)",
  description: "Schippersstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004491?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
