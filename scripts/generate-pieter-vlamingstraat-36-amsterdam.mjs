// Pieter Vlamingstraat 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012125776",
  origin: [123526.43,486392.36],
  groundHeight: 43.335,
  groundSamplePoints: [[-0.957,6.774],[-1.29,7.77],[-2.134,6.38],[-2.468,7.375]],
  groundNapM: 0.345,
  parts: [
  {
    vertices: [
      [-4.063,4.31,-0.55],
      [0.646,5.888,-0.55],
      [4.058,-4.315,-0.55],
      [-0.655,-5.89,-0.55],
      [-3.717,3.274,-0.55],
      [0.988,4.868,-0.55],
      [3.749,-3.394,-0.55],
      [-0.974,-4.934,-0.55],
      [-4.063,4.31,12.698],
      [-3.717,3.274,15.096],
      [-0.974,-4.934,15.115],
      [0.646,5.888,12.61],
      [0.988,4.868,14.973],
      [-0.655,-5.89,12.298],
      [4.058,-4.315,12.278],
      [3.749,-3.394,14.991],
    ],
    faces: [
      [5,0,1],
      [7,6,3],
      [6,2,3],
      [0,5,4],
      [6,7,5],
      [4,5,7],
      [8,0,4],
      [4,9,8],
      [9,4,7],
      [7,10,9],
      [0,8,11],
      [11,1,0],
      [1,11,5],
      [12,5,11],
      [13,7,3],
      [7,13,10],
      [14,3,2],
      [3,14,13],
      [5,12,6],
      [15,6,12],
      [6,15,14],
      [14,2,6],
      [8,9,11],
      [12,11,9],
      [9,10,12],
      [15,12,10],
      [13,15,10],
      [15,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.655,-5.89],[4.058,-4.315]],
    bays: 2,
    margin: 0.54,
    entrance: 1,
    storeys: [[0.81,3.56,0.57,2,0.37],[4.58,6.73,0.57,2,0],[7.75,9.9,0.57,2,0],[10.92,13.08,0.57,2,0]],
    depth: 0.29,
    bands: [13.58],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[0.646,5.888],[-4.063,4.31]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.56,0.57,2,0.37],[4.58,6.73,0.57,2,0],[7.75,9.91,0.57,2,0],[10.93,13.08,0.57,2,0]],
    depth: 0.29,
    bands: [13.58],
    sill: false,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pieter-vlamingstraat-36-amsterdam",
  name: "Pieter Vlamingstraat 36 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00833/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003674/equirectangular/panorama_4000.jpg"],
});
