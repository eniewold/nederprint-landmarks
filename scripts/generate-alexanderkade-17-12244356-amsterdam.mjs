// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244356",
  origin: [123260.62,486323.42],
  groundHeight: 44.006,
  groundSamplePoints: [[0.441,3.928],[1.161,3.847],[-0.28,4.008],[0.558,4.971]],
  groundNapM: 1.016,
  parts: [
  {
    vertices: [
      [-1.153,2.747,-0.55],
      [1.728,2.424,-0.55],
      [1.152,-2.742,-0.55],
      [-1.731,-2.421,-0.55],
      [1.728,2.424,2.381],
      [-1.153,2.747,2.382],
      [1.152,-2.742,2.55],
      [-1.731,-2.421,2.551],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.727,-2.421],[1.155,-2.742]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.86,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244356-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
