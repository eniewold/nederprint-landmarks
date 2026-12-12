// Pieter Vlamingstraat 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012075601",
  origin: [123512.18,486387.67],
  groundHeight: 43.372,
  groundSamplePoints: [[-2.148,6.444],[-3.335,6.053],[-0.961,6.836],[-2.477,7.441]],
  groundNapM: 0.382,
  parts: [
  {
    vertices: [
      [4.094,-4.376,-0.55],
      [-0.648,-5.96,-0.55],
      [-4.103,4.379,-0.55],
      [0.645,5.945,-0.55],
      [3.747,-3.336,-0.55],
      [-1.0,-4.905,-0.55],
      [-3.661,3.056,-0.55],
      [1.086,4.626,-0.55],
      [-3.661,3.056,15.139],
      [-1.0,-4.905,15.148],
      [-4.103,4.379,12.7],
      [0.645,5.945,12.689],
      [1.086,4.626,15.12],
      [-0.648,-5.96,12.229],
      [4.094,-4.376,12.254],
      [3.747,-3.336,15.13],
    ],
    faces: [
      [4,0,1],
      [3,6,2],
      [6,3,7],
      [5,4,1],
      [6,7,5],
      [4,5,7],
      [8,6,5],
      [5,9,8],
      [10,2,6],
      [6,8,10],
      [2,10,11],
      [11,3,2],
      [3,11,7],
      [12,7,11],
      [13,1,0],
      [0,14,13],
      [13,5,1],
      [5,13,9],
      [7,12,4],
      [15,4,12],
      [4,15,14],
      [14,0,4],
      [10,8,11],
      [12,11,8],
      [8,9,12],
      [15,12,9],
      [13,15,9],
      [15,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.649,5.945],[-4.1,4.379]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.71,0.72],[4.79,6.91,0.58],[7.81,9.92,0.58],[10.82,12.94,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.58,
    sill: true,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-vlamingstraat-30-amsterdam",
  name: "Pieter Vlamingstraat 30",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003675/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
