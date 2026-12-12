// Blauwvoetstraat 2–4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012081442",
  origin: [117694.64,487742.4],
  groundHeight: 43.69,
  groundSamplePoints: [[-2.161,-8.176],[-4.503,-7.556],[0.181,-8.796],[-2.43,-9.191]],
  groundNapM: 0.7,
  parts: [
  {
    vertices: [
      [-6.379,-5.653,-0.55],
      [-6.327,-5.462,-0.55],
      [-6.448,-5.428,-0.55],
      [-2.868,8.119,-0.55],
      [6.506,5.648,-0.55],
      [2.869,-8.102,-0.55],
      [1.268,7.029,-0.55],
      [3.926,6.328,-0.55],
      [2.869,-8.102,14.623],
      [6.506,5.648,15.007],
      [-2.868,8.119,14.833],
      [-6.448,-5.428,14.456],
      [1.268,7.029,15.06],
      [1.268,7.029,14.91],
      [0.865,5.314,14.863],
      [0.865,5.314,17.263],
      [3.497,4.767,14.915],
      [3.497,4.767,17.268],
      [-6.379,-5.653,14.452],
      [3.926,6.328,14.959],
      [3.926,6.328,15.109],
      [-6.327,-5.462,14.458],
    ],
    faces: [
      [1,2,3],
      [5,6,7],
      [7,4,5],
      [5,0,1],
      [6,1,3],
      [6,5,1],
      [4,9,8],
      [8,5,4],
      [11,3,2],
      [3,11,10],
      [15,13,14],
      [13,15,12],
      [15,14,16],
      [16,17,15],
      [18,0,5],
      [5,8,18],
      [3,10,6],
      [13,6,10],
      [19,20,17],
      [17,16,19],
      [13,12,19],
      [7,6,13],
      [20,19,12],
      [19,7,13],
      [7,19,4],
      [9,4,19],
      [18,1,0],
      [1,18,21],
      [11,2,1],
      [1,21,11],
      [15,17,12],
      [20,12,17],
      [13,10,14],
      [9,19,16],
      [18,8,21],
      [10,11,14],
      [9,16,8],
      [21,14,11],
      [16,14,8],
      [14,21,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.5,-5.631],[2.869,-8.111]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.73,0.72],[3.92,5.63,0.65],[6.64,8.36,0.65],[9.37,11.09,0.65],[12.1,13.81,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.45,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "blauwvoetstraat-24-amsterdam",
  name: "Blauwvoetstraat 2–4",
  description: "De gevel aan de waterzijde is circa 9,69 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/29/TMX7316010203-002067/pano_0000_000427/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
