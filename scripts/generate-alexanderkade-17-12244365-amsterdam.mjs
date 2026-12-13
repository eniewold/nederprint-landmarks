// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244365",
  origin: [123273.73,486331.93],
  groundHeight: 43.99,
  groundSamplePoints: [[-2.8,-2.787],[-3.311,-2.273],[-2.288,-3.301],[-3.544,-3.528]],
  groundNapM: 1.0,
  parts: [
  {
    vertices: [
      [-0.823,-2.864,-0.55],
      [-2.87,-0.808,-0.55],
      [0.818,2.86,-0.55],
      [2.862,0.804,-0.55],
      [-2.87,-0.808,2.66],
      [-0.823,-2.864,2.67],
      [2.862,0.804,2.787],
      [0.818,2.86,2.777],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [5,0,3],
      [3,6,5],
      [1,4,2],
      [7,2,4],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.866,-0.807],[-0.82,-2.863]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.99,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244365-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
