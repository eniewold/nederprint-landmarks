// Mauritskade 98 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012152395",
  origin: [123461.8,486364.65],
  groundHeight: 43.506,
  groundSamplePoints: [[-4.684,4.817],[-6.484,3.07],[-2.883,6.565],[-5.415,5.571]],
  groundNapM: 0.516,
  parts: [
  {
    vertices: [
      [7.342,-0.358,-0.55],
      [0.146,-7.354,-0.55],
      [-7.348,0.353,-0.55],
      [-0.145,7.343,-0.55],
      [-3.567,4.022,-0.55],
      [3.999,-3.608,-0.55],
      [-0.145,7.343,10.734],
      [-3.567,4.022,12.112],
      [0.146,-7.354,10.784],
      [3.999,-3.608,12.12],
      [7.342,-0.358,10.772],
      [-7.348,0.353,10.803],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [2,11,4],
      [7,4,11],
      [10,5,0],
      [5,10,9],
      [8,9,7],
      [7,11,8],
      [6,7,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.145,7.343],[-7.348,0.353]],
    bays: 4,
    margin: 0.42,
    entrance: 2,
    storeys: [[0.81,3.93,0.57,4,0.37],[4.95,7.25,0.57,4,0],[8.27,10.58,0.57,4,0]],
    depth: 0.41,
    bands: [4.52,11.08],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[0.146,-7.354],[7.342,-0.358]],
    bays: 4,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.93,0.57,4,0.37],[4.95,7.25,0.57,4,0],[8.27,10.58,0.57,4,0]],
    depth: 0.41,
    bands: [4.52,11.08],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "mauritskade-98-amsterdam",
  name: "Mauritskade 98",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00730/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003660/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003666/equirectangular/panorama_4000.jpg"],
});
