// Rozengracht 241 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168906",
  origin: [120146.1,487237.24],
  groundHeight: 44.461,
  groundSamplePoints: [[-2.162,5.915],[-0.856,6.392],[-3.467,5.438],[-2.522,6.901]],
  groundNapM: 1.471,
  parts: [
  {
    vertices: [
      [-4.308,3.681,-0.55],
      [0.914,5.588,-0.55],
      [4.308,-3.701,-0.55],
      [-0.914,-5.61,-0.55],
      [0.914,5.588,14.11],
      [-4.308,3.681,14.098],
      [4.308,-3.701,14.25],
      [-0.914,-5.61,14.238],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[0.913,5.601],[-4.31,3.693]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.14,0.598],[4.66,6.89,0.58],[7.79,10.02,0.58],[10.92,13.15,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.07,
    sill: true,
    ledge: 4.38,
  },
  {
    line: [[-0.915,-5.597],[4.307,-3.688]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.91,0.598],[4.99,7.24,0.58],[8.14,10.4,0.58],[11.3,13.56,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-241-amsterdam",
  name: "Rozengracht 241 (Amsterdam)",
  description: "Rozengracht 241 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00379/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
