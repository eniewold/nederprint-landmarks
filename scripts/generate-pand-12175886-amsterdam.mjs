// Pand 12175886 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012175886",
  origin: [121227.11,487080.15],
  groundHeight: 44.318,
  groundSamplePoints: [[3.728,1.096],[3.958,0.056],[3.497,2.136],[4.753,1.323]],
  groundNapM: 1.328,
  parts: [
  {
    vertices: [
      [2.867,-1.287,-0.55],
      [-2.575,-2.7,-0.55],
      [-3.115,-0.258,-0.55],
      [-1.48,0.092,-0.55],
      [-1.877,1.881,-0.55],
      [1.946,2.874,-0.55],
      [2.15,1.956,-0.55],
      [2.684,-0.459,-0.55],
      [-0.86,-2.255,-0.55],
      [-0.86,-2.255,4.823],
      [-0.86,-2.255,3.73],
      [2.867,-1.287,4.946],
      [-3.115,-0.258,3.248],
      [-2.575,-2.7,3.48],
      [1.714,-0.705,7.662],
      [1.714,-0.705,4.898],
      [2.684,-0.459,4.93],
      [2.684,-0.459,7.58],
      [1.717,1.956,7.641],
      [1.717,1.956,4.867],
      [-1.48,0.092,4.773],
      [-1.48,0.092,3.491],
      [2.15,1.956,4.883],
      [1.946,2.874,4.865],
      [2.15,1.956,7.605],
      [-1.877,1.881,4.738],
    ],
    faces: [
      [3,8,1],
      [1,2,3],
      [6,4,5],
      [3,7,8],
      [8,7,0],
      [4,6,3],
      [7,3,6],
      [10,8,0],
      [10,11,9],
      [11,10,0],
      [12,2,1],
      [1,13,12],
      [13,1,8],
      [8,10,13],
      [17,15,16],
      [15,17,14],
      [18,19,15],
      [15,14,18],
      [20,21,10],
      [10,9,20],
      [5,23,6],
      [22,6,23],
      [22,24,16],
      [7,6,22],
      [17,16,24],
      [16,7,22],
      [7,16,0],
      [11,0,16],
      [21,4,3],
      [21,20,25],
      [4,21,25],
      [2,12,3],
      [21,3,12],
      [19,18,24],
      [24,22,19],
      [4,25,5],
      [23,5,25],
      [13,10,21],
      [21,12,13],
      [14,17,18],
      [24,18,17],
      [19,22,23],
      [11,16,15],
      [20,9,15],
      [23,25,19],
      [11,15,9],
      [20,19,25],
      [20,15,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.87,-1.276],[1.949,2.885]],
    bays: 1,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.84,2.37,0.61,1,0.32],[3.3,4.28,0.61,1,0]],
    depth: 0.48,
    bands: [2.96,4.78],
    sill: true,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pand-12175886-amsterdam",
  name: "Pand 12175886 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 1 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
