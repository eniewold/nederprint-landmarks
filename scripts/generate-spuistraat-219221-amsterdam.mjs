// Spuistraat 219–221 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012253831",
  origin: [121107.99,487185.31],
  groundHeight: 43.487,
  groundSamplePoints: [[-5.522,-0.212],[-5.895,-2.065],[-5.149,1.641],[-6.551,-0.005]],
  groundNapM: 0.497,
  parts: [
  {
    vertices: [
      [-3.686,2.993,-0.55],
      [-3.455,3.217,-0.55],
      [3.782,4.233,-0.55],
      [4.891,-2.61,-0.55],
      [-4.947,-4.197,-0.55],
      [-4.737,-3.0,-0.55],
      [-1.322,-3.612,-0.55],
      [4.891,-2.61,18.743],
      [3.782,4.233,18.739],
      [-3.455,3.217,18.863],
      [-1.322,-3.612,18.849],
      [-1.322,-3.612,17.526],
      [-4.947,-4.197,17.573],
      [-3.686,2.993,18.867],
      [-4.737,-3.0,18.904],
      [-1.781,-2.534,18.853],
    ],
    faces: [
      [2,6,1],
      [6,2,3],
      [6,4,5],
      [1,6,0],
      [0,6,5],
      [2,8,3],
      [7,3,8],
      [1,9,8],
      [8,2,1],
      [11,6,3],
      [11,7,10],
      [7,11,3],
      [11,4,6],
      [4,11,12],
      [0,13,9],
      [9,1,0],
      [12,5,4],
      [5,12,14],
      [11,10,15],
      [13,0,5],
      [5,14,13],
      [15,14,12],
      [12,11,15],
      [8,15,7],
      [10,7,15],
      [13,14,15],
      [9,15,8],
      [13,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.683,3.004],[-4.945,-4.185]],
    bays: 3,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.48,5.0,0.79,3,0.45],[6.03,9.43,0.61,3,0.36],[10.45,13.86,0.61,3,0.36],[14.88,18.28,0.61,3,0.36]],
    depth: 0.48,
    bands: [5.59,18.78],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[3.785,4.245],[-3.452,3.228]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.97,0.61,2,0],[4.99,7.52,0.61,2,0],[8.54,11.07,0.61,2,0],[12.09,14.63,0.61,2,0],[15.65,18.18,0.61,2,0]],
    depth: 0.36,
    bands: [18.68],
    sill: false,
    pilasters: 0,
  },
];

// De pui en de hogere verdiepingen hebben een eigen maatvoering.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "spuistraat-219221-amsterdam",
  name: "Spuistraat 219–221 (Amsterdam)",
  description: "De pui en de hogere verdiepingen hebben een eigen maatvoering. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01288/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
