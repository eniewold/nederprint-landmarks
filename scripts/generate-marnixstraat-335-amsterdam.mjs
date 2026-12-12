// Marnixstraat 335 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170816",
  origin: [120197.27,487319.08],
  groundHeight: 43.055,
  groundSamplePoints: [[7.734,-1.48],[8.034,0.094],[7.435,-3.055]],
  groundNapM: 0.065,
  parts: [
  {
    vertices: [
      [5.81,-4.391,-0.55],
      [-6.998,-1.938,-0.55],
      [-5.802,4.361,-0.55],
      [7.008,1.907,-0.55],
      [6.963,1.668,-0.55],
      [4.701,-4.177,-0.55],
      [6.963,1.668,19.074],
      [6.963,1.668,16.639],
      [7.008,1.907,19.073],
      [6.824,1.694,19.074],
      [6.824,1.694,16.957],
      [-5.802,4.361,19.042],
      [-6.998,-1.938,19.068],
      [4.701,-4.177,18.836],
      [4.701,-4.177,19.096],
      [5.81,-4.391,16.29],
    ],
    faces: [
      [4,2,3],
      [5,4,0],
      [2,5,1],
      [2,4,5],
      [3,8,7],
      [7,4,3],
      [6,7,8],
      [6,10,7],
      [10,6,9],
      [11,2,1],
      [1,12,11],
      [13,1,5],
      [13,14,12],
      [1,13,12],
      [2,11,3],
      [8,3,11],
      [4,7,15],
      [15,0,4],
      [15,5,0],
      [5,15,13],
      [10,9,13],
      [14,13,9],
      [11,12,14],
      [6,8,9],
      [11,14,9],
      [11,9,8],
      [15,7,10],
      [10,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.809,-4.377],[7.007,1.921]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.61,3.95,0.72],[4.67,6.98,0.58],[7.88,10.18,0.58],[11.08,13.39,0.58],[14.29,16.6,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.52,
    sill: true,
    ledge: 4.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-335-amsterdam",
  name: "Marnixstraat 335",
  description: "De gevel aan de waterzijde is circa 6,41 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000499/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
