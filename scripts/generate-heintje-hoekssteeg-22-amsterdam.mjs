// Heintje Hoekssteeg 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171501",
  origin: [121751.21,487593.15],
  groundHeight: 44.084,
  groundSamplePoints: [[3.07,5.0],[2.13,5.544],[4.01,4.456],[3.596,5.909]],
  groundNapM: 1.094,
  parts: [
  {
    vertices: [
      [-4.39,-2.612,-0.55],
      [0.514,4.922,-0.55],
      [4.275,2.747,-0.55],
      [0.124,-4.401,-0.55],
      [-0.665,-3.943,-0.55],
      [-1.541,-4.45,-0.55],
      [-1.683,1.546,-0.55],
      [-0.231,3.778,-0.55],
      [-0.665,-3.943,4.509],
      [0.124,-4.401,4.507],
      [-4.39,-2.612,4.524],
      [-1.541,-4.45,4.518],
      [0.514,4.922,4.434],
      [-0.231,3.778,4.447],
      [-0.067,3.683,12.385],
      [-0.067,3.683,4.447],
      [-0.231,3.778,12.407],
      [4.275,2.747,4.425],
      [-1.683,1.546,4.474],
      [-1.683,1.546,12.43],
      [-1.061,1.284,4.472],
      [-1.061,1.284,12.352],
    ],
    faces: [
      [4,5,0],
      [2,7,1],
      [6,2,3],
      [4,0,6],
      [2,6,7],
      [3,4,6],
      [9,4,3],
      [4,9,8],
      [11,0,5],
      [0,11,10],
      [8,5,4],
      [5,8,11],
      [12,1,7],
      [7,13,12],
      [13,16,14],
      [14,15,13],
      [1,12,17],
      [17,2,1],
      [2,17,3],
      [9,3,17],
      [18,6,0],
      [0,10,18],
      [13,7,6],
      [18,19,16],
      [18,13,6],
      [13,18,16],
      [21,18,20],
      [18,21,19],
      [15,14,21],
      [21,20,15],
      [16,19,21],
      [21,14,16],
      [12,13,15],
      [8,9,20],
      [10,11,8],
      [20,18,10],
      [12,15,17],
      [17,20,9],
      [20,10,8],
      [15,20,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.274,2.744],[0.514,4.919]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.75,0.72]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.39,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "heintje-hoekssteeg-22-amsterdam",
  name: "Heintje Hoekssteeg 22 (Amsterdam)",
  description: "Heintje Hoekssteeg 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003362?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
