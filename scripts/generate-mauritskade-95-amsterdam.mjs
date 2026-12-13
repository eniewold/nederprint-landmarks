// Mauritskade 95 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012166530",
  origin: [123456.4,486359.21],
  groundHeight: 43.506,
  groundSamplePoints: [[-4.862,4.821],[-3.876,5.789],[-5.847,3.853],[-5.598,5.57]],
  groundNapM: 0.516,
  parts: [
  {
    vertices: [
      [6.523,-2.918,-0.55],
      [0.774,-4.931,-0.55],
      [-5.89,1.921,-0.55],
      [-5.714,2.095,-0.55],
      [-5.642,2.022,-0.55],
      [-2.193,5.42,-0.55],
      [-2.253,5.489,-0.55],
      [-1.948,5.793,-0.55],
      [0.774,-4.931,15.864],
      [6.523,-2.918,15.622],
      [-2.253,5.489,15.589],
      [-2.193,5.42,15.59],
      [-1.948,5.793,15.569],
      [-5.642,2.022,15.812],
      [-5.714,2.095,15.812],
      [-5.89,1.921,15.823],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [9,1,0],
      [1,9,8],
      [10,6,5],
      [5,11,10],
      [6,10,12],
      [12,7,6],
      [7,12,0],
      [9,0,12],
      [4,13,11],
      [11,5,4],
      [14,13,3],
      [4,3,13],
      [2,15,14],
      [14,3,2],
      [15,2,1],
      [1,8,15],
      [13,14,15],
      [12,10,11],
      [8,9,11],
      [13,15,8],
      [12,11,9],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.774,-4.931],[6.523,-2.918]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,3.21,0.57,2,0.37],[4.23,6.18,0.57,2,0],[7.2,9.14,0.57,2,0],[10.16,12.11,0.57,2,0],[13.13,15.08,0.57,2,0]],
    depth: 0.41,
    bands: [3.8,15.58],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-1.948,5.793],[-5.89,1.921]],
    bays: 2,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.21,0.57,2,0.37],[4.23,6.18,0.57,2,0],[7.2,9.14,0.57,2,0],[10.16,12.11,0.57,2,0],[13.13,15.08,0.57,2,0]],
    depth: 0.41,
    bands: [3.8,15.58],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "mauritskade-95-amsterdam",
  name: "Mauritskade 95",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00729/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003664/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003659/equirectangular/panorama_4000.jpg"],
});
