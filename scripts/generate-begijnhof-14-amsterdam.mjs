// Begijnhof 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012175643",
  origin: [121159.19,487007.67],
  groundHeight: 43.21,
  groundSamplePoints: [[2.045,-4.341],[4.148,-3.38],[-0.058,-5.303],[2.482,-5.296]],
  groundNapM: 0.22,
  parts: [
  {
    vertices: [
      [5.688,-1.202,-0.55],
      [-2.725,-5.047,-0.55],
      [-5.662,1.074,-0.55],
      [2.563,5.103,-0.55],
      [4.121,1.958,-0.55],
      [-4.182,-2.01,-0.55],
      [4.121,1.958,12.118],
      [2.563,5.103,6.535],
      [-5.662,1.074,6.447],
      [-4.182,-2.01,11.887],
      [-2.725,-5.047,6.545],
      [5.688,-1.202,6.528],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,3],
      [7,3,8],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [10,6,9],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.722,-5.036],[5.69,-1.191]],
    bays: 4,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.84,3.83,0.61,4,0.32],[4.85,6.68,0.61,4,0]],
    depth: 0.48,
    bands: [4.42,7.18],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[5.69,-1.191],[2.565,5.114]],
    bays: 3,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,4.32,0.61,3,0],[5.34,7.48,0.61,3,0]],
    depth: 0.36,
    bands: [7.98],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "begijnhof-14-amsterdam",
  name: "Begijnhof 14 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
