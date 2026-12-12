// Stettineiland 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247661",
  origin: [120438.9,489691.62],
  groundHeight: 42.625,
  groundSamplePoints: [[3.677,3.073],[-3.679,-3.082]],
  groundNapM: -0.365,
  parts: [
  {
    vertices: [
      [5.399,-2.72,-0.55],
      [1.724,-5.795,-0.55],
      [-5.403,2.718,-0.55],
      [-1.726,5.793,-0.55],
      [-0.032,3.768,-0.55],
      [-3.592,0.556,-0.55],
      [-0.893,-2.669,-0.55],
      [2.789,0.397,-0.55],
      [-3.592,0.556,9.979],
      [-3.592,0.556,7.977],
      [-0.893,-2.669,13.67],
      [-5.403,2.718,8.131],
      [-1.726,5.793,8.167],
      [-0.032,3.768,8.023],
      [1.724,-5.795,9.959],
      [5.399,-2.72,9.98],
      [-0.032,3.768,9.823],
      [2.789,0.397,13.681],
    ],
    faces: [
      [4,2,3],
      [7,0,1],
      [7,5,4],
      [2,4,5],
      [6,7,1],
      [5,7,6],
      [9,5,6],
      [9,10,8],
      [10,9,6],
      [9,2,5],
      [2,9,11],
      [2,11,3],
      [12,3,11],
      [3,12,13],
      [13,4,3],
      [14,6,1],
      [6,14,10],
      [14,1,0],
      [0,15,14],
      [9,8,16],
      [16,13,9],
      [13,16,17],
      [7,4,13],
      [13,17,7],
      [7,17,15],
      [15,0,7],
      [12,11,13],
      [9,13,11],
      [8,10,17],
      [17,16,8],
      [10,14,17],
      [15,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.724,-5.799],[5.399,-2.723]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.53,0.72],[4.42,6.58,0.65],[7.33,9.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.4,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-52-amsterdam",
  name: "Stettineiland 52",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/12/28/TMX7316010203-000529/pano_0000_000894/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
