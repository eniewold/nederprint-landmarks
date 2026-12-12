// Ernest Staesstraat 29–31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012149060",
  origin: [117734.84,487746.92],
  groundHeight: 43.449,
  groundSamplePoints: [[-5.91,-0.392],[-6.78,-0.163],[-5.039,-0.622],[-5.577,-0.896]],
  groundNapM: 0.459,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 19 m².",
  parts: [
  {
    vertices: [
      [-2.893,7.448,-0.55],
      [7.344,4.748,-0.55],
      [3.773,-8.79,-0.55],
      [-5.613,-6.315,-0.55],
      [-3.825,0.463,-0.55],
      [-4.006,0.511,-0.55],
      [-5.613,-6.315,14.865],
      [3.773,-8.79,14.889],
      [-3.825,0.463,14.863],
      [7.344,4.748,14.885],
      [-2.893,7.448,14.858],
      [-4.006,0.511,14.862],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [6,3,2],
      [2,7,6],
      [8,4,3],
      [3,6,8],
      [0,10,1],
      [9,1,10],
      [1,9,2],
      [7,2,9],
      [11,5,4],
      [4,8,11],
      [10,0,5],
      [5,11,10],
      [7,9,8],
      [8,6,7],
      [10,11,8],
      [10,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.613,-6.315],[3.773,-8.79]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.78,0.65],[6.79,8.59,0.65],[9.6,11.39,0.65],[12.4,14.19,0.65]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ernest-staesstraat-2931-amsterdam",
  name: "Ernest Staesstraat 29–31",
  description: "De gevel aan de waterzijde is circa 9,71 m breed. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/29/TMX7316010203-002067/pano_0000_000421/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
