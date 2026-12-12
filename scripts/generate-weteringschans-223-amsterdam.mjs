// Weteringschans 223 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168176",
  origin: [121441.63,485856.4],
  groundHeight: 43.734,
  groundSamplePoints: [[-0.44,8.07],[0.439,7.983],[-1.319,8.157],[-0.336,9.115]],
  groundNapM: 0.744,
  parts: [
  {
    vertices: [
      [2.238,-7.138,-0.55],
      [-3.663,-6.542,-0.55],
      [-2.331,6.903,-0.55],
      [1.184,6.554,-0.55],
      [1.243,7.148,-0.55],
      [3.631,6.911,-0.55],
      [-3.663,-6.542,17.758],
      [2.238,-7.138,17.769],
      [1.243,7.148,17.62],
      [1.184,6.554,17.626],
      [3.631,6.911,17.625],
      [-2.331,6.903,17.619],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,5],
      [10,5,8],
      [5,10,0],
      [7,0,10],
      [2,11,3],
      [9,3,11],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.532,6.319],[-2.291,6.897]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.89,0.72],[4.97,7.29,0.58],[8.19,10.51,0.58],[11.41,13.73,0.58],[14.63,16.95,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.59,
    sill: true,
    ledge: 4.41,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-223-amsterdam",
  name: "Weteringschans 223",
  description: "De gevel aan de waterzijde is circa 5,85 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_001238/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
