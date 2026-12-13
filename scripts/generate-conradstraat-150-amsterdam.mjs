// Conradstraat 150 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170785",
  origin: [123945.82,487173.86],
  groundHeight: 43.905,
  groundSamplePoints: [[-3.938,4.055],[-3.184,4.81],[-4.692,3.299],[-4.681,4.796]],
  groundNapM: 0.915,
  parts: [
  {
    vertices: [
      [-4.489,1.591,-0.55],
      [-1.473,4.613,-0.55],
      [4.19,-1.108,-0.55],
      [2.768,-2.533,-0.55],
      [3.475,-3.238,-0.55],
      [1.876,-4.841,-0.55],
      [-1.556,-1.373,-0.55],
      [1.493,1.616,-0.55],
      [-4.489,1.591,14.09],
      [-1.556,-1.373,17.071],
      [1.876,-4.841,12.003],
      [3.475,-3.238,12.018],
      [2.768,-2.533,13.056],
      [-1.473,4.613,14.037],
      [1.493,1.616,17.051],
      [4.19,-1.108,13.069],
    ],
    faces: [
      [7,0,1],
      [7,2,3],
      [3,4,5],
      [0,7,6],
      [6,7,3],
      [6,3,5],
      [8,0,6],
      [6,9,8],
      [4,11,10],
      [10,5,4],
      [3,12,11],
      [11,4,3],
      [13,1,0],
      [0,8,13],
      [1,13,7],
      [14,7,13],
      [10,6,5],
      [6,10,9],
      [2,15,12],
      [12,3,2],
      [7,14,15],
      [15,2,7],
      [8,9,14],
      [14,13,8],
      [10,11,12],
      [14,9,12],
      [12,15,14],
      [10,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.474,4.612],[-4.49,1.59]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.97,0.72],[5.05,7.35,0.58],[8.25,10.55,0.58],[11.45,13.75,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.39,
    sill: true,
    ledge: 4.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "conradstraat-150-amsterdam",
  name: "Conradstraat 150 (Amsterdam)",
  description: "Conradstraat 150 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01897/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003128?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
