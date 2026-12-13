// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244364",
  origin: [123271.68,486333.98],
  groundHeight: 43.979,
  groundSamplePoints: [[-2.796,-2.781],[-2.284,-3.295],[-3.307,-2.267],[-3.54,-3.521]],
  groundNapM: 0.989,
  parts: [
  {
    vertices: [
      [0.821,2.866,-0.55],
      [2.868,0.81,-0.55],
      [-0.82,-2.858,-0.55],
      [-2.865,-0.802,-0.55],
      [2.868,0.81,2.792],
      [0.821,2.866,2.803],
      [-0.82,-2.858,2.674],
      [-2.865,-0.802,2.685],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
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
    line: [[-2.861,-0.801],[-0.816,-2.857]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.01,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244364-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
