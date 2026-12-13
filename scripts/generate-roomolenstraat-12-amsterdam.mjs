// Roomolenstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175364",
  origin: [121287.94,487960.3],
  groundHeight: 43.258,
  groundSamplePoints: [[-3.368,-5.717],[-4.302,-5.081],[-2.434,-6.352],[-3.959,-6.585]],
  groundNapM: 0.268,
  parts: [
  {
    vertices: [
      [-0.739,-5.878,-0.55],
      [-4.475,-3.334,-0.55],
      [0.355,5.455,-0.55],
      [2.768,3.833,-0.55],
      [3.454,5.083,-0.55],
      [4.791,4.184,-0.55],
      [-4.475,-3.334,10.795],
      [-0.739,-5.878,10.723],
      [3.454,5.083,10.585],
      [2.768,3.833,10.605],
      [4.791,4.184,10.559],
      [0.355,5.455,10.652],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,10],
      [10,5,4],
      [5,10,0],
      [7,0,10],
      [2,11,9],
      [9,3,2],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.477,-3.329],[-0.74,-5.872]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.89,0.72],[4.97,7.06,0.58],[7.96,10.05,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.69,
    sill: true,
    ledge: 4.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "roomolenstraat-12-amsterdam",
  name: "Roomolenstraat 12 (Amsterdam)",
  description: "Roomolenstraat 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004414?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
