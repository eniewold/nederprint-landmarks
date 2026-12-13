// Oudezijds Achterburgwal 231 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012180205",
  origin: [121491.04,486940.08],
  groundHeight: 44.215,
  groundSamplePoints: [[-6.518,1.542],[-5.775,2.893],[-7.261,0.191],[-7.438,2.048]],
  groundNapM: 1.225,
  parts: [
  {
    vertices: [
      [-3.853,3.584,-0.55],
      [6.36,1.306,-0.55],
      [5.396,-3.041,-0.55],
      [-6.825,-1.821,-0.55],
      [-6.064,-0.439,-0.55],
      [-6.712,-1.616,-0.55],
      [-0.017,2.728,-0.55],
      [6.245,0.789,-0.55],
      [-6.621,-1.627,11.667],
      [-6.621,-1.627,5.643],
      [-6.712,-1.616,5.605],
      [-6.712,-1.616,11.668],
      [-6.825,-1.821,11.399],
      [6.36,1.306,16.449],
      [-0.017,2.728,16.453],
      [5.396,-3.041,11.565],
      [6.245,0.789,16.421],
      [-5.759,-0.494,11.957],
      [-5.759,-0.494,5.746],
      [-6.206,-1.405,5.759],
      [-6.206,-1.405,11.998],
      [-3.853,3.584,11.669],
      [-6.064,-0.439,5.616],
      [-6.064,-0.439,11.585],
      [-0.714,1.53,16.384],
    ],
    faces: [
      [4,0,6],
      [6,1,7],
      [5,2,3],
      [2,4,6],
      [2,6,7],
      [4,2,5],
      [10,11,9],
      [8,9,11],
      [10,5,3],
      [10,12,11],
      [12,10,3],
      [6,14,13],
      [13,1,6],
      [12,3,2],
      [2,15,12],
      [1,13,16],
      [16,7,1],
      [7,16,15],
      [15,2,7],
      [17,18,19],
      [19,20,17],
      [0,21,6],
      [14,6,21],
      [9,8,19],
      [20,19,8],
      [10,4,5],
      [4,10,22],
      [22,0,4],
      [22,23,21],
      [0,22,21],
      [23,22,18],
      [18,17,23],
      [16,13,14],
      [14,24,16],
      [8,11,12],
      [24,15,16],
      [15,24,20],
      [20,8,12],
      [15,20,12],
      [9,19,10],
      [22,10,19],
      [18,22,19],
      [17,20,24],
      [24,14,21],
      [21,23,17],
      [17,24,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.849,3.594],[-6.821,-1.811]],
    bays: 3,
    margin: 0.29,
    entrance: 0,
    storeys: [[0.84,4.34,0.61,3,0.32],[5.36,7.96,0.61,3,0],[8.98,11.58,0.61,3,0]],
    depth: 0.48,
    bands: [4.93,12.08],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-6.825,-1.821],[5.396,-3.041]],
    bays: 4,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,4.3,0.61,4,0.34],[5.32,7.89,0.61,4,0],[8.91,11.48,0.61,4,0]],
    depth: 0.36,
    bands: [11.98],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "oudezijds-achterburgwal-231-amsterdam",
  name: "Oudezijds Achterburgwal 231",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01359/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
