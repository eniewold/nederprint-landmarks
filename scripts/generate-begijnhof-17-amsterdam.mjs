// Begijnhof 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012168142",
  origin: [121147.41,487001.99],
  groundHeight: 43.108,
  groundSamplePoints: [[2.046,-4.263],[1.368,-4.587],[2.725,-3.938],[2.499,-5.21]],
  groundNapM: 0.118,
  parts: [
  {
    vertices: [
      [-2.815,2.376,-0.55],
      [-0.112,3.7,-0.55],
      [2.818,-2.406,-0.55],
      [0.105,-3.703,-0.55],
      [1.385,0.581,-0.55],
      [-1.346,-0.682,-0.55],
      [-0.112,3.7,6.278],
      [-2.815,2.376,6.413],
      [-1.346,-0.682,11.989],
      [0.105,-3.703,6.547],
      [1.385,0.581,11.963],
      [2.818,-2.406,6.583],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [1,6,4],
      [10,4,6],
      [9,3,2],
      [2,11,9],
      [4,10,11],
      [11,2,4],
      [7,8,6],
      [10,6,8],
      [9,10,8],
      [10,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.107,-3.693],[2.821,-2.396]],
    bays: 1,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.84,3.89,0.61,1,0.32],[4.91,6.78,0.61,1,0]],
    depth: 0.48,
    bands: [4.48,7.28],
    sill: true,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "begijnhof-17-amsterdam",
  name: "Begijnhof 17 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 1 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
