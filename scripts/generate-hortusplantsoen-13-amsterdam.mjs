// Hortusplantsoen 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012183072",
  origin: [122329.98,486559.44],
  groundHeight: 43.544,
  groundSamplePoints: [[3.737,6.375],[4.994,5.652],[2.479,7.098],[4.26,7.285]],
  groundNapM: 0.554,
  parts: [
  {
    vertices: [
      [0.551,6.664,-0.55],
      [5.581,3.774,-0.55],
      [0.213,-5.668,-0.55],
      [-5.988,-4.834,-0.55],
      [3.452,4.997,-0.55],
      [-2.405,-5.316,-0.55],
      [-4.255,-1.787,-0.55],
      [1.518,6.108,-0.55],
      [0.551,6.664,12.189],
      [-4.255,-1.787,12.138],
      [-3.217,-2.274,12.352],
      [-3.217,-2.274,15.432],
      [-4.188,-1.819,12.35],
      [-4.255,-1.787,12.35],
      [-1.212,-3.216,12.356],
      [-1.212,-3.216,16.019],
      [0.213,-5.668,15.135],
      [5.581,3.774,15.111],
      [-5.988,-4.834,12.392],
      [-2.405,-5.316,12.385],
      [-2.405,-5.316,16.024],
      [3.452,4.997,16.0],
      [1.518,6.108,15.407],
    ],
    faces: [
      [4,1,2],
      [6,5,3],
      [6,0,7],
      [6,4,2],
      [5,6,2],
      [4,6,7],
      [9,0,6],
      [0,9,8],
      [10,11,12],
      [13,12,9],
      [11,10,14],
      [14,15,11],
      [1,17,2],
      [16,2,17],
      [9,6,3],
      [9,18,13],
      [18,9,3],
      [15,14,19],
      [19,20,15],
      [19,5,2],
      [19,16,20],
      [16,19,2],
      [19,3,5],
      [3,19,18],
      [7,22,4],
      [21,4,22],
      [4,21,17],
      [17,1,4],
      [0,8,7],
      [22,7,8],
      [12,13,18],
      [14,10,19],
      [18,19,10],
      [12,18,10],
      [22,11,15],
      [15,21,22],
      [12,8,9],
      [22,12,11],
      [8,12,22],
      [16,17,15],
      [15,20,16],
      [21,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.579,3.759],[0.549,6.65]],
    bays: 3,
    margin: 0.11,
    entrance: 1,
    storeys: [[0.84,4.08,0.61,3,0.32],[5.1,7.64,0.61,3,0],[8.66,11.21,0.61,3,0],[12.23,14.78,0.61,3,0]],
    depth: 0.48,
    bands: [4.67,15.28],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-5.988,-4.834],[0.213,-5.668]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,4.41,0.61,2,0.34],[5.43,8.1,0.61,2,0],[9.12,11.78,0.61,2,0]],
    depth: 0.36,
    bands: [12.28],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "hortusplantsoen-13-amsterdam",
  name: "Hortusplantsoen 13 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02857/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003598?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
