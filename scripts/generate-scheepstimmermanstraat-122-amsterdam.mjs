// Scheepstimmermanstraat 122 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012070377",
  origin: [125324.24,487256.84],
  groundHeight: 44.446,
  groundSamplePoints: [[-2.814,-4.555],[4.193,-3.33]],
  groundNapM: 1.456,
  parts: [
  {
    vertices: [
      [3.551,-7.512,-0.55],
      [-0.793,-8.274,-0.55],
      [-3.559,7.502,-0.55],
      [0.796,8.252,-0.55],
      [2.828,-3.37,-0.55],
      [-1.431,-4.637,-0.55],
      [0.796,8.252,9.769],
      [-3.559,7.502,9.774],
      [-1.431,-4.637,1.153],
      [-1.431,-4.637,9.7],
      [0.809,-3.501,0.88],
      [0.809,-3.501,9.701],
      [2.828,-3.37,0.776],
      [2.828,-3.37,9.697],
      [-0.793,-8.274,2.927],
      [3.551,-7.512,2.092],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,6],
      [6,3,2],
      [8,2,5],
      [8,9,7],
      [2,8,7],
      [11,8,10],
      [8,11,9],
      [13,10,12],
      [10,13,11],
      [3,6,12],
      [12,4,3],
      [13,12,6],
      [8,5,1],
      [1,14,8],
      [15,1,0],
      [1,15,14],
      [4,12,0],
      [15,0,12],
      [7,9,11],
      [13,6,11],
      [7,11,6],
      [8,14,10],
      [12,10,15],
      [15,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.793,-8.266],[3.552,-7.503]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.87,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-122-amsterdam",
  name: "Scheepstimmermanstraat 122",
  description: "De gevel aan de waterzijde is circa 4,41 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001475/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
