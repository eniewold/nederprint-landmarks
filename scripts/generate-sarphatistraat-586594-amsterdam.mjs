// Sarphatistraat 586–594 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170720",
  origin: [123246.18,486384.72],
  groundHeight: 44.433,
  groundSamplePoints: [[-5.323,5.423],[-4.195,6.533],[-6.45,4.314],[-6.059,6.172]],
  groundNapM: 1.443,
  parts: [
  {
    vertices: [
      [2.129,-6.667,-0.55],
      [-6.634,2.242,-0.55],
      [-2.125,6.68,-0.55],
      [-1.796,6.324,-0.55],
      [6.636,-2.232,-0.55],
      [1.526,-6.054,-0.55],
      [-5.926,1.521,-0.55],
      [-4.839,4.008,-0.55],
      [6.114,-1.701,-0.55],
      [-4.839,4.008,15.48],
      [-4.839,4.008,13.091],
      [-5.926,1.521,13.225],
      [-5.926,1.521,15.604],
      [-6.634,2.242,13.089],
      [-2.125,6.68,15.291],
      [1.526,-6.054,15.591],
      [2.129,-6.667,13.047],
      [6.114,-1.701,15.277],
      [-1.796,6.324,15.291],
      [6.636,-2.232,13.072],
    ],
    faces: [
      [7,6,1],
      [7,2,3],
      [0,8,4],
      [8,0,5],
      [8,6,7],
      [8,7,3],
      [6,8,5],
      [9,10,11],
      [11,12,9],
      [1,13,7],
      [10,7,13],
      [10,9,14],
      [2,7,10],
      [10,14,2],
      [16,5,0],
      [5,16,15],
      [3,18,17],
      [17,8,3],
      [16,0,4],
      [4,19,16],
      [8,17,19],
      [19,4,8],
      [14,18,2],
      [3,2,18],
      [13,1,6],
      [6,11,13],
      [11,6,5],
      [11,15,12],
      [15,11,5],
      [16,17,15],
      [17,16,19],
      [11,10,13],
      [14,9,18],
      [15,17,12],
      [9,12,17],
      [18,9,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.636,-2.232],[-2.125,6.68]],
    bays: 5,
    margin: 0.42,
    entrance: 2,
    storeys: [[0.81,4.05,0.57,5,0.37],[5.07,7.59,0.57,5,0],[8.61,11.14,0.57,5,0],[12.16,14.68,0.57,5,0]],
    depth: 0.41,
    bands: [4.64,15.18],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-2.125,6.68],[-6.634,2.242]],
    bays: 3,
    margin: 0.37,
    entrance: -1,
    storeys: [[0.81,4.02,0.57,3,0.37],[5.04,7.55,0.57,3,0],[8.57,11.07,0.57,3,0],[12.09,14.6,0.57,3,0]],
    depth: 0.41,
    bands: [4.61,15.1],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[2.129,-6.667],[6.636,-2.232]],
    bays: 3,
    margin: 0.37,
    entrance: -1,
    storeys: [[0.81,3.8,0.57,3,0.37],[4.82,7.16,0.57,3,0],[8.18,10.52,0.57,3,0],[11.54,13.88,0.57,3,0]],
    depth: 0.41,
    bands: [4.39,14.38],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "sarphatistraat-586594-amsterdam",
  name: "Sarphatistraat 586–594",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00470/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00627/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00467/equirectangular/panorama_4000.jpg"],
});
