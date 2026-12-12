// Veemarkt 98 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012115870",
  origin: [124413.27,486723.72],
  groundHeight: 44.105,
  groundSamplePoints: [[0.034,-7.357],[1.919,-7.349],[-1.851,-7.366],[0.038,-8.407]],
  groundNapM: 1.115,
  parts: [
  {
    vertices: [
      [3.797,-5.982,-0.55],
      [-3.743,-6.014,-0.55],
      [-3.797,6.003,-0.55],
      [3.743,6.035,-0.55],
      [-3.773,0.87,-0.55],
      [-0.477,6.017,-0.55],
      [3.743,6.035,4.469],
      [-0.477,6.017,4.473],
      [0.91,0.694,5.443],
      [0.91,0.694,4.533],
      [-0.477,6.017,5.887],
      [-3.797,6.003,6.857],
      [-3.773,0.87,4.535],
      [-3.773,0.87,6.813],
      [3.797,-5.982,4.607],
      [-3.743,-6.014,4.614],
    ],
    faces: [
      [4,2,5],
      [4,3,0],
      [0,1,4],
      [3,4,5],
      [5,7,6],
      [6,3,5],
      [7,10,8],
      [8,9,7],
      [12,2,4],
      [12,13,11],
      [2,12,11],
      [2,11,7],
      [7,5,2],
      [10,7,11],
      [3,6,0],
      [14,0,6],
      [12,4,1],
      [1,15,12],
      [14,1,0],
      [1,14,15],
      [8,12,9],
      [12,8,13],
      [10,11,13],
      [13,8,10],
      [6,7,9],
      [12,15,9],
      [14,6,9],
      [14,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.742,-6.024],[3.798,-5.991]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.93,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.57,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-98-amsterdam",
  name: "Veemarkt 98",
  description: "De gevel aan de waterzijde is circa 7,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000227/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
