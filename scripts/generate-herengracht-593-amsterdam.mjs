// Herengracht 593 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177687",
  origin: [121683.14,486493.39],
  groundHeight: 44.529,
  groundSamplePoints: [[0.61,-2.013],[1.305,-1.815],[-0.086,-2.211],[0.897,-3.023]],
  groundNapM: 1.539,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.15,-1.121,-0.55],
      [-1.592,0.355,-0.55],
      [0.72,1.007,-0.55],
      [0.796,0.75,-0.55],
      [1.338,0.907,-0.55],
      [1.633,-0.33,-0.55],
      [0.796,0.75,2.609],
      [0.72,1.007,2.619],
      [1.338,0.907,2.555],
      [-1.592,0.355,2.847],
      [-1.15,-1.121,2.785],
      [1.633,-0.33,2.511],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,6],
      [6,3,2],
      [3,6,8],
      [8,4,3],
      [10,1,0],
      [1,10,9],
      [1,9,7],
      [7,2,1],
      [11,0,5],
      [0,11,10],
      [4,8,11],
      [11,5,4],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.151,-1.11],[1.632,-0.319]],
    margin: 0.23,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.92,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-593-amsterdam",
  name: "Herengracht 593",
  description: "De gevel aan de waterzijde is circa 2,89 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000623/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
