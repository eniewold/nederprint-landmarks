// Onkelboerensteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182321",
  origin: [121771.29,487072.14],
  groundHeight: 43.682,
  groundSamplePoints: [[1.662,3.792],[0.371,4.314],[2.954,3.27],[2.056,4.766]],
  groundNapM: 0.692,
  parts: [
  {
    vertices: [
      [3.74,1.498,-0.55],
      [1.413,-3.586,-0.55],
      [-3.723,-1.437,-0.55],
      [-1.425,3.584,-0.55],
      [-1.38,3.519,-0.55],
      [-3.249,-0.403,-0.55],
      [-2.496,1.243,-0.55],
      [2.617,-0.955,-0.55],
      [1.856,-2.619,-0.55],
      [-1.38,3.519,11.056],
      [-1.425,3.584,11.026],
      [3.74,1.498,10.923],
      [-2.496,1.243,12.893],
      [-3.249,-0.403,11.577],
      [1.413,-3.586,9.354],
      [1.856,-2.619,11.549],
      [-3.723,-1.437,9.229],
      [2.617,-0.955,12.879],
    ],
    faces: [
      [4,6,3],
      [4,0,7],
      [5,8,1],
      [1,2,5],
      [7,6,4],
      [6,7,8],
      [8,5,6],
      [3,10,4],
      [9,4,10],
      [4,9,11],
      [11,0,4],
      [13,6,5],
      [6,13,12],
      [8,15,14],
      [14,1,8],
      [10,3,6],
      [6,12,10],
      [16,2,1],
      [1,14,16],
      [16,5,2],
      [5,16,13],
      [0,11,7],
      [17,7,11],
      [7,17,15],
      [15,8,7],
      [13,16,14],
      [14,15,13],
      [9,10,12],
      [17,11,9],
      [9,12,17],
      [12,13,15],
      [15,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.739,1.497],[-1.426,3.584]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.64,0.599],[3.83,5.43,0.599],[6.44,8.04,0.599],[9.05,10.65,0.599]],
    depth: 0.41,
    arch: 0,
    crown: 11.29,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "onkelboerensteeg-4-amsterdam",
  name: "Onkelboerensteeg 4 (Amsterdam)",
  description: "Onkelboerensteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004719?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
