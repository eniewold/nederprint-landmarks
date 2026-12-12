// Brouwersgracht 43 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179755",
  origin: [121203.13,488041.95],
  groundHeight: 43.784,
  groundSamplePoints: [[2.939,5.816],[4.226,5.335],[1.652,6.297],[3.306,6.799]],
  groundNapM: 0.794,
  parts: [
  {
    vertices: [
      [-0.106,5.507,-0.55],
      [5.041,3.584,-0.55],
      [-0.018,-5.807,-0.55],
      [-4.964,-3.142,-0.55],
      [-2.475,-4.483,-0.55],
      [2.499,4.534,-0.55],
      [2.499,4.534,14.391],
      [-0.106,5.507,10.439],
      [5.041,3.584,10.469],
      [-4.964,-3.142,10.204],
      [-2.475,-4.483,14.261],
      [-0.018,-5.807,10.18],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [9,0,3],
      [0,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.04,3.589],[-0.108,5.513]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.1,0.72],[5.18,7.44,0.58],[8.34,10.59,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.23,
    sill: true,
    ledge: 4.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-43-amsterdam",
  name: "Brouwersgracht 43",
  description: "De gevel aan de waterzijde is circa 5,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/16/TMX7316010203-002936/pano_0008_000010/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
