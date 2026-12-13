// Jonge Roelensteeg 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012167526",
  origin: [121221.77,487247.11],
  groundHeight: 43.87,
  groundSamplePoints: [[1.463,-3.976],[-0.067,-4.53],[2.993,-3.423],[1.82,-4.964]],
  groundNapM: 0.88,
  parts: [
  {
    vertices: [
      [4.06,-1.612,-0.55],
      [-2.059,-3.826,-0.55],
      [-4.066,1.552,-0.55],
      [2.03,3.827,-0.55],
      [2.388,2.87,-0.55],
      [3.175,0.762,-0.55],
      [-2.945,-1.45,-0.55],
      [-3.495,0.024,-0.55],
      [-3.495,0.024,14.333],
      [-3.495,0.024,13.51],
      [2.388,2.87,12.74],
      [2.388,2.87,15.219],
      [3.175,0.762,15.747],
      [-4.066,1.552,15.945],
      [2.03,3.827,16.228],
      [-2.945,-1.45,15.613],
      [-2.059,-3.826,11.803],
      [4.06,-1.612,11.941],
    ],
    faces: [
      [6,5,1],
      [5,0,1],
      [4,2,3],
      [7,5,6],
      [2,4,7],
      [5,7,4],
      [8,9,10],
      [10,11,8],
      [4,10,5],
      [12,5,10],
      [9,2,7],
      [9,8,13],
      [2,9,13],
      [2,13,3],
      [14,3,13],
      [3,14,10],
      [10,4,3],
      [11,10,14],
      [16,6,1],
      [6,16,15],
      [16,1,0],
      [0,17,16],
      [5,12,17],
      [17,0,5],
      [9,7,6],
      [6,15,9],
      [13,8,11],
      [11,14,13],
      [12,15,16],
      [16,17,12],
      [10,9,15],
      [15,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.056,-3.814],[4.063,-1.6]],
    bays: 3,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.84,3.22,0.61,3,0.32],[4.24,6.14,0.61,3,0],[7.16,9.06,0.61,3,0],[10.08,11.98,0.61,3,0]],
    depth: 0.48,
    bands: [3.81,12.48],
    sill: true,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "jonge-roelensteeg-12-amsterdam",
  name: "Jonge Roelensteeg 12 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 1 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003922?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
