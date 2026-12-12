// Hoek van Hollandstraat 49–55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012087733",
  origin: [118056.73,484522.65],
  groundHeight: 43.905,
  groundSamplePoints: [[6.925,0.019],[6.935,-3.821],[6.914,3.859],[7.975,0.022]],
  groundNapM: 0.915,
  parts: [
  {
    vertices: [
      [-5.17,7.653,-0.55],
      [5.553,7.68,-0.55],
      [5.596,-7.679,-0.55],
      [-5.328,-7.712,-0.55],
      [-5.449,2.676,-0.55],
      [0.046,7.666,-0.55],
      [0.075,-7.696,-0.55],
      [0.075,-7.696,16.117],
      [5.596,-7.679,12.055],
      [5.553,7.68,12.065],
      [0.046,7.666,16.117],
      [-5.449,2.676,12.158],
      [-5.328,-7.712,12.231],
      [-5.17,7.653,12.365],
    ],
    faces: [
      [5,1,2],
      [4,6,3],
      [5,4,0],
      [6,5,2],
      [4,5,6],
      [8,6,2],
      [6,8,7],
      [5,10,9],
      [9,1,5],
      [1,9,8],
      [8,2,1],
      [11,4,3],
      [3,12,11],
      [12,3,6],
      [6,7,12],
      [11,0,4],
      [0,11,13],
      [0,13,5],
      [10,5,13],
      [10,7,8],
      [8,9,10],
      [12,7,11],
      [13,11,10],
      [7,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.596,-7.665],[5.553,7.695]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.92,0.72],[4.11,5.99,0.65],[7.0,8.88,0.65],[9.89,11.77,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.41,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoek-van-hollandstraat-4955-amsterdam",
  name: "Hoek van Hollandstraat 49–55",
  description: "De gevel aan de waterzijde is circa 15,36 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/04/26/TMX7316010203-001143/pano_0001_002617/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
