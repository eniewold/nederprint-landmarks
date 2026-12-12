// Rini Ottehof 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012245946",
  origin: [129316.27,484488.89],
  groundHeight: 44.556,
  groundSamplePoints: [[-5.725,5.024],[-6.615,4.01],[-4.835,6.038],[-6.514,5.716]],
  groundNapM: 1.566,
  parts: [
  {
    vertices: [
      [-6.49,2.106,-0.55],
      [-2.929,6.162,-0.55],
      [6.488,-2.109,-0.55],
      [2.929,-6.164,-0.55],
      [4.372,-0.25,-0.55],
      [0.946,-4.424,-0.55],
      [4.372,-0.25,8.924],
      [4.372,-0.25,2.963],
      [-2.929,6.162,8.922],
      [1.214,-4.063,8.901],
      [1.214,-4.063,2.972],
      [0.946,-4.424,2.974],
      [2.929,-6.164,3.133],
      [-6.49,2.106,8.896],
      [0.946,-4.424,8.899],
      [6.488,-2.109,3.132],
      [1.29,-4.164,8.901],
      [1.29,-4.164,2.98],
    ],
    faces: [
      [5,4,2],
      [2,3,5],
      [4,0,1],
      [0,4,5],
      [1,8,7],
      [7,4,1],
      [6,7,8],
      [7,6,9],
      [9,10,7],
      [11,5,3],
      [3,12,11],
      [11,0,5],
      [11,14,13],
      [0,11,13],
      [13,1,0],
      [1,13,8],
      [2,15,3],
      [12,3,15],
      [4,7,2],
      [15,2,7],
      [10,9,17],
      [16,17,9],
      [14,11,17],
      [17,16,14],
      [8,13,9],
      [9,6,8],
      [14,16,9],
      [14,9,13],
      [7,10,17],
      [12,15,17],
      [17,11,12],
      [7,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.93,6.162],[-6.49,2.105]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.02,0.72],[4.12,5.76,0.65],[6.86,8.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.86,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "rini-ottehof-16-amsterdam",
  name: "Rini Ottehof 16",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/09/10/TMX7316010203-001921/pano_0001_000159/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
