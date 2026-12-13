// Begijnhof 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012175642",
  origin: [121153.44,487004.93],
  groundHeight: 43.162,
  groundSamplePoints: [[2.06,-4.27],[1.28,-4.65],[2.84,-3.89],[2.52,-5.213]],
  groundNapM: 0.172,
  parts: [
  {
    vertices: [
      [-3.028,2.286,-0.55],
      [0.088,3.814,-0.55],
      [3.025,-2.307,-0.55],
      [-0.093,-3.827,-0.55],
      [-1.506,-0.883,-0.55],
      [1.596,0.672,-0.55],
      [-3.028,2.286,6.219],
      [-1.506,-0.883,11.735],
      [-0.093,-3.827,6.327],
      [0.088,3.814,6.505],
      [1.596,0.672,11.972],
      [3.025,-2.307,6.5],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,5],
      [10,5,9],
      [8,3,2],
      [2,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,9],
      [10,9,7],
      [8,10,7],
      [10,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.091,-3.816],[3.028,-2.296]],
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
  slug: "begijnhof-15-amsterdam",
  name: "Begijnhof 15 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 1 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
