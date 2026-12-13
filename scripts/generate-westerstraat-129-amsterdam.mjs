// Westerstraat 129 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174517",
  origin: [120667.44,487904.68],
  groundHeight: 43.65,
  groundSamplePoints: [[2.806,-7.014],[4.821,-6.326],[0.792,-7.701],[3.146,-8.007]],
  groundNapM: 0.66,
  parts: [
  {
    vertices: [
      [-1.658,-7.099,-0.55],
      [-5.9,5.318,-0.55],
      [0.159,7.74,-0.55],
      [2.179,1.647,-0.55],
      [4.193,2.314,-0.55],
      [6.4,-4.349,-0.55],
      [-4.75,5.778,-0.55],
      [-0.562,-6.724,-0.55],
      [2.179,1.647,6.662],
      [0.159,7.74,6.623],
      [4.193,2.314,6.643],
      [-4.75,5.778,6.673],
      [6.4,-4.349,6.686],
      [-0.562,-6.724,6.754],
      [-5.9,5.318,2.914],
      [-1.658,-7.099,3.233],
    ],
    faces: [
      [3,6,2],
      [3,4,5],
      [3,0,1],
      [6,3,1],
      [3,5,7],
      [0,3,7],
      [2,9,3],
      [8,3,9],
      [3,8,10],
      [10,4,3],
      [6,11,9],
      [9,2,6],
      [4,10,5],
      [12,5,10],
      [12,7,5],
      [7,12,13],
      [14,1,0],
      [0,15,14],
      [15,0,7],
      [7,13,15],
      [1,14,6],
      [11,6,14],
      [13,11,14],
      [14,15,13],
      [8,9,11],
      [12,10,8],
      [11,13,8],
      [12,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.659,-7.111],[6.4,-4.361]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.51,0.508],[4.59,6.01,0.508]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.65,
    sill: true,
    ledge: 4.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-129-amsterdam",
  name: "Westerstraat 129 (Amsterdam)",
  description: "Westerstraat 129 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
