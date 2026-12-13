// Commelinstraat 15–17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012236370",
  origin: [123489.24,486284.75],
  groundHeight: 43.631,
  groundSamplePoints: [[2.079,-7.957],[2.417,-8.951],[2.411,-7.844],[2.748,-8.839]],
  groundNapM: 0.641,
  parts: [
  {
    vertices: [
      [-4.045,-8.131,-0.55],
      [-8.166,4.04,-0.55],
      [4.031,8.174,-0.55],
      [8.156,-4.001,-0.55],
      [2.493,-5.915,-0.55],
      [2.636,-6.341,-0.55],
      [1.311,-6.791,-0.55],
      [1.166,-6.366,-0.55],
      [-8.166,4.04,17.289],
      [-4.045,-8.131,17.526],
      [1.166,-6.366,17.535],
      [1.311,-6.791,17.543],
      [2.636,-6.341,17.546],
      [4.031,8.174,17.311],
      [2.493,-5.915,17.537],
      [8.156,-4.001,17.548],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [7,5,6],
      [1,7,0],
      [5,7,4],
      [1,4,7],
      [8,1,0],
      [0,9,8],
      [9,0,7],
      [7,10,9],
      [10,7,6],
      [6,11,10],
      [11,6,5],
      [5,12,11],
      [1,8,2],
      [13,2,8],
      [14,4,3],
      [3,15,14],
      [2,13,3],
      [15,3,13],
      [4,14,5],
      [12,5,14],
      [10,11,12],
      [8,9,10],
      [15,13,14],
      [10,12,14],
      [8,14,13],
      [8,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.031,8.174],[-8.166,4.04]],
    bays: 5,
    margin: 0.42,
    entrance: 2,
    storeys: [[0.81,3.6,0.57,5,0.37],[4.62,6.87,0.57,5,0],[7.89,10.14,0.57,5,0],[11.16,13.41,0.57,5,0],[14.43,16.68,0.57,5,0]],
    depth: 0.41,
    bands: [4.19,17.18],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[2.493,-5.915],[8.156,-4.001]],
    bays: 2,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.65,0.57,2,0.37],[4.67,6.96,0.57,2,0],[7.98,10.27,0.57,2,0],[11.29,13.57,0.57,2,0],[14.59,16.88,0.57,2,0]],
    depth: 0.41,
    bands: [4.24,17.38],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-4.045,-8.131],[1.166,-6.366]],
    bays: 2,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.65,0.57,2,0.37],[4.67,6.96,0.57,2,0],[7.98,10.27,0.57,2,0],[11.29,13.57,0.57,2,0],[14.59,16.88,0.57,2,0]],
    depth: 0.41,
    bands: [4.24,17.38],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "commelinstraat-15-17-amsterdam",
  name: "Commelinstraat 15–17 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_09-39-19_01437/equirectangular/panorama_4000.jpg"],
});
