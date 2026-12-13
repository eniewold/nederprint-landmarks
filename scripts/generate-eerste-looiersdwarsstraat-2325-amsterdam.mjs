// Eerste Looiersdwarsstraat 23–25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170057",
  origin: [120544.49,486890.42],
  groundHeight: 43.616,
  groundSamplePoints: [[-4.856,-2.386],[-3.993,-4.567],[-5.719,-0.205],[-5.833,-2.773]],
  groundNapM: 0.626,
  parts: [
  {
    vertices: [
      [-5.326,2.46,-0.55],
      [1.873,6.227,-0.55],
      [5.319,-2.48,-0.55],
      [-1.874,-6.263,-0.55],
      [0.97,-4.766,-0.55],
      [-2.83,3.767,-0.55],
      [-2.83,3.767,12.28],
      [-2.83,3.767,11.87],
      [-5.326,2.46,9.625],
      [1.873,6.227,11.648],
      [-1.335,0.591,12.513],
      [-1.335,0.591,11.852],
      [5.319,-2.48,11.624],
      [-1.874,-6.263,9.688],
      [0.081,-3.757,12.275],
      [0.081,-3.757,11.852],
      [0.97,-4.766,11.83],
      [0.97,-4.766,12.715],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,8,5],
      [7,5,8],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [7,6,11],
      [10,11,6],
      [1,9,12],
      [12,2,1],
      [8,0,3],
      [3,13,8],
      [11,10,14],
      [14,15,11],
      [13,3,4],
      [16,17,13],
      [13,4,16],
      [15,14,16],
      [17,16,14],
      [12,4,2],
      [4,12,16],
      [6,8,10],
      [14,10,13],
      [13,17,14],
      [8,13,10],
      [9,11,12],
      [9,7,11],
      [16,12,15],
      [15,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.327,2.472],[-1.875,-6.251]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.15,0.558],[4.34,6.4,0.558],[7.41,9.46,0.558]],
    depth: 0.41,
    arch: 0,
    crown: 10.1,
    sill: false,
    ledge: 3.67,
  },
  {
    line: [[5.318,-2.467],[1.873,6.24]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.72,0.557],[3.91,5.59,0.557],[6.6,8.28,0.557],[9.29,10.97,0.557]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-looiersdwarsstraat-2325-amsterdam",
  name: "Eerste Looiersdwarsstraat 23–25 (Amsterdam)",
  description: "Eerste Looiersdwarsstraat 23–25 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002552?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
