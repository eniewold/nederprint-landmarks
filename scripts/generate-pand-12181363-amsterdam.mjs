// Pand 12181363 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012181363",
  origin: [122470.97,486601.64],
  groundHeight: 43.596,
  groundSamplePoints: [[-3.128,-5.463],[-0.745,-6.826],[-5.511,-4.1],[-3.65,-6.374]],
  groundNapM: 0.606,
  parts: [
  {
    vertices: [
      [-7.224,-1.551,-0.55],
      [-3.763,4.501,-0.55],
      [5.552,-1.331,-0.55],
      [2.309,-7.003,-0.55],
      [5.552,-1.331,3.635],
      [-3.763,4.501,3.6],
      [2.309,-7.003,3.604],
      [-7.224,-1.551,3.566],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,2],
      [4,2,5],
      [2,4,6],
      [6,3,2],
      [7,0,3],
      [3,6,7],
      [7,1,0],
      [1,7,5],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.224,-1.565],[2.308,-7.017]],
    bays: 3,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.84,3.27,0.74,3,0]],
    depth: 0.48,
    bands: [3.77],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[2.309,-7.003],[5.552,-1.331]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.27,0.61,2,0.34]],
    depth: 0.36,
    bands: [3.77],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pand-12181363-amsterdam",
  name: "Pand 12181363 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
