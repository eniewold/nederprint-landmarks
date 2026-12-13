// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244360",
  origin: [123250.93,486330.48],
  groundHeight: 43.982,
  groundSamplePoints: [[3.1,-2.82],[2.552,-3.295],[3.648,-2.345],[3.788,-3.613]],
  groundNapM: 0.992,
  parts: [
  {
    vertices: [
      [3.309,-0.85,-0.55],
      [1.117,-2.75,-0.55],
      [-3.671,-0.018,-0.55],
      [-0.096,3.079,-0.55],
      [1.117,-2.75,2.5],
      [3.309,-0.85,2.35],
      [-0.096,3.079,2.509],
      [-3.671,-0.018,2.754],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[1.12,-2.749],[3.312,-0.85]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.72,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244360-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
