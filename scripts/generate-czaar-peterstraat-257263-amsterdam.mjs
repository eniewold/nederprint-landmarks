// Czaar Peterstraat 257–263 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180816",
  origin: [123982.39,487188.6],
  groundHeight: 43.936,
  groundSamplePoints: [[4.044,-3.983],[3.176,-4.845],[4.913,-3.12],[4.784,-4.728]],
  groundNapM: 0.946,
  parts: [
  {
    vertices: [
      [1.357,-4.748,-0.55],
      [-5.009,1.683,-0.55],
      [-3.05,3.628,-0.55],
      [-2.347,2.917,-0.55],
      [-0.832,4.423,-0.55],
      [4.831,-1.299,-0.55],
      [-4.305,0.972,-0.55],
      [-0.686,4.276,-0.55],
      [3.035,-3.081,-0.55],
      [-2.347,2.917,13.005],
      [-3.05,3.628,13.007],
      [-0.832,4.423,13.067],
      [-5.009,1.683,12.926],
      [-4.305,0.972,12.924],
      [-0.686,4.276,14.169],
      [-0.686,4.276,13.067],
      [-2.567,2.558,12.993],
      [-2.567,2.558,17.487],
      [4.831,-1.299,14.041],
      [-4.305,0.972,14.056],
      [1.357,-4.748,13.883],
      [3.035,-3.081,17.338],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [7,5,8],
      [8,0,6],
      [1,3,6],
      [3,7,8],
      [8,6,3],
      [2,10,9],
      [9,3,2],
      [3,9,4],
      [11,4,9],
      [13,1,6],
      [1,13,12],
      [1,12,2],
      [10,2,12],
      [16,17,14],
      [14,15,16],
      [4,11,15],
      [15,7,4],
      [15,14,18],
      [5,7,15],
      [15,18,5],
      [13,19,16],
      [17,16,19],
      [13,6,0],
      [13,20,19],
      [20,13,0],
      [20,0,8],
      [8,21,20],
      [18,8,5],
      [8,18,21],
      [9,10,16],
      [15,11,9],
      [13,16,12],
      [12,16,10],
      [15,9,16],
      [20,21,17],
      [17,19,20],
      [14,17,21],
      [21,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.356,-4.75],[4.83,-1.3]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.06,0.532],[5.14,7.51,0.532],[8.41,10.78,0.532],[11.68,14.05,0.532]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.69,
    sill: true,
    ledge: 4.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-257263-amsterdam",
  name: "Czaar Peterstraat 257–263 (Amsterdam)",
  description: "Czaar Peterstraat 257–263 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00002/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
