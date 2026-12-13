// Pieter Vlamingstraat 40 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012125671",
  origin: [123537.32,486394.64],
  groundHeight: 43.333,
  groundSamplePoints: [[-1.192,8.058],[-1.525,9.054],[-2.546,7.605],[-2.878,8.601]],
  groundNapM: 0.343,
  parts: [
  {
    vertices: [
      [-4.828,5.419,-0.55],
      [0.587,7.228,-0.55],
      [4.815,-5.42,-0.55],
      [-0.601,-7.229,-0.55],
      [-1.232,-5.341,-0.55],
      [-4.438,4.25,-0.55],
      [0.976,6.063,-0.55],
      [4.276,-3.808,-0.55],
      [-4.828,5.419,12.732],
      [-4.438,4.25,14.947],
      [-1.232,-5.341,12.03],
      [-0.601,-7.229,11.763],
      [0.587,7.228,12.738],
      [4.815,-5.42,11.791],
      [4.276,-3.808,12.019],
      [4.276,-3.808,14.925],
      [0.976,6.063,14.946],
      [-1.232,-5.341,14.927],
      [-2.12,6.19,14.949],
      [-2.12,6.19,12.962],
      [-2.483,4.904,14.947],
      [-0.366,5.613,14.946],
    ],
    faces: [
      [6,5,0],
      [0,1,6],
      [7,2,3],
      [5,6,4],
      [4,6,7],
      [4,7,3],
      [8,0,5],
      [5,9,8],
      [11,4,3],
      [4,11,10],
      [0,8,1],
      [12,1,8],
      [11,3,2],
      [2,13,11],
      [7,14,13],
      [13,2,7],
      [6,16,14],
      [14,7,6],
      [15,14,16],
      [1,12,6],
      [16,6,12],
      [10,5,4],
      [10,17,9],
      [5,10,9],
      [15,10,14],
      [10,15,17],
      [18,19,20],
      [18,21,19],
      [15,16,21],
      [9,17,20],
      [21,18,20],
      [15,20,17],
      [15,21,20],
      [11,13,14],
      [14,10,11],
      [9,20,19],
      [21,16,12],
      [8,9,19],
      [19,21,12],
      [12,8,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.601,-7.229],[4.815,-5.42]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,4.18,0.57,2,0.37],[5.2,7.68,0.57,2,0],[8.7,11.18,0.57,2,0]],
    depth: 0.41,
    bands: [4.77,11.68],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[0.587,7.228],[-4.828,5.419]],
    bays: 2,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.53,0.57,2,0.37],[4.55,6.68,0.57,2,0],[7.7,9.83,0.57,2,0],[10.85,12.98,0.57,2,0]],
    depth: 0.41,
    bands: [4.12,13.48],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pieter-vlamingstraat-40-amsterdam",
  name: "Pieter Vlamingstraat 40 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00831/equirectangular/panorama_4000.jpg"],
});
