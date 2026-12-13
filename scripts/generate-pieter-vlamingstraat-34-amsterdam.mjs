// Pieter Vlamingstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012109920",
  origin: [123521.7,486390.77],
  groundHeight: 43.351,
  groundSamplePoints: [[-0.948,6.781],[-1.282,7.777],[-2.137,6.382],[-2.471,7.378]],
  groundNapM: 0.361,
  parts: [
  {
    vertices: [
      [-0.954,5.25,-0.55],
      [-0.754,5.423,-0.55],
      [0.667,5.9,-0.55],
      [4.075,-4.3,-0.55],
      [-0.681,-5.891,-0.55],
      [-4.089,4.305,-0.55],
      [-1.086,5.312,-0.55],
      [0.986,4.943,-0.55],
      [3.763,-3.366,-0.55],
      [-1.003,-4.926,-0.55],
      [-3.756,3.309,-0.55],
      [0.986,4.943,15.054],
      [0.667,5.9,12.708],
      [-0.754,5.423,12.699],
      [-3.756,3.309,15.119],
      [-1.003,-4.926,15.146],
      [-1.086,5.312,12.697],
      [-4.089,4.305,12.678],
      [-0.954,5.25,12.932],
      [-0.681,-5.891,12.275],
      [4.075,-4.3,12.299],
      [3.763,-3.366,15.081],
    ],
    faces: [
      [4,8,3],
      [8,4,9],
      [10,5,6],
      [7,1,2],
      [10,8,9],
      [0,10,6],
      [1,7,0],
      [7,10,0],
      [8,10,7],
      [2,12,7],
      [11,7,12],
      [1,13,2],
      [12,2,13],
      [14,10,9],
      [9,15,14],
      [5,17,6],
      [16,6,17],
      [17,5,10],
      [10,14,17],
      [6,16,0],
      [18,0,16],
      [0,18,13],
      [13,1,0],
      [19,4,3],
      [3,20,19],
      [8,21,20],
      [20,3,8],
      [7,11,8],
      [21,8,11],
      [19,9,4],
      [9,19,15],
      [16,17,18],
      [12,13,18],
      [14,11,18],
      [14,18,17],
      [12,18,11],
      [11,14,21],
      [15,21,14],
      [21,19,20],
      [19,21,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.667,5.9],[-4.089,4.305]],
    bays: 2,
    margin: 0.54,
    entrance: 1,
    storeys: [[0.81,3.59,0.57,2,0.37],[4.61,6.79,0.57,2,0],[7.81,9.98,0.57,2,0],[11.0,13.18,0.57,2,0]],
    depth: 0.41,
    bands: [13.68],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-0.681,-5.891],[4.075,-4.3]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.56,0.57,2,0.37],[4.58,6.73,0.57,2,0],[7.75,9.91,0.57,2,0],[10.93,13.08,0.57,2,0]],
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
  slug: "pieter-vlamingstraat-34-amsterdam",
  name: "Pieter Vlamingstraat 34 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00834/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003674/equirectangular/panorama_4000.jpg"],
});
