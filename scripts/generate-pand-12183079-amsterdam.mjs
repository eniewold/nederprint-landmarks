// Pand 12183079 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012183079",
  origin: [122263.66,486560.81],
  groundHeight: 43.902,
  groundSamplePoints: [[-0.416,3.308],[1.127,3.101],[-1.959,3.516],[-0.277,4.349]],
  groundNapM: 0.912,
  parts: [
  {
    vertices: [
      [3.683,-2.365,-0.55],
      [-2.488,-1.535,-0.55],
      [-3.68,2.4,-0.55],
      [2.491,1.57,-0.55],
      [-2.488,-1.535,2.51],
      [3.683,-2.365,2.781],
      [2.491,1.57,2.793],
      [-3.68,2.4,2.523],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.49,1.556],[-3.682,2.385]],
    bays: 2,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.84,2.27,0.74,2,0]],
    depth: 0.48,
    bands: [],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-2.49,-1.55],[3.681,-2.379]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,2.27,0.61,2,0]],
    depth: 0.36,
    bands: [],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-3.682,2.385],[-2.49,-1.55]],
    bays: 2,
    margin: 0.2,
    entrance: -1,
    storeys: [[0.81,2.17,0.61,2,0]],
    depth: 0.36,
    bands: [],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pand-12183079-amsterdam",
  name: "Pand 12183079 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
