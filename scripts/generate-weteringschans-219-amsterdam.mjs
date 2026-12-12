// Weteringschans 219 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179521",
  origin: [121429.91,485857.7],
  groundHeight: 43.65,
  groundSamplePoints: [[0.866,8.401],[-0.653,8.552],[2.386,8.251],[0.97,9.446]],
  groundNapM: 0.66,
  parts: [
  {
    vertices: [
      [-2.305,7.361,-0.55],
      [3.773,6.759,-0.55],
      [2.376,-7.31,-0.55],
      [-3.841,-6.695,-0.55],
      [-2.342,7.025,-0.55],
      [1.102,7.024,-0.55],
      [-2.507,5.518,-0.55],
      [3.773,6.759,17.639],
      [1.102,7.024,4.618],
      [1.102,7.024,17.644],
      [2.376,-7.31,17.82],
      [-3.841,-6.695,17.831],
      [-2.305,7.361,4.633],
      [-2.342,7.025,4.683],
      [-2.507,5.518,17.674],
      [-2.507,5.518,11.702],
      [0.633,5.174,17.668],
      [0.633,5.174,11.707],
      [-2.342,7.025,11.06],
      [0.938,6.376,4.717],
      [0.938,6.376,11.186],
      [0.938,6.376,17.652],
    ],
    faces: [
      [4,0,5],
      [6,1,2],
      [2,3,6],
      [6,4,5],
      [1,6,5],
      [8,9,7],
      [1,5,8],
      [8,7,1],
      [1,7,2],
      [10,2,7],
      [10,3,2],
      [3,10,11],
      [12,0,4],
      [4,13,12],
      [15,6,3],
      [15,11,14],
      [11,15,3],
      [15,14,16],
      [16,17,15],
      [13,4,6],
      [13,15,18],
      [15,13,6],
      [20,8,19],
      [20,21,9],
      [8,20,9],
      [0,12,8],
      [8,5,0],
      [21,20,17],
      [17,16,21],
      [13,18,19],
      [20,19,18],
      [15,17,18],
      [20,18,17],
      [7,9,21],
      [11,10,16],
      [16,14,11],
      [7,21,16],
      [7,16,10],
      [8,12,19],
      [13,19,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.772,6.757],[-2.306,7.359]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.06,0.72],[5.14,7.35,0.58],[8.25,10.46,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.1,
    sill: true,
    ledge: 4.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-219-amsterdam",
  name: "Weteringschans 219",
  description: "De gevel aan de waterzijde is circa 6,11 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_001239/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
