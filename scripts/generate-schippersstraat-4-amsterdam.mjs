// Schippersstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181938",
  origin: [122211.16,487405.34],
  groundHeight: 44.743,
  groundSamplePoints: [[4.073,-3.718],[3.474,-4.386],[4.671,-3.051],[3.291,-3.017]],
  groundNapM: 1.753,
  parts: [
  {
    vertices: [
      [-3.5,0.794,-0.55],
      [-1.064,3.425,-0.55],
      [3.485,-0.786,-0.55],
      [1.089,-3.455,-0.55],
      [-2.013,-0.582,-0.55],
      [-0.351,2.766,-0.55],
      [2.161,-2.26,-0.55],
      [-3.5,0.794,10.839],
      [-2.013,-0.582,11.203],
      [-2.013,-0.582,11.326],
      [-1.357,0.739,13.801],
      [-1.357,0.739,11.437],
      [-1.98,-0.517,11.332],
      [1.089,-3.455,10.772],
      [-1.064,3.425,11.374],
      [-0.351,2.766,11.607],
      [-0.351,2.766,10.777],
      [-0.613,2.239,11.563],
      [3.485,-0.786,10.93],
      [2.161,-2.26,13.673],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [7,0,4],
      [8,9,7],
      [7,4,8],
      [10,11,12],
      [8,12,9],
      [13,4,3],
      [4,13,8],
      [7,1,0],
      [1,7,14],
      [1,14,16],
      [16,5,1],
      [15,16,14],
      [15,17,16],
      [11,10,17],
      [5,16,2],
      [18,2,16],
      [6,19,13],
      [13,3,6],
      [2,18,6],
      [19,6,18],
      [9,12,7],
      [14,7,17],
      [17,15,14],
      [11,7,12],
      [17,7,11],
      [13,19,10],
      [12,8,13],
      [13,10,12],
      [17,10,19],
      [18,16,19],
      [17,19,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.089,-3.45],[3.484,-0.781]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.75,0.72],[3.94,5.64,0.65],[6.65,8.36,0.65],[9.37,11.08,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.72,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "schippersstraat-4-amsterdam",
  name: "Schippersstraat 4 (Amsterdam)",
  description: "Schippersstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004491?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
