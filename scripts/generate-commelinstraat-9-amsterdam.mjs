// Commelinstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012157418",
  origin: [123468.55,486278.07],
  groundHeight: 42.939,
  groundSamplePoints: [[1.175,-8.118],[1.512,-9.112],[-1.181,8.126],[-1.518,9.12]],
  groundNapM: -0.051,
  parts: [
  {
    vertices: [
      [-4.984,5.412,-0.55],
      [0.659,7.325,-0.55],
      [4.972,-5.406,-0.55],
      [-0.673,-7.317,-0.55],
      [-0.332,6.988,-0.55],
      [4.761,-4.785,-0.55],
      [1.6,-6.548,-0.55],
      [0.659,7.325,14.993],
      [-0.332,6.988,16.763],
      [4.761,-4.785,15.021],
      [4.761,-4.785,15.682],
      [4.102,-4.477,15.908],
      [4.102,-4.477,16.333],
      [-4.984,5.412,19.374],
      [-0.673,-7.317,19.208],
      [4.972,-5.406,14.824],
      [1.6,-6.548,14.764],
      [1.6,-6.548,17.932],
      [3.731,-4.528,16.529],
      [3.731,-4.528,16.421],
      [3.807,-4.517,16.403],
      [1.606,-4.816,17.654],
      [1.606,-4.816,16.921],
    ],
    faces: [
      [4,1,5],
      [5,2,6],
      [6,3,0],
      [6,4,5],
      [4,6,0],
      [4,8,7],
      [7,1,4],
      [1,7,5],
      [9,5,7],
      [11,12,10],
      [10,9,11],
      [14,0,3],
      [0,14,13],
      [9,10,15],
      [2,5,15],
      [9,15,5],
      [16,3,6],
      [16,17,14],
      [3,16,14],
      [16,6,2],
      [2,15,16],
      [0,13,8],
      [8,4,0],
      [18,19,20],
      [11,20,12],
      [18,22,19],
      [22,18,21],
      [22,21,17],
      [17,16,22],
      [19,16,15],
      [20,10,12],
      [15,20,19],
      [16,19,22],
      [20,15,10],
      [9,7,11],
      [8,18,20],
      [8,11,7],
      [8,20,11],
      [13,14,21],
      [18,8,21],
      [17,21,14],
      [13,21,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.673,-7.317],[4.972,-5.406]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,4.08,0.57,2,0.37],[5.1,7.64,0.57,2,0],[8.66,11.21,0.57,2,0],[12.23,14.78,0.57,2,0]],
    depth: 0.41,
    bands: [4.67,15.28],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[0.659,7.325],[-4.984,5.412]],
    bays: 2,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.57,0.57,2,0.37],[4.59,6.81,0.57,2,0],[7.83,10.06,0.57,2,0],[11.08,13.3,0.57,2,0],[14.32,16.55,0.57,2,0]],
    depth: 0.41,
    bands: [4.16,17.05],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "commelinstraat-9-amsterdam",
  name: "Commelinstraat 9 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_09-39-19_01432/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-16_10-54-06_01371/equirectangular/panorama_4000.jpg"],
});
