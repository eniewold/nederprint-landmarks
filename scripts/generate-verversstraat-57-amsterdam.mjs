// Verversstraat 57 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178102",
  origin: [121761.06,486900.63],
  groundHeight: 44.151,
  groundSamplePoints: [[-3.667,2.27],[-5.288,0.047],[-2.046,4.492],[-4.515,2.888]],
  groundNapM: 1.161,
  parts: [
  {
    vertices: [
      [0.667,5.919,-0.55],
      [5.927,2.42,-0.55],
      [2.654,-2.069,-0.55],
      [1.822,-1.513,-0.55],
      [-1.267,-6.06,-0.55],
      [-5.818,-2.972,-0.55],
      [5.927,2.42,16.27],
      [0.667,5.919,16.407],
      [-5.818,-2.972,16.311],
      [-1.267,-6.06,16.191],
      [1.822,-1.513,16.243],
      [2.654,-2.069,16.221],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [9,5,4],
      [5,9,8],
      [3,10,9],
      [9,4,3],
      [11,3,2],
      [3,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.666,5.919],[-5.819,-2.971]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.56,0.536],[4.64,6.72,0.536],[7.62,9.69,0.536],[10.59,12.67,0.536],[13.57,15.64,0.536]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.28,
    sill: false,
    ledge: 4.08,
  },
  {
    line: [[-1.268,-6.061],[1.822,-1.513]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.53,0.593],[4.61,6.67,0.58],[7.57,9.62,0.58],[10.52,12.58,0.58],[13.48,15.53,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "verversstraat-57-amsterdam",
  name: "Verversstraat 57 (Amsterdam)",
  description: "Verversstraat 57 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/09/15/TMX7316010203-002310/pano_0001_000805/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005281?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
