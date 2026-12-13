// Commelinstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012163446",
  origin: [123462.71,486276.1],
  groundHeight: 43.047,
  groundSamplePoints: [[4.434,-8.131],[-1.082,8.151],[-1.419,9.145],[-2.59,7.64]],
  groundNapM: 0.057,
  parts: [
  {
    vertices: [
      [-5.175,5.339,-0.55],
      [0.856,7.382,-0.55],
      [5.167,-5.347,-0.55],
      [-0.864,-7.391,-0.55],
      [-3.94,5.758,-0.55],
      [2.598,-6.218,-0.55],
      [0.369,-6.974,-0.55],
      [-5.175,5.339,13.775],
      [-0.864,-7.391,13.552],
      [0.369,-6.974,15.466],
      [0.369,-6.974,16.308],
      [2.598,-6.218,15.4],
      [-0.069,-5.681,16.331],
      [-0.069,-5.681,16.532],
      [0.324,-5.481,16.57],
      [0.016,-5.931,16.327],
      [0.856,7.382,19.295],
      [-3.94,5.758,16.538],
      [2.29,-4.831,17.697],
      [2.29,-4.831,16.5],
      [2.598,-6.218,17.59],
      [5.167,-5.347,19.067],
      [1.413,-3.893,17.429],
    ],
    faces: [
      [5,1,2],
      [0,6,3],
      [6,0,4],
      [1,5,4],
      [6,4,5],
      [8,0,3],
      [0,8,7],
      [8,3,6],
      [9,10,8],
      [8,6,9],
      [11,6,5],
      [6,11,9],
      [13,14,12],
      [13,12,15],
      [9,15,10],
      [4,17,1],
      [16,1,17],
      [20,19,11],
      [19,20,18],
      [1,16,21],
      [21,2,1],
      [19,18,22],
      [11,5,2],
      [11,21,20],
      [21,11,2],
      [0,7,4],
      [17,4,7],
      [11,19,14],
      [15,9,14],
      [14,13,15],
      [22,14,19],
      [11,14,9],
      [12,17,7],
      [15,8,10],
      [8,15,12],
      [8,12,7],
      [18,21,22],
      [18,20,21],
      [12,14,22],
      [16,22,21],
      [17,12,22],
      [17,22,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.864,-7.391],[5.167,-5.347]],
    bays: 3,
    margin: 0.39,
    entrance: 1,
    storeys: [[0.81,3.23,0.57,3,0.37],[4.25,6.21,0.57,3,0],[7.23,9.2,0.57,3,0],[10.22,12.18,0.57,3,0],[13.2,15.16,0.57,3,0]],
    depth: 0.41,
    bands: [3.82,15.66],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[0.856,7.382],[-5.175,5.339]],
    bays: 3,
    margin: 0.39,
    entrance: -1,
    storeys: [[0.81,3.52,0.57,3,0.37],[4.54,6.72,0.57,3,0],[7.74,9.92,0.57,3,0],[10.94,13.12,0.57,3,0],[14.14,16.33,0.57,3,0]],
    depth: 0.41,
    bands: [4.11,16.83],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "commelinstraat-7-amsterdam",
  name: "Commelinstraat 7 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_09-39-19_01424/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_09-39-19_01431/equirectangular/panorama_4000.jpg"],
});
