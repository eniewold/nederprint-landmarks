// Begijnhof 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012168286",
  origin: [121150.32,487003.41],
  groundHeight: 43.135,
  groundSamplePoints: [[2.062,-4.269],[1.282,-4.649],[2.841,-3.889],[2.522,-5.213]],
  groundNapM: 0.145,
  parts: [
  {
    vertices: [
      [-3.022,2.28,-0.55],
      [0.092,3.806,-0.55],
      [3.027,-2.307,-0.55],
      [-0.092,-3.826,-0.55],
      [-1.53,-0.829,-0.55],
      [1.601,0.664,-0.55],
      [-3.022,2.28,6.411],
      [-1.53,-0.829,11.867],
      [0.092,3.806,6.378],
      [1.601,0.664,11.891],
      [-0.092,-3.826,6.373],
      [3.027,-2.307,6.445],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [0,6,8],
      [8,1,0],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [10,3,2],
      [2,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,8],
      [9,8,7],
      [10,9,7],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.089,-3.816],[3.029,-2.296]],
    bays: 1,
    margin: 0.04,
    entrance: 0,
    storeys: [[0.84,3.77,0.61,1,0.32],[4.79,6.58,0.61,1,0]],
    depth: 0.48,
    bands: [4.36,7.08],
    sill: true,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "begijnhof-16-amsterdam",
  name: "Begijnhof 16 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 1 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
