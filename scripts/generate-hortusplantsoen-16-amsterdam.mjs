// Hortusplantsoen 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170439",
  origin: [122346.2,486554.29],
  groundHeight: 43.537,
  groundSamplePoints: [[2.871,2.748],[1.179,3.733],[4.562,1.764],[3.399,3.656]],
  groundNapM: 0.547,
  parts: [
  {
    vertices: [
      [5.574,-0.373,-0.55],
      [-0.891,-2.548,-0.55],
      [-4.428,-2.074,-0.55],
      [-1.189,3.564,-0.55],
      [4.054,-0.884,-0.55],
      [-2.405,-2.345,-0.55],
      [-3.502,-0.462,-0.55],
      [-1.769,2.556,-0.55],
      [-1.189,3.564,14.067],
      [-1.769,2.556,15.86],
      [-2.405,-2.345,15.61],
      [-2.405,-2.345,13.214],
      [-0.891,-2.548,15.648],
      [-4.428,-2.074,13.308],
      [5.574,-0.373,14.012],
      [4.054,-0.884,15.881],
      [-3.502,-0.462,13.342],
      [-3.502,-0.462,15.664],
      [-1.134,-1.538,13.199],
      [-1.134,-1.538,15.688],
    ],
    faces: [
      [6,1,5],
      [5,2,6],
      [4,7,3],
      [3,0,4],
      [7,1,6],
      [1,7,4],
      [8,3,7],
      [7,9,8],
      [11,5,1],
      [11,12,10],
      [12,11,1],
      [11,2,5],
      [2,11,13],
      [3,8,14],
      [14,0,3],
      [14,4,0],
      [4,14,15],
      [16,7,6],
      [16,17,9],
      [7,16,9],
      [19,16,18],
      [16,19,17],
      [11,10,18],
      [19,18,10],
      [12,1,4],
      [4,15,12],
      [13,6,2],
      [6,13,16],
      [8,9,15],
      [15,14,8],
      [19,10,12],
      [9,17,19],
      [12,15,19],
      [9,19,15],
      [11,18,16],
      [16,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.55,-0.4],[-1.2,3.55]],
    bays: 3,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.84,3.89,0.61,3,0],[4.91,7.32,0.61,3,0],[8.34,10.75,0.61,3,0],[11.77,14.18,0.61,3,0]],
    depth: 0.31,
    bands: [4.48,14.68],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-1.191,3.55],[-4.429,-2.088]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,4.11,0.61,2,0],[5.13,7.7,0.61,2,0],[8.72,11.29,0.61,2,0],[12.31,14.88,0.61,2,0]],
    depth: 0.31,
    bands: [15.38],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-4.428,-2.074],[-0.891,-2.548]],
    bays: 1,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.41,0.61,1,0],[4.43,6.46,0.61,1,0],[7.48,9.52,0.61,1,0],[10.54,12.58,0.61,1,0]],
    depth: 0.31,
    bands: [13.08],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-0.891,-2.548],[5.574,-0.373]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,4.17,0.61,2,0],[5.19,7.81,0.61,2,0],[8.83,11.44,0.61,2,0],[12.46,15.08,0.61,2,0]],
    depth: 0.31,
    bands: [15.58],
    sill: false,
    pilasters: 0,
  },
];

// De geknikte rooilijn is per vlak opgemeten.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "hortusplantsoen-16-amsterdam",
  name: "Hortusplantsoen 16 (Amsterdam)",
  description: "De geknikte rooilijn is per vlak opgemeten. Het model heeft 4 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003598?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02844/equirectangular/panorama_4000.jpg"],
});
