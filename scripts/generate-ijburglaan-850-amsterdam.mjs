// IJburglaan 850 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012130434",
  origin: [128316.64,485274.17],
  groundHeight: 45.528,
  groundSamplePoints: [[-5.204,-5.92],[-4.193,-6.808],[-6.214,-5.032],[-5.897,-6.709]],
  groundNapM: 2.538,
  parts: [
  {
    vertices: [
      [2.284,6.675,-0.55],
      [6.327,3.123,-0.55],
      [-2.291,-6.685,-0.55],
      [-6.334,-3.133,-0.55],
      [-3.623,-0.049,-0.55],
      [0.841,-3.121,-0.55],
      [2.284,6.675,12.007],
      [-3.623,-0.049,6.477],
      [-3.623,-0.049,11.911],
      [0.841,-3.121,6.409],
      [0.841,-3.121,11.957],
      [-2.291,-6.685,6.372],
      [6.327,3.123,12.046],
      [-6.334,-3.133,6.445],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [5,9,11],
      [11,2,5],
      [0,6,1],
      [12,1,6],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [13,4,3],
      [4,13,7],
      [11,3,2],
      [3,11,13],
      [6,8,10],
      [10,12,6],
      [9,7,11],
      [13,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.334,-3.13],[-2.291,-6.682]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.9,0.72],[4.09,5.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.35,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-850-amsterdam",
  name: "IJburglaan 850",
  description: "De gevel aan de waterzijde is circa 5,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000476/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
