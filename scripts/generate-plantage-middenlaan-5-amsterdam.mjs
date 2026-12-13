// Plantage Middenlaan 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012181444",
  origin: [122493.02,486705.16],
  groundHeight: 43.588,
  groundSamplePoints: [[-3.501,-6.329],[-4.02,-7.243],[-5.637,-6.325],[-2.402,-8.16]],
  groundNapM: 0.598,
  parts: [
  {
    vertices: [
      [6.031,2.863,-0.55],
      [0.401,-6.977,-0.55],
      [0.301,-6.908,-0.55],
      [-6.07,-3.306,-0.55],
      [0.686,8.5,-0.55],
      [1.41,8.087,-0.55],
      [0.782,6.991,-0.55],
      [1.495,6.582,-0.55],
      [1.01,5.736,-0.55],
      [2.752,4.739,-0.55],
      [-2.858,-5.122,-0.55],
      [1.01,5.736,14.258],
      [1.495,6.582,14.261],
      [0.782,6.991,13.548],
      [1.41,8.087,13.552],
      [0.686,8.5,12.828],
      [-6.07,-3.306,12.783],
      [0.301,-6.908,12.998],
      [0.401,-6.977,12.898],
      [-2.858,-5.122,15.991],
      [6.031,2.863,12.886],
      [2.752,4.739,16.002],
    ],
    faces: [
      [2,0,1],
      [8,3,6],
      [6,4,5],
      [6,7,8],
      [0,2,9],
      [4,6,3],
      [10,9,2],
      [3,8,10],
      [9,10,8],
      [7,12,11],
      [11,8,7],
      [6,13,7],
      [12,7,13],
      [5,14,13],
      [13,6,5],
      [4,15,5],
      [14,5,15],
      [16,4,3],
      [4,16,15],
      [18,2,1],
      [2,18,17],
      [17,10,2],
      [10,17,19],
      [0,20,1],
      [18,1,20],
      [9,21,20],
      [20,0,9],
      [16,3,10],
      [10,19,16],
      [8,11,9],
      [21,9,11],
      [15,16,13],
      [13,14,15],
      [11,12,13],
      [19,21,11],
      [13,16,11],
      [19,11,16],
      [18,20,17],
      [21,19,17],
      [21,17,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.071,-3.32],[0.4,-6.99]],
    bays: 3,
    margin: 0.42,
    entrance: 2,
    storeys: [[0.84,4.88,0.61,3,0.32],[5.9,9.03,0.61,3,0],[10.05,13.18,0.61,3,0]],
    depth: 0.48,
    bands: [5.47,13.68],
    sill: true,
    pilasters: 3,
  },
  {
    line: [[6.031,2.85],[1.01,5.722]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.8,0.61,2,0.34],[4.82,7.16,0.61,2,0],[8.18,10.52,0.61,2,0],[11.54,13.88,0.61,2,0]],
    depth: 0.36,
    bands: [14.38],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "plantage-middenlaan-5-amsterdam",
  name: "Plantage Middenlaan 5 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01029/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
