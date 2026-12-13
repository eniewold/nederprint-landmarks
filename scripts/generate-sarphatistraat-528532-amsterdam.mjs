// Sarphatistraat 528–532 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170660",
  origin: [123193.71,486346.04],
  groundHeight: 44.612,
  groundSamplePoints: [[-4.375,6.635],[-3.129,7.456],[-5.621,5.814],[-4.952,7.512]],
  groundNapM: 1.622,
  parts: [
  {
    vertices: [
      [6.126,-3.871,-0.55],
      [1.136,-7.159,-0.55],
      [-6.128,3.866,-0.55],
      [-1.143,7.149,-0.55],
      [0.615,-6.367,-0.55],
      [5.626,-3.112,-0.55],
      [5.626,-3.112,14.027],
      [-1.143,7.149,13.936],
      [-6.128,3.866,14.078],
      [0.615,-6.367,14.169],
      [1.136,-7.159,11.18],
      [6.126,-3.871,11.158],
      [3.945,-4.981,14.089],
      [3.945,-4.981,12.028],
      [4.588,-3.786,14.056],
      [1.796,-5.6,14.135],
    ],
    faces: [
      [4,2,3],
      [1,5,0],
      [5,1,4],
      [5,4,3],
      [3,7,5],
      [6,5,7],
      [8,2,4],
      [4,9,8],
      [2,8,7],
      [7,3,2],
      [10,4,1],
      [4,10,9],
      [11,1,0],
      [1,11,10],
      [5,6,11],
      [11,0,5],
      [13,14,12],
      [13,12,15],
      [8,9,15],
      [6,7,14],
      [15,12,14],
      [14,7,15],
      [8,15,7],
      [10,15,9],
      [13,6,14],
      [15,10,13],
      [6,13,11],
      [13,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.126,-3.871],[-1.143,7.149]],
    bays: 5,
    margin: 0.42,
    entrance: 2,
    storeys: [[0.81,3.65,0.57,5,0.37],[4.67,6.89,0.57,5,0],[7.91,10.14,0.57,5,0],[11.16,13.38,0.57,5,0]],
    depth: 0.41,
    bands: [4.24,13.88],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[1.136,-7.159],[6.126,-3.871]],
    bays: 2,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.25,0.57,2,0.37],[4.27,6.2,0.57,2,0],[7.22,9.14,0.57,2,0],[10.16,12.08,0.57,2,0]],
    depth: 0.41,
    bands: [3.84,12.58],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-1.143,7.149],[-6.128,3.866]],
    bays: 2,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.65,0.57,2,0.37],[4.67,6.89,0.57,2,0],[7.91,10.14,0.57,2,0],[11.16,13.38,0.57,2,0]],
    depth: 0.41,
    bands: [4.24,13.88],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "sarphatistraat-528532-amsterdam",
  name: "Sarphatistraat 528–532",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00458/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00455/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00461/equirectangular/panorama_4000.jpg"],
});
