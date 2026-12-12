// Rini Ottehof 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012245945",
  origin: [129312.64,484484.75],
  groundHeight: 44.554,
  groundSamplePoints: [[-5.723,5.029],[-4.799,6.082],[-6.648,3.976],[-6.512,5.721]],
  groundNapM: 1.564,
  parts: [
  {
    vertices: [
      [-6.556,2.034,-0.55],
      [-2.86,6.247,-0.55],
      [6.559,-2.024,-0.55],
      [2.848,-6.251,-0.55],
      [1.266,-4.856,-0.55],
      [4.629,-0.329,-0.55],
      [-6.556,2.034,8.939],
      [1.266,-4.856,3.038],
      [1.266,-4.856,8.947],
      [4.629,-0.329,2.96],
      [4.629,-0.329,8.895],
      [2.848,-6.251,3.161],
      [-2.86,6.247,8.887],
      [6.559,-2.024,3.109],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [9,10,7],
      [8,7,10],
      [7,4,3],
      [3,11,7],
      [12,1,0],
      [0,6,12],
      [2,13,3],
      [11,3,13],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.86,6.245],[-6.557,2.032]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.57,0.65],[6.58,8.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.86,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "rini-ottehof-14-amsterdam",
  name: "Rini Ottehof 14",
  description: "De gevel aan de waterzijde is circa 5,61 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/09/10/TMX7316010203-001921/pano_0001_000158/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
