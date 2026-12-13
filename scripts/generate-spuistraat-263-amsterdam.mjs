// Spuistraat 263 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012175588",
  origin: [121085.83,487040.48],
  groundHeight: 43.951,
  groundSamplePoints: [[-4.577,-0.648],[-4.364,0.627],[-4.789,-1.923],[-5.612,-0.475]],
  groundNapM: 0.961,
  parts: [
  {
    vertices: [
      [-2.82,1.696,-0.55],
      [2.535,3.363,-0.55],
      [3.906,-1.047,-0.55],
      [-3.67,-3.404,-0.55],
      [3.226,1.141,-0.55],
      [0.188,-2.204,-0.55],
      [-3.332,-1.377,-0.55],
      [-1.101,2.23,-0.55],
      [3.226,1.141,14.798],
      [2.535,3.363,10.416],
      [-1.101,2.23,10.582],
      [-2.82,1.696,12.808],
      [-3.332,-1.377,12.568],
      [-3.332,-1.377,12.765],
      [-1.101,2.23,12.789],
      [-3.67,-3.404,13.444],
      [-1.116,-1.897,13.217],
      [-1.116,-1.897,12.72],
      [-2.7,-1.525,12.753],
      [-1.11,-0.057,12.751],
      [-1.11,-0.057,14.721],
      [-1.106,1.022,12.769],
      [0.188,-2.204,10.471],
      [0.188,-2.204,13.599],
      [-1.116,-1.897,11.585],
      [-1.114,-1.225,12.731],
      [3.906,-1.047,10.759],
    ],
    faces: [
      [5,4,2],
      [6,5,3],
      [6,0,7],
      [4,7,1],
      [7,5,6],
      [4,5,7],
      [1,9,4],
      [8,4,9],
      [7,10,9],
      [9,1,7],
      [12,0,6],
      [12,13,11],
      [0,12,11],
      [0,11,10],
      [10,7,0],
      [14,10,11],
      [12,6,3],
      [3,15,12],
      [17,18,16],
      [13,12,18],
      [19,20,21],
      [14,21,10],
      [22,3,5],
      [22,23,15],
      [3,22,15],
      [17,16,23],
      [22,24,23],
      [17,23,24],
      [20,19,25],
      [24,25,17],
      [22,5,2],
      [2,26,22],
      [4,8,26],
      [26,2,4],
      [8,9,21],
      [21,20,8],
      [10,21,9],
      [12,15,18],
      [16,18,15],
      [23,16,15],
      [11,13,19],
      [21,14,11],
      [18,17,25],
      [21,11,19],
      [18,25,19],
      [18,19,13],
      [25,8,20],
      [22,25,24],
      [8,22,26],
      [25,22,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.82,1.68],[-3.67,-3.42]],
    bays: 2,
    margin: 0.04,
    entrance: 1,
    storeys: [[0.48,3.28,0.79,2,0.32],[4.3,6.25,0.61,2,0],[7.27,9.21,0.61,2,0],[10.23,12.18,0.61,2,0]],
    depth: 0.48,
    bands: [3.87,12.68],
    sill: true,
    pilasters: 0,
  },
];

// De pui en de hogere verdiepingen hebben een eigen maatvoering.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "spuistraat-263-amsterdam",
  name: "Spuistraat 263 (Amsterdam)",
  description: "De pui en de hogere verdiepingen hebben een eigen maatvoering. Het model heeft 1 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01317/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
