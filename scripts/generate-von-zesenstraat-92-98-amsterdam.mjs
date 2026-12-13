// Von Zesenstraat 92–98 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012065278",
  origin: [123458.64,486302.7],
  groundHeight: 43.53,
  groundSamplePoints: [[-0.991,6.652],[-1.325,7.648],[-2.11,6.276],[-2.445,7.271]],
  groundNapM: 0.54,
  parts: [
  {
    vertices: [
      [3.913,-4.253,-0.55],
      [-0.565,-5.755,-0.55],
      [-3.924,4.243,-0.55],
      [0.555,5.749,-0.55],
      [-1.456,5.073,-0.55],
      [1.866,-4.94,-0.55],
      [0.555,5.749,13.169],
      [-1.456,5.073,15.977],
      [3.913,-4.253,13.145],
      [-3.924,4.243,12.637],
      [-0.565,-5.755,12.714],
      [1.866,-4.94,16.003],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [4,7,6],
      [6,3,4],
      [3,6,8],
      [8,0,3],
      [2,9,4],
      [7,4,9],
      [9,2,1],
      [1,10,9],
      [8,5,0],
      [5,8,11],
      [10,1,5],
      [5,11,10],
      [6,7,8],
      [11,8,7],
      [9,11,7],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.555,5.749],[-3.924,4.243]],
    bays: 2,
    margin: 0.5,
    entrance: 1,
    storeys: [[0.81,3.64,0.57,2,0.37],[4.66,6.88,0.57,2,0],[7.9,10.12,0.57,2,0],[11.14,13.36,0.57,2,0]],
    depth: 0.29,
    bands: [13.86],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-0.565,-5.755],[3.913,-4.253]],
    bays: 2,
    margin: 0.5,
    entrance: -1,
    storeys: [[0.81,3.65,0.57,2,0.37],[4.67,6.88,0.57,2,0],[7.9,10.12,0.57,2,0],[11.14,13.36,0.57,2,0]],
    depth: 0.29,
    bands: [13.86],
    sill: false,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "von-zesenstraat-92-98-amsterdam",
  name: "Von Zesenstraat 92–98 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_09-39-19_01657/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_09-39-19_01651/equirectangular/panorama_4000.jpg"],
});
