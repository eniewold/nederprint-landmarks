// Wolbrantskerkweg 69 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122903",
  origin: [114832.37,485859.24],
  groundHeight: 42.553,
  groundSamplePoints: [[1.258,-8.679]],
  groundNapM: -0.437,
  parts: [
  {
    vertices: [
      [-1.172,-6.958,-0.55],
      [-5.191,5.421,-0.55],
      [0.573,7.27,-0.55],
      [2.953,-0.046,-0.55],
      [3.942,0.288,-0.55],
      [5.574,-4.762,-0.55],
      [4.602,-5.107,-0.55],
      [3.704,0.207,-0.55],
      [-2.799,-1.947,-0.55],
      [5.574,-4.762,10.122],
      [3.942,0.288,9.999],
      [-5.191,5.421,6.101],
      [-2.799,-1.947,6.13],
      [2.953,-0.046,9.989],
      [2.953,-0.046,6.154],
      [-2.799,-1.947,9.932],
      [-1.172,-6.958,10.055],
      [4.602,-5.107,10.113],
      [3.704,0.207,9.996],
      [0.573,7.27,6.125],
    ],
    faces: [
      [7,4,5],
      [8,6,0],
      [3,8,1],
      [1,2,3],
      [6,7,5],
      [3,6,8],
      [7,6,3],
      [4,10,5],
      [9,5,10],
      [11,1,8],
      [8,12,11],
      [12,15,14],
      [13,14,15],
      [16,0,6],
      [6,17,16],
      [12,8,0],
      [12,16,15],
      [16,12,0],
      [14,13,18],
      [7,3,14],
      [14,18,7],
      [17,6,5],
      [5,9,17],
      [2,19,3],
      [14,3,19],
      [1,11,2],
      [19,2,11],
      [7,18,4],
      [10,4,18],
      [12,14,11],
      [19,11,14],
      [17,9,18],
      [15,16,17],
      [10,18,9],
      [13,15,17],
      [17,18,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.58,-5.03],[0.584,7.244]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.77,0.72],[3.96,5.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.09,
    sill: false,
    ledge: 3.29,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "wolbrantskerkweg-69-amsterdam",
  name: "Wolbrantskerkweg 69",
  description: "De gevel aan de waterzijde is circa 12,91 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_06-44-43_01132/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
