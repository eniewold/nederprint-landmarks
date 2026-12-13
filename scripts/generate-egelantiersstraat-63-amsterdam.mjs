// Egelantiersstraat 63 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172900",
  origin: [120633.53,487758.96],
  groundHeight: 43.393,
  groundSamplePoints: [[-1.942,5.506],[-4.024,4.782],[0.139,6.229],[-2.287,6.497]],
  groundNapM: 0.403,
  parts: [
  {
    vertices: [
      [5.617,-2.817,-0.55],
      [-2.582,-5.666,-0.55],
      [-5.661,2.791,-0.55],
      [2.664,5.684,-0.55],
      [0.296,4.861,-0.55],
      [3.259,3.973,-0.55],
      [2.664,5.684,9.722],
      [0.296,4.861,9.708],
      [0.296,4.861,11.405],
      [0.997,3.205,11.409],
      [-5.661,2.791,11.328],
      [-2.582,-5.666,11.341],
      [3.259,3.973,11.438],
      [5.617,-2.817,11.446],
    ],
    faces: [
      [1,2,4],
      [4,3,5],
      [5,0,1],
      [1,4,5],
      [4,7,3],
      [6,3,7],
      [8,9,7],
      [10,2,1],
      [1,11,10],
      [3,6,5],
      [12,5,6],
      [11,1,0],
      [0,13,11],
      [2,10,7],
      [7,4,2],
      [8,7,10],
      [5,12,0],
      [13,0,12],
      [7,9,6],
      [12,6,9],
      [10,11,9],
      [9,8,10],
      [13,12,9],
      [13,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.664,5.677],[-5.662,2.784]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.18,0.645],[4.37,6.45,0.645],[7.46,9.55,0.645]],
    depth: 0.41,
    arch: 0,
    crown: 10.19,
    sill: false,
    ledge: 3.7,
  },
  {
    line: [[-2.583,-5.673],[5.617,-2.824]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.65,0.638],[3.84,5.44,0.638],[6.45,8.06,0.638],[9.07,10.68,0.638]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-63-amsterdam",
  name: "Egelantiersstraat 63 (Amsterdam)",
  description: "Egelantiersstraat 63 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00860/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
