// Linnaeusstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012097700",
  origin: [123428.33,486282.19],
  groundHeight: 43.755,
  groundSamplePoints: [[7.123,1.001],[8.119,1.331],[6.706,2.254],[7.703,2.585]],
  groundNapM: 0.765,
  parts: [
  {
    vertices: [
      [-5.379,-1.89,-0.55],
      [-5.145,-1.811,-0.55],
      [-5.524,-1.415,-0.55],
      [-6.184,0.759,-0.55],
      [4.589,4.337,-0.55],
      [6.254,-0.68,-0.55],
      [-4.625,-4.372,-0.55],
      [5.438,1.779,-0.55],
      [4.589,4.337,13.535],
      [-6.184,0.759,13.353],
      [5.438,1.779,17.007],
      [-5.524,-1.415,16.278],
      [-5.145,-1.811,16.919],
      [-5.379,-1.89,16.917],
      [-4.625,-4.372,13.532],
      [6.254,-0.68,13.625],
    ],
    faces: [
      [1,2,3],
      [1,4,7],
      [1,5,6],
      [6,0,1],
      [4,1,3],
      [5,1,7],
      [3,9,4],
      [8,4,9],
      [4,8,7],
      [10,7,8],
      [9,3,2],
      [2,11,9],
      [11,2,1],
      [1,12,11],
      [14,0,6],
      [0,14,13],
      [14,6,5],
      [5,15,14],
      [7,10,15],
      [15,5,7],
      [0,13,1],
      [12,1,13],
      [8,9,11],
      [12,10,8],
      [8,11,12],
      [12,13,14],
      [14,15,10],
      [10,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.254,-0.68],[4.589,4.337]],
    bays: 2,
    margin: 0.54,
    entrance: 1,
    storeys: [[0.81,3.83,0.57,2,0.37],[4.85,7.21,0.57,2,0],[8.23,10.59,0.57,2,0],[11.61,13.98,0.57,2,0]],
    depth: 0.41,
    bands: [14.48],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-5.379,-1.89],[-4.625,-4.372]],
    bays: 1,
    margin: 0.37,
    entrance: -1,
    storeys: [[0.81,3.83,0.57,1,0.37],[4.85,7.2,0.57,1,0],[8.22,10.58,0.57,1,0],[11.6,13.96,0.57,1,0]],
    depth: 0.29,
    bands: [14.46],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-6.184,0.759],[-5.524,-1.415]],
    bays: 1,
    margin: 0.21,
    entrance: -1,
    storeys: [[0.81,3.74,0.57,1,0.37],[4.76,7.04,0.57,1,0],[8.06,10.35,0.57,1,0],[11.37,13.66,0.57,1,0]],
    depth: 0.29,
    bands: [14.16],
    sill: false,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "linnaeusstraat-5-amsterdam",
  name: "Linnaeusstraat 5 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_09-39-19_01422/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_09-39-19_01647/equirectangular/panorama_4000.jpg"],
});
