// Pieter Vlamingstraat 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012094063",
  origin: [123516.93,486389.24],
  groundHeight: 43.358,
  groundSamplePoints: [[-0.905,6.761],[-1.212,7.766],[-2.102,6.396],[-2.408,7.401]],
  groundNapM: 0.368,
  parts: [
  {
    vertices: [
      [4.089,-4.361,-0.55],
      [-0.656,-5.945,-0.55],
      [-4.105,4.374,-0.55],
      [0.646,5.939,-0.55],
      [-0.985,-4.96,-0.55],
      [-3.723,3.232,-0.55],
      [1.034,4.778,-0.55],
      [3.777,-3.425,-0.55],
      [1.034,4.778,15.129],
      [0.646,5.939,12.646],
      [-0.985,-4.96,15.139],
      [-0.656,-5.945,12.185],
      [-4.105,4.374,12.696],
      [4.089,-4.361,12.323],
      [3.777,-3.425,15.128],
      [-3.723,3.232,15.14],
    ],
    faces: [
      [5,2,3],
      [1,7,0],
      [7,1,4],
      [6,5,3],
      [7,4,6],
      [5,6,4],
      [3,9,6],
      [8,6,9],
      [11,4,1],
      [4,11,10],
      [2,12,9],
      [9,3,2],
      [11,1,0],
      [0,13,11],
      [6,8,14],
      [14,7,6],
      [12,2,5],
      [5,15,12],
      [10,5,4],
      [5,10,15],
      [7,14,13],
      [13,0,7],
      [8,9,15],
      [12,15,9],
      [14,8,10],
      [15,10,8],
      [11,14,10],
      [14,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.656,-5.945],[4.089,-4.361]],
    bays: 2,
    margin: 0.54,
    entrance: 1,
    storeys: [[0.81,3.53,0.57,2,0.37],[4.55,6.68,0.57,2,0],[7.7,9.83,0.57,2,0],[10.85,12.98,0.57,2,0]],
    depth: 0.41,
    bands: [13.48],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[0.646,5.939],[-4.105,4.374]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.56,0.57,2,0.37],[4.58,6.73,0.57,2,0],[7.75,9.9,0.57,2,0],[10.92,13.08,0.57,2,0]],
    depth: 0.41,
    bands: [13.58],
    sill: false,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pieter-vlamingstraat-32-amsterdam",
  name: "Pieter Vlamingstraat 32 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003673/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00834/equirectangular/panorama_4000.jpg"],
});
