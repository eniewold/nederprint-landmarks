// Pand 12181364 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012181364",
  origin: [122461.76,486605.73],
  groundHeight: 43.515,
  groundSamplePoints: [[2.618,4.575],[0.652,5.699],[4.584,3.45],[3.139,5.486]],
  groundNapM: 0.525,
  parts: [
  {
    vertices: [
      [5.461,0.435,-0.55],
      [1.986,-5.641,-0.55],
      [-5.879,-1.143,-0.55],
      [-2.741,4.345,-0.55],
      [5.461,0.435,3.646],
      [-2.741,4.345,3.675],
      [-5.879,-1.143,3.664],
      [1.986,-5.641,3.634],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [3,5,4],
      [4,0,3],
      [6,3,2],
      [3,6,5],
      [7,2,1],
      [2,7,6],
      [0,4,7],
      [7,1,0],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.461,0.435],[-2.741,4.345]],
    bays: 3,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.84,3.37,0.74,3,0]],
    depth: 0.48,
    bands: [3.87],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-5.88,-1.157],[1.986,-5.655]],
    bays: 3,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.27,0.61,3,0.34]],
    depth: 0.36,
    bands: [3.77],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-2.741,4.345],[-5.879,-1.143]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.37,0.61,2,0.34]],
    depth: 0.36,
    bands: [3.87],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pand-12181364-amsterdam",
  name: "Pand 12181364 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
