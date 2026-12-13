// Pieter Vlamingstraat 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012063961",
  origin: [123502.71,486384.45],
  groundHeight: 43.42,
  groundSamplePoints: [[-2.136,6.389],[-0.949,6.789],[-3.324,5.988],[-2.472,7.384]],
  groundNapM: 0.43,
  parts: [
  {
    vertices: [
      [-4.084,4.308,-0.55],
      [0.666,5.909,-0.55],
      [4.087,-4.324,-0.55],
      [-0.666,-5.912,-0.55],
      [-1.854,5.06,-0.55],
      [3.016,-1.12,-0.55],
      [3.753,-3.324,-0.55],
      [-1.01,-4.884,-0.55],
      [-1.793,-2.544,-0.55],
      [-3.767,3.363,-0.55],
      [-1.793,-2.544,15.121],
      [-1.01,-4.884,14.864],
      [-0.666,-5.912,11.995],
      [4.087,-4.324,12.138],
      [3.753,-3.324,14.926],
      [3.016,-1.12,15.168],
      [-4.084,4.308,12.694],
      [-3.767,3.363,14.772],
      [-1.793,-2.544,15.696],
      [3.016,-1.12,15.889],
      [0.666,5.909,14.789],
      [-1.854,5.06,12.65],
      [-1.854,5.06,14.702],
      [-2.508,3.75,14.821],
    ],
    faces: [
      [4,1,5],
      [3,6,2],
      [6,3,7],
      [5,8,9],
      [9,0,4],
      [7,5,6],
      [5,7,8],
      [5,9,4],
      [11,8,7],
      [8,11,10],
      [12,7,3],
      [7,12,11],
      [12,3,2],
      [2,13,12],
      [5,15,14],
      [14,6,5],
      [6,14,13],
      [13,2,6],
      [16,0,9],
      [9,17,16],
      [17,9,8],
      [10,18,17],
      [17,8,10],
      [18,10,15],
      [15,19,18],
      [1,20,5],
      [15,5,20],
      [19,15,20],
      [0,16,21],
      [21,4,0],
      [22,21,23],
      [21,22,20],
      [1,4,21],
      [21,20,1],
      [12,14,11],
      [14,12,13],
      [11,14,15],
      [15,10,11],
      [16,17,23],
      [23,21,16],
      [18,19,23],
      [23,17,18],
      [20,22,23],
      [20,23,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.666,5.909],[-4.084,4.308]],
    bays: 2,
    margin: 0.54,
    entrance: 1,
    storeys: [[0.81,3.56,0.57,2,0.37],[4.58,6.73,0.57,2,0],[7.75,9.91,0.57,2,0],[10.93,13.08,0.57,2,0]],
    depth: 0.41,
    bands: [13.58],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-0.666,-5.912],[4.087,-4.324]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.44,0.57,2,0.37],[4.46,6.52,0.57,2,0],[7.54,9.6,0.57,2,0],[10.62,12.68,0.57,2,0]],
    depth: 0.41,
    bands: [13.18],
    sill: false,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pieter-vlamingstraat-26-amsterdam",
  name: "Pieter Vlamingstraat 26",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003673/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003669/equirectangular/panorama_4000.jpg"],
});
