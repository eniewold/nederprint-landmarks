// Nieuwezijds Voorburgwal 175 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012175964",
  origin: [121207.37,487233.23],
  groundHeight: 43.729,
  groundSamplePoints: [[-5.123,-1.277],[-5.201,0.093],[-5.045,-2.646],[-6.171,-1.336]],
  groundNapM: 0.739,
  parts: [
  {
    vertices: [
      [-3.926,1.39,-0.55],
      [-3.718,1.463,-0.55],
      [-3.72,1.602,-0.55],
      [2.864,3.904,-0.55],
      [4.567,-1.238,-0.55],
      [-3.622,-3.95,-0.55],
      [-3.634,-3.73,-0.55],
      [-3.677,-1.084,-0.55],
      [-3.783,-1.122,-0.55],
      [3.662,1.496,-0.55],
      [-3.622,-3.95,12.81],
      [4.567,-1.238,12.629],
      [3.662,1.496,15.946],
      [-3.677,-1.084,15.946],
      [-3.634,-3.73,13.055],
      [2.864,3.904,12.79],
      [-3.72,1.602,12.775],
      [-3.718,1.463,12.939],
      [-3.926,1.39,12.939],
      [-3.783,-1.122,15.946],
    ],
    faces: [
      [7,8,0],
      [9,2,3],
      [7,9,4],
      [4,5,6],
      [7,0,1],
      [2,9,1],
      [4,6,7],
      [9,7,1],
      [11,5,4],
      [5,11,10],
      [9,12,11],
      [11,4,9],
      [14,7,6],
      [7,14,13],
      [3,15,9],
      [12,9,15],
      [2,16,3],
      [15,3,16],
      [16,2,1],
      [1,17,16],
      [10,6,5],
      [6,10,14],
      [18,0,8],
      [8,19,18],
      [19,8,7],
      [7,13,19],
      [18,17,0],
      [1,0,17],
      [18,19,17],
      [15,16,17],
      [13,12,15],
      [13,17,19],
      [13,15,17],
      [12,13,14],
      [14,10,11],
      [11,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.931,1.539],[-3.619,-3.939]],
    bays: 2,
    margin: 0.04,
    entrance: 0,
    storeys: [[0.84,4.88,0.61,2,0.32],[5.9,9.03,0.61,2,0],[10.05,13.18,0.61,2,0]],
    depth: 0.48,
    bands: [5.47,13.68],
    sill: true,
    pilasters: 0,
    top: {"form":"hals","center":2.74,"width":4.77,"eave":13.7,"peak":16.12},
  },
  {
    line: [[2.867,3.916],[-3.931,1.539]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.47,0.61,2,0.34],[4.49,6.57,0.61,2,0],[7.59,9.68,0.61,2,0],[10.7,12.78,0.61,2,0]],
    depth: 0.36,
    bands: [13.28],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het bovenste venster ligt in de halsgevel.
const roof = [
  {"part":"schouders","points":[[-3.751,1.189,1.1],[-2.603,1.254,1.1],[-3.48,-3.57,1.1],[-2.332,-3.505,1.1],[-3.751,1.189,13.7],[-2.603,1.254,13.7],[-3.48,-3.57,13.7],[-2.332,-3.505,13.7],[-3.684,0.023,14.523],[-2.536,0.088,14.523],[-3.546,-2.404,14.523],[-2.398,-2.339,14.523]]},
  {"part":"geveltop","points":[[-3.684,0.023,14.193],[-2.536,0.088,14.193],[-3.546,-2.404,14.193],[-2.398,-2.339,14.193],[-3.684,0.023,16.12],[-2.536,0.088,16.12],[-3.546,-2.404,16.12],[-2.398,-2.339,16.12]]},
];

await cityBlock(survey, facades, roof, {
  slug: "nieuwezijds-voorburgwal-175-amsterdam",
  name: "Nieuwezijds Voorburgwal 175 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het bovenste venster ligt in de halsgevel. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00828/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004690?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
