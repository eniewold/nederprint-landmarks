// Pand bij Nieuwe Vaart (226192) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012226192",
  origin: [125646.4,486705.78],
  groundHeight: 44.575,
  groundSamplePoints: [[-1.296,9.36],[-2.784,9.153],[0.192,9.566],[-1.441,10.4]],
  groundNapM: 1.585,
  parts: [
  {
    vertices: [
      [4.052,-7.256,-0.55],
      [3.942,-7.275,-0.55],
      [3.986,-7.597,-0.55],
      [-1.858,-8.433,-0.55],
      [-4.086,7.621,-0.55],
      [1.866,8.448,-0.55],
      [4.052,-7.256,9.854],
      [1.866,8.448,9.853],
      [-1.858,-8.433,9.781],
      [3.986,-7.597,9.853],
      [3.942,-7.275,9.853],
      [-4.086,7.621,9.78],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [5,7,0],
      [6,0,7],
      [8,3,2],
      [2,9,8],
      [1,10,9],
      [9,2,1],
      [4,11,5],
      [7,5,11],
      [11,4,3],
      [3,8,11],
      [10,1,0],
      [0,6,10],
      [8,9,10],
      [7,11,10],
      [10,6,7],
      [8,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.866,8.436],[-4.087,7.609]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.04,0.72],[4.23,6.17,0.65],[7.18,9.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.75,
    sill: false,
    ledge: 3.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-226192-amsterdam",
  name: "Pand bij Nieuwe Vaart (226192)",
  description: "De gevel aan de waterzijde is circa 6,01 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/06/TMX7316010203-000354/pano_0005_000168/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
