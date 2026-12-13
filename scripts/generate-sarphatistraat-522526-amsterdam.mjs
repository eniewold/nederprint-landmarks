// Sarphatistraat 522–526 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012180657",
  origin: [123188.71,486342.8],
  groundHeight: 44.651,
  groundSamplePoints: [[-4.359,6.659],[-5.616,5.864],[-3.103,7.453],[-4.92,7.546]],
  groundNapM: 1.661,
  parts: [
  {
    vertices: [
      [6.136,-3.919,-0.55],
      [1.173,-7.189,-0.55],
      [-6.154,3.928,-0.55],
      [-1.184,7.188,-0.55],
      [1.173,-7.189,14.183],
      [6.136,-3.919,14.188],
      [-1.184,7.188,14.042],
      [-6.154,3.928,14.037],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.184,7.188],[-6.154,3.928]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,3.65,0.57,2,0.37],[4.67,6.89,0.57,2,0],[7.91,10.14,0.57,2,0],[11.16,13.38,0.57,2,0]],
    depth: 0.41,
    bands: [4.24,13.88],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[1.173,-7.189],[6.136,-3.919]],
    bays: 2,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.71,0.57,2,0.37],[4.73,7.0,0.57,2,0],[8.02,10.29,0.57,2,0],[11.31,13.58,0.57,2,0]],
    depth: 0.41,
    bands: [4.3,14.08],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "sarphatistraat-522526-amsterdam",
  name: "Sarphatistraat 522–526",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00457/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00454/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00460/equirectangular/panorama_4000.jpg"],
});
