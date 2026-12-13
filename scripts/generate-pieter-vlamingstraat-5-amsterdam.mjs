// Pieter Vlamingstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012153459",
  origin: [123543.37,486433.7],
  groundHeight: 43.54,
  groundSamplePoints: [[0.179,-5.277],[0.512,-6.273],[1.602,-4.801],[1.935,-5.797]],
  groundNapM: 0.55,
  parts: [
  {
    vertices: [
      [4.016,-2.571,-0.55],
      [-1.674,-4.473,-0.55],
      [-4.028,2.569,-0.55],
      [1.662,4.471,-0.55],
      [-2.606,-1.688,-0.55],
      [3.084,0.216,-0.55],
      [1.171,-3.522,-0.55],
      [1.662,4.471,14.788],
      [-4.028,2.569,14.777],
      [3.084,0.216,14.767],
      [3.084,0.216,12.237],
      [4.016,-2.571,12.045],
      [-1.674,-4.473,11.855],
      [1.171,-3.522,14.93],
      [0.479,-1.378,14.758],
      [0.479,-1.378,15.055],
      [0.752,-1.211,14.759],
      [-2.606,-1.688,11.986],
      [-2.606,-1.688,14.756],
      [-1.224,-1.15,13.507],
      [-1.224,-1.15,14.759],
      [0.4,-1.426,14.961],
      [0.4,-1.426,14.758],
      [0.174,-1.388,14.758],
    ],
    faces: [
      [5,4,2],
      [2,3,5],
      [5,0,6],
      [4,6,1],
      [4,5,6],
      [2,8,3],
      [7,3,8],
      [3,7,10],
      [10,5,3],
      [9,10,7],
      [5,10,11],
      [11,0,5],
      [12,1,6],
      [6,13,12],
      [11,6,0],
      [6,11,13],
      [15,16,14],
      [10,9,16],
      [17,2,4],
      [17,18,8],
      [2,17,8],
      [18,17,19],
      [19,20,18],
      [12,4,1],
      [4,12,17],
      [22,23,21],
      [20,19,23],
      [22,21,14],
      [15,14,21],
      [17,12,19],
      [23,19,12],
      [13,15,21],
      [13,23,12],
      [13,21,23],
      [20,23,16],
      [8,18,20],
      [9,7,16],
      [14,16,23],
      [22,14,23],
      [8,20,7],
      [20,16,7],
      [11,10,16],
      [15,13,16],
      [11,16,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.674,-4.473],[4.016,-2.571]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,3.31,0.57,2,0.37],[4.33,6.3,0.57,2,0],[7.32,9.29,0.57,2,0],[10.31,12.27,0.57,2,0]],
    depth: 0.41,
    bands: [3.9,12.77],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pieter-vlamingstraat-5-amsterdam",
  name: "Pieter Vlamingstraat 5 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 1 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003681/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00827/equirectangular/panorama_4000.jpg"],
});
