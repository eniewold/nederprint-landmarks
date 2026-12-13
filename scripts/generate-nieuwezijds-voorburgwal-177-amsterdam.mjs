// Nieuwezijds Voorburgwal 177 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012253858",
  origin: [121210.77,487229.85],
  groundHeight: 43.813,
  groundSamplePoints: [[0.307,-5.546],[-3.084,-6.669],[3.699,-4.423],[0.637,-6.542]],
  groundNapM: 0.823,
  parts: [
  {
    vertices: [
      [1.167,2.142,-0.55],
      [-0.536,7.284,-0.55],
      [3.152,8.574,-0.55],
      [6.663,-2.029,-0.55],
      [-6.903,-6.522,-0.55],
      [-6.912,-6.263,-0.55],
      [-7.117,-0.585,-0.55],
      [-7.022,-0.57,-0.55],
      [1.122,2.279,-0.55],
      [4.736,3.791,-0.55],
      [3.152,8.574,10.171],
      [-0.536,7.284,10.286],
      [4.736,3.791,10.441],
      [1.122,2.279,10.569],
      [-6.912,-6.263,16.633],
      [-6.903,-6.522,16.633],
      [6.663,-2.029,16.512],
      [1.167,2.142,16.572],
      [-7.022,-0.57,16.645],
      [1.122,2.279,16.573],
      [-7.117,-0.585,16.646],
      [4.736,3.791,16.541],
    ],
    faces: [
      [5,6,7],
      [9,1,2],
      [0,9,3],
      [3,4,5],
      [5,7,0],
      [1,9,8],
      [3,5,0],
      [8,9,0],
      [1,11,10],
      [10,2,1],
      [2,10,9],
      [12,9,10],
      [11,1,8],
      [8,13,11],
      [14,5,4],
      [4,15,14],
      [16,4,3],
      [4,16,15],
      [7,18,17],
      [17,0,7],
      [13,8,0],
      [13,17,19],
      [17,13,0],
      [6,20,18],
      [18,7,6],
      [14,6,5],
      [6,14,20],
      [13,19,21],
      [21,12,13],
      [12,21,16],
      [3,9,12],
      [12,16,3],
      [10,11,12],
      [13,12,11],
      [14,15,16],
      [18,20,14],
      [21,19,17],
      [14,16,17],
      [17,18,14],
      [21,17,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.114,-0.574],[-6.9,-6.51]],
    bays: 3,
    margin: 0.18,
    entrance: 1,
    storeys: [[0.84,4.43,0.61,3,0.32],[5.45,8.28,0.61,3,0],[9.3,12.13,0.61,3,0],[13.15,15.98,0.61,3,0]],
    depth: 0.48,
    bands: [5.02,16.48],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[3.155,8.586],[-0.533,7.296]],
    bays: 1,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.53,0.61,1,0],[4.55,6.55,0.61,1,0],[7.57,9.58,0.61,1,0]],
    depth: 0.36,
    bands: [10.08],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "nieuwezijds-voorburgwal-177-amsterdam",
  name: "Nieuwezijds Voorburgwal 177 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00825/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004690?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
