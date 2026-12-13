// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244358",
  origin: [123254.9,486323.52],
  groundHeight: 43.311,
  groundSamplePoints: [[-0.38,-3.39],[0.291,-3.465],[-1.051,-3.315],[-0.496,-4.434]],
  groundNapM: 0.321,
  parts: [
  {
    vertices: [
      [1.108,-2.198,-0.55],
      [-1.575,-1.9,-0.55],
      [-1.117,2.205,-0.55],
      [1.566,1.906,-0.55],
      [-1.575,-1.9,3.299],
      [1.108,-2.198,3.215],
      [1.566,1.906,3.061],
      [-1.117,2.205,3.145],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.572,-1.899],[1.111,-2.198]],
    margin: 0.42,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.55,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244358-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
