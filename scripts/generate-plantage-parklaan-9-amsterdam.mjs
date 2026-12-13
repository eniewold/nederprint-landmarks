// Plantage Parklaan 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170495",
  origin: [122446.26,486657.3],
  groundHeight: 43.668,
  groundSamplePoints: [[-6.43,5.134],[-5.037,7.588],[-7.822,2.68],[-7.343,5.652]],
  groundNapM: 0.678,
  parts: [
  {
    vertices: [
      [-8.041,-0.427,-0.55],
      [-2.469,9.389,-0.55],
      [9.236,2.737,-0.55],
      [2.351,-9.38,-0.55],
      [-8.917,-2.977,-0.55],
      [-8.002,-0.561,-0.55],
      [-7.952,-0.475,-0.55],
      [3.601,-7.18,-0.55],
      [-7.705,-0.718,-0.55],
      [-8.041,-0.427,14.631],
      [-7.952,-0.475,14.63],
      [-7.598,-0.532,14.629],
      [-7.598,-0.532,12.947],
      [3.601,-7.18,12.833],
      [3.601,-7.18,14.551],
      [9.236,2.737,14.563],
      [-2.469,9.389,14.642],
      [-8.917,-2.977,12.9],
      [2.351,-9.38,12.79],
      [-7.705,-0.718,12.943],
      [-8.002,-0.561,14.63],
      [-7.705,-0.718,14.628],
    ],
    faces: [
      [7,3,4],
      [8,5,6],
      [6,0,1],
      [8,2,7],
      [7,4,8],
      [8,6,1],
      [2,8,1],
      [10,0,6],
      [0,10,9],
      [14,12,13],
      [12,14,11],
      [1,16,15],
      [15,2,1],
      [18,4,3],
      [4,18,17],
      [17,8,4],
      [8,17,19],
      [10,6,5],
      [5,20,10],
      [19,5,8],
      [19,21,20],
      [5,19,20],
      [9,1,0],
      [1,9,16],
      [12,11,21],
      [21,19,12],
      [2,15,13],
      [13,7,2],
      [14,13,15],
      [7,13,18],
      [18,3,7],
      [20,21,10],
      [16,9,11],
      [14,15,11],
      [11,10,21],
      [16,11,15],
      [10,11,9],
      [19,17,13],
      [13,12,19],
      [18,13,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.47,9.375],[-8.041,-0.44]],
    bays: 5,
    margin: 0.42,
    entrance: 3,
    storeys: [[0.84,5.15,0.61,5,0.32],[6.17,9.56,0.61,5,0],[10.58,13.98,0.61,5,0]],
    depth: 0.48,
    bands: [5.74,14.48],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[2.351,-9.393],[9.236,2.724]],
    bays: 4,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.83,0.61,4,0.34],[4.85,7.22,0.61,4,0],[8.24,10.6,0.61,4,0],[11.62,13.98,0.61,4,0]],
    depth: 0.36,
    bands: [14.48],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-7.705,-0.718],[-8.917,-2.977]],
    bays: 1,
    margin: 0.35,
    entrance: -1,
    storeys: [[0.81,3.31,0.61,1,0.34],[4.33,6.3,0.61,1,0],[7.32,9.29,0.61,1,0],[10.31,12.28,0.61,1,0]],
    depth: 0.36,
    bands: [12.78],
    sill: false,
    pilasters: 0,
  },
];

// De raamassen volgen de huizenrij, met een afzonderlijk geplaatste entree en verdiepinglijsten.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "plantage-parklaan-9-amsterdam",
  name: "Plantage Parklaan 9 (Amsterdam)",
  description: "De raamassen volgen de huizenrij, met een afzonderlijk geplaatste entree en verdiepinglijsten. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004541?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02125/equirectangular/panorama_4000.jpg"],
});
