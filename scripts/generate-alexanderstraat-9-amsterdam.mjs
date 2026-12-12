// Alexanderstraat 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180650",
  origin: [123241.71,486309.9],
  groundHeight: 44.132,
  groundSamplePoints: [[-5.488,-3.667],[-6.261,-2.513],[-4.715,-4.821],[-6.36,-4.252]],
  groundNapM: 1.142,
  parts: [
  {
    vertices: [
      [2.823,5.224,-0.55],
      [5.907,0.603,-0.55],
      [-2.824,-5.224,-0.55],
      [-5.915,-0.608,-0.55],
      [-5.498,-1.232,-0.55],
      [-5.372,-0.246,-0.55],
      [2.823,5.224,14.55],
      [-5.372,-0.246,12.274],
      [-5.372,-0.246,14.443],
      [-4.944,-0.846,12.28],
      [-4.944,-0.846,14.434],
      [-5.915,-0.608,12.103],
      [-2.824,-5.224,14.363],
      [5.907,0.603,14.476],
      [-5.498,-1.232,12.102],
      [-5.498,-1.232,14.426],
    ],
    faces: [
      [5,4,3],
      [5,0,1],
      [5,2,4],
      [2,5,1],
      [7,8,6],
      [0,5,7],
      [7,6,0],
      [10,7,9],
      [7,10,8],
      [3,11,5],
      [7,5,11],
      [12,2,1],
      [1,13,12],
      [0,6,13],
      [13,1,0],
      [14,3,4],
      [3,14,11],
      [14,4,2],
      [14,12,15],
      [12,14,2],
      [14,15,9],
      [10,9,15],
      [6,8,10],
      [12,13,10],
      [10,15,12],
      [6,10,13],
      [7,11,14],
      [14,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.912,-0.608],[-2.82,-5.224]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.94,0.72],[5.02,7.31,0.58],[8.21,10.49,0.58],[11.39,13.67,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.31,
    sill: true,
    ledge: 4.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderstraat-9-amsterdam",
  name: "Alexanderstraat 9",
  description: "De gevel aan de waterzijde is circa 5,56 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/14/TMX7316010203-002857/pano_0010_000029/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
