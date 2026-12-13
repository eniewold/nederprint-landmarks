// Oudebrugsteeg 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178248",
  origin: [121556.71,487679.64],
  groundHeight: 44.61,
  groundSamplePoints: [[-3.572,-5.367],[-2.612,-5.926],[-4.531,-4.807],[-4.101,-6.274]],
  groundNapM: 1.62,
  parts: [
  {
    vertices: [
      [-4.81,-3.097,-0.55],
      [1.135,5.487,-0.55],
      [4.755,2.905,-0.55],
      [-0.972,-5.336,-0.55],
      [-1.08,-5.367,-0.55],
      [1.135,5.487,8.356],
      [-4.81,-3.097,8.374],
      [-1.08,-5.367,8.3],
      [-0.972,-5.336,8.299],
      [4.755,2.905,8.282],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [5,1,0],
      [0,6,5],
      [7,0,4],
      [0,7,6],
      [8,4,3],
      [4,8,7],
      [1,5,9],
      [9,2,1],
      [2,9,3],
      [8,3,9],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.811,-3.081],[-0.972,-5.32]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.43,0.72],[5.51,7.63,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.27,
    sill: true,
    ledge: 4.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudebrugsteeg-24-amsterdam",
  name: "Oudebrugsteeg 24 (Amsterdam)",
  description: "Oudebrugsteeg 24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004769?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
