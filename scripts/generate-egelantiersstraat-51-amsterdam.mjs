// Egelantiersstraat 51 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173693",
  origin: [120669.39,487768.14],
  groundHeight: 43.451,
  groundSamplePoints: [[-2.797,8.351],[-3.946,7.969],[-1.647,8.734],[-3.128,9.348]],
  groundNapM: 0.461,
  parts: [
  {
    vertices: [
      [-0.071,7.843,-0.55],
      [2.705,-0.026,-0.55],
      [0.456,-0.133,-0.55],
      [0.438,-0.085,-0.55],
      [-1.837,-0.95,-0.55],
      [-2.107,-0.236,-0.55],
      [-2.354,-0.246,-0.55],
      [-4.668,6.314,-0.55],
      [2.497,-0.099,-0.55],
      [-2.189,7.138,-0.55],
      [-0.071,7.843,10.147],
      [-2.189,7.138,14.19],
      [-4.668,6.314,9.862],
      [-2.354,-0.246,9.851],
      [-2.107,-0.236,10.242],
      [0.456,-0.133,14.303],
      [2.497,-0.099,10.816],
      [0.438,-0.085,14.302],
      [-1.837,-0.95,10.269],
      [2.705,-0.026,10.416],
    ],
    faces: [
      [8,2,3],
      [3,4,5],
      [5,6,7],
      [3,0,1],
      [1,8,3],
      [9,5,7],
      [0,3,9],
      [5,9,3],
      [9,11,10],
      [10,0,9],
      [7,12,9],
      [11,9,12],
      [13,7,6],
      [7,13,12],
      [13,6,5],
      [5,14,13],
      [16,2,8],
      [2,16,15],
      [17,3,2],
      [2,15,17],
      [18,4,3],
      [3,17,18],
      [14,5,4],
      [4,18,14],
      [19,8,1],
      [8,19,16],
      [0,10,1],
      [19,1,10],
      [14,18,17],
      [17,11,12],
      [12,13,14],
      [14,17,12],
      [15,16,17],
      [10,11,16],
      [19,10,16],
      [17,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.072,7.835],[-4.669,6.306]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.21,0.526],[4.29,5.83,0.526],[6.73,8.28,0.526],[9.18,10.73,0.526]],
    depth: 0.41,
    arch: 0,
    crown: 11.09,
    sill: true,
    ledge: 3.45,
    top: {"center":2.42,"width":3.76,"peak":15.5,"eave":10.94,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-51-amsterdam",
  name: "Egelantiersstraat 51 (Amsterdam)",
  description: "Egelantiersstraat 51 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00867/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
