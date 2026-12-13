// Marnixstraat 104 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185767",
  origin: [120389.4,487980.94],
  groundHeight: 44.593,
  groundSamplePoints: [[4.603,-1.865],[5.124,-0.544],[4.082,-3.186],[5.58,-2.25]],
  groundNapM: 1.603,
  parts: [
  {
    vertices: [
      [2.304,-4.01,-0.55],
      [-3.756,-1.666,-0.55],
      [-2.96,0.311,-0.55],
      [-4.181,0.811,-0.55],
      [-3.121,3.535,-0.55],
      [-1.891,3.144,-0.55],
      [-1.719,3.6,-0.55],
      [4.389,1.274,-0.55],
      [-0.375,3.089,-0.55],
      [-3.208,-0.306,-0.55],
      [-1.891,3.144,2.673],
      [-3.121,3.535,2.059],
      [-1.719,3.6,2.67],
      [-0.375,3.089,3.355],
      [-3.756,-1.666,3.323],
      [2.304,-4.01,3.49],
      [-4.181,0.811,2.061],
      [-2.96,0.311,2.689],
      [-3.208,-0.306,2.686],
      [-3.208,-0.306,3.322],
      [-1.331,0.631,3.357],
      [4.389,1.274,3.486],
    ],
    faces: [
      [2,3,4],
      [5,6,8],
      [8,7,0],
      [0,1,9],
      [2,4,5],
      [2,8,0],
      [0,9,2],
      [8,2,5],
      [4,11,5],
      [10,5,11],
      [12,6,5],
      [5,10,12],
      [6,12,8],
      [13,8,12],
      [14,1,0],
      [0,15,14],
      [16,3,2],
      [2,17,16],
      [11,4,3],
      [3,16,11],
      [18,2,9],
      [2,18,17],
      [19,20,18],
      [7,21,0],
      [15,0,21],
      [18,9,1],
      [18,14,19],
      [14,18,1],
      [8,13,7],
      [21,7,13],
      [15,21,20],
      [19,14,20],
      [13,20,21],
      [15,20,14],
      [17,18,20],
      [11,16,17],
      [13,12,10],
      [17,20,10],
      [10,11,17],
      [13,10,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.305,-4.012],[4.389,1.273]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.8,0.608]],
    depth: 0.41,
    arch: 0,
    crown: 3.44,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-104-12185767-amsterdam",
  name: "Marnixstraat 104 (Amsterdam)",
  description: "Marnixstraat 104 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
