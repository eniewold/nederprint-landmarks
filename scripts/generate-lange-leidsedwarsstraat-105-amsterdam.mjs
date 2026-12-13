// Lange Leidsedwarsstraat 105 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169573",
  origin: [120876.24,486243.82],
  groundHeight: 44.211,
  groundSamplePoints: [[-6.906,-6.335],[-5.621,-7.797],[-8.192,-4.872],[-7.695,-7.028]],
  groundNapM: 1.221,
  parts: [
  {
    vertices: [
      [-3.321,-8.376,-0.55],
      [-5.98,-5.289,-0.55],
      [-8.441,-2.503,-0.55],
      [3.214,8.297,-0.55],
      [8.507,2.587,-0.55],
      [-8.334,-2.623,-0.55],
      [3.214,8.297,12.194],
      [-8.441,-2.503,12.317],
      [-8.334,-2.623,12.316],
      [-5.98,-5.289,12.307],
      [-3.321,-8.376,12.297],
      [-4.602,-0.833,14.748],
      [-4.602,-0.833,12.282],
      [-3.52,-2.045,12.278],
      [-3.52,-2.045,14.408],
      [8.507,2.587,12.172],
      [-1.145,1.992,14.676],
      [-1.145,1.992,12.247],
      [-0.215,1.162,14.416],
      [-0.215,1.162,12.243],
    ],
    faces: [
      [1,4,0],
      [5,2,3],
      [4,1,3],
      [1,5,3],
      [2,7,6],
      [6,3,2],
      [9,5,1],
      [5,9,8],
      [10,1,0],
      [1,10,9],
      [8,2,5],
      [2,8,7],
      [14,12,13],
      [12,14,11],
      [15,0,4],
      [0,15,10],
      [12,11,16],
      [16,17,12],
      [3,6,15],
      [15,4,3],
      [17,16,18],
      [18,19,17],
      [18,13,19],
      [13,18,14],
      [9,10,13],
      [13,12,9],
      [8,9,12],
      [6,7,17],
      [13,10,19],
      [8,12,7],
      [15,19,10],
      [17,7,12],
      [19,15,6],
      [6,17,19],
      [16,11,14],
      [14,18,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.463,-2.518],[-3.321,-8.369]],
    margin: 0.44,
    bays: 3,
    entrance: 2,
    storeys: [[0.65,3.01,0.592],[3.79,5.63,0.592],[7.2,9.05,0.592],[10.06,11.9,0.592]],
    depth: 0.41,
    arch: 0,
    crown: 12.26,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-105-amsterdam",
  name: "Lange Leidsedwarsstraat 105 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 105 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01313/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
