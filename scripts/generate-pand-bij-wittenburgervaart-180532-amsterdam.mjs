// Pand bij Wittenburgervaart (180532) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180532",
  origin: [123306.19,486908.24],
  groundHeight: 44.319,
  groundSamplePoints: [[-3.586,2.162],[-4.44,0.672],[-2.732,3.652],[-4.497,2.684]],
  groundNapM: 1.329,
  parts: [
  {
    vertices: [
      [0.912,-4.362,-0.55],
      [-4.122,-1.478,-0.55],
      [-0.707,4.481,-0.55],
      [4.022,1.425,-0.55],
      [3.56,0.565,-0.55],
      [-1.215,3.594,-0.55],
      [-1.215,3.594,3.291],
      [-4.122,-1.478,3.274],
      [-0.707,4.481,2.169],
      [4.022,1.425,2.275],
      [3.56,0.565,3.344],
      [0.912,-4.362,3.329],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [10,4,9],
      [7,1,0],
      [0,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.707,4.471],[-4.122,-1.489]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.6,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-wittenburgervaart-180532-amsterdam",
  name: "Pand bij Wittenburgervaart (180532)",
  description: "De gevel aan de waterzijde is circa 6,87 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01535/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
