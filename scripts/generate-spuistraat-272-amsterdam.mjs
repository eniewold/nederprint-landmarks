// Spuistraat 272 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012171296",
  origin: [121061.17,487051.21],
  groundHeight: 44.252,
  groundSamplePoints: [[4.354,0.692],[4.181,-0.585],[4.527,1.97],[5.394,0.551]],
  groundNapM: 1.262,
  parts: [
  {
    vertices: [
      [-3.82,0.933,-0.55],
      [3.133,3.473,-0.55],
      [3.363,3.443,-0.55],
      [0.04,-2.68,-0.55],
      [-0.025,-2.513,-0.55],
      [-2.249,-3.37,-0.55],
      [2.004,3.061,-0.55],
      [2.671,-1.662,-0.55],
      [-3.026,-1.241,-0.55],
      [3.363,3.443,9.417],
      [3.133,3.473,9.819],
      [-2.249,-3.37,9.727],
      [-0.025,-2.513,9.687],
      [0.04,-2.68,9.427],
      [2.671,-1.662,9.381],
      [2.004,3.061,9.778],
      [2.004,3.061,11.66],
      [2.314,2.284,10.941],
      [-3.82,0.933,9.794],
      [-3.026,-1.241,13.012],
      [0.879,0.249,12.918],
    ],
    faces: [
      [2,6,1],
      [6,2,7],
      [7,3,4],
      [4,5,8],
      [6,8,0],
      [6,7,4],
      [6,4,8],
      [1,10,9],
      [9,2,1],
      [12,5,4],
      [5,12,11],
      [13,4,3],
      [4,13,12],
      [2,9,14],
      [14,7,2],
      [15,16,10],
      [1,6,15],
      [15,10,1],
      [16,15,17],
      [14,3,7],
      [3,14,13],
      [18,0,8],
      [8,19,18],
      [11,8,5],
      [8,11,19],
      [0,18,15],
      [15,6,0],
      [10,16,17],
      [14,9,17],
      [17,20,14],
      [10,17,9],
      [15,18,20],
      [20,17,15],
      [19,20,18],
      [20,19,11],
      [12,13,14],
      [20,11,12],
      [12,14,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.67,-1.681],[3.362,3.428]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.48,3.53,0.79,2,0.32],[4.55,6.55,0.61,2,0],[7.57,9.58,0.61,2,0]],
    depth: 0.48,
    bands: [4.12,10.08],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-2.249,-3.386],[2.67,-1.681]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.53,0.61,2,0.34],[4.55,6.55,0.61,2,0],[7.57,9.58,0.61,2,0]],
    depth: 0.36,
    bands: [10.08],
    sill: false,
    pilasters: 0,
  },
];

// De pui en de hogere verdiepingen hebben een eigen maatvoering.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "spuistraat-272-amsterdam",
  name: "Spuistraat 272 (Amsterdam)",
  description: "De pui en de hogere verdiepingen hebben een eigen maatvoering. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01317/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
