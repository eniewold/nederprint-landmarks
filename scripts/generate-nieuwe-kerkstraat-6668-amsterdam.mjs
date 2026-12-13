// Nieuwe Kerkstraat 66–68 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169733",
  origin: [122165.33,486342.15],
  groundHeight: 44.912,
  groundSamplePoints: [[-2.287,7.673],[0.706,8.564],[-5.28,6.781],[-2.587,8.679]],
  groundNapM: 1.922,
  parts: [
  {
    vertices: [
      [7.89,-4.598,-0.55],
      [-4.08,-8.17,-0.55],
      [-7.89,4.598,-0.55],
      [4.082,8.164,-0.55],
      [-6.719,4.948,-0.55],
      [-0.11,6.916,-0.55],
      [4.082,8.164,13.896],
      [-0.11,6.916,11.008],
      [-0.11,6.916,13.901],
      [0.131,4.95,11.314],
      [0.131,4.95,13.896],
      [-7.89,4.598,13.91],
      [-4.08,-8.17,13.873],
      [7.89,-4.598,13.859],
      [-6.719,4.948,11.119],
      [-5.819,2.915,13.902],
      [-5.819,2.915,11.453],
      [-6.719,4.948,13.909],
    ],
    faces: [
      [1,2,4],
      [0,5,3],
      [5,0,1],
      [5,1,4],
      [7,8,6],
      [3,5,7],
      [7,6,3],
      [8,7,9],
      [9,10,8],
      [12,2,1],
      [2,12,11],
      [3,6,13],
      [13,0,3],
      [13,1,0],
      [1,13,12],
      [4,14,7],
      [7,5,4],
      [14,17,16],
      [15,16,17],
      [16,15,10],
      [10,9,16],
      [2,11,14],
      [14,4,2],
      [17,14,11],
      [7,14,9],
      [16,9,14],
      [6,8,10],
      [12,13,10],
      [17,11,15],
      [6,10,13],
      [12,15,11],
      [12,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.084,8.162],[-7.888,4.596]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.97,0.676],[4.16,6.09,0.65],[7.1,9.03,0.65],[10.04,11.97,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.61,
    sill: false,
    ledge: 3.49,
  },
  {
    line: [[-4.077,-8.173],[7.893,-4.6]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.27,0.676],[4.46,6.7,0.65],[7.71,9.94,0.65],[10.95,13.18,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-6668-amsterdam",
  name: "Nieuwe Kerkstraat 66–68 (Amsterdam)",
  description: "Nieuwe Kerkstraat 66–68 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02551/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
