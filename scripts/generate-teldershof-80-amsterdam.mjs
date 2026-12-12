// Teldershof 80 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238976",
  origin: [114982.76,488180.49],
  groundHeight: 42.646,
  groundSamplePoints: [[-4.401,2.73],[-5.451,2.71]],
  groundNapM: -0.344,
  parts: [
  {
    vertices: [
      [-3.099,5.573,-0.55],
      [2.906,5.685,-0.55],
      [3.116,-5.566,-0.55],
      [-2.89,-5.68,-0.55],
      [3.012,0.04,-0.55],
      [-2.995,-0.063,-0.55],
      [2.906,5.685,6.392],
      [-3.099,5.573,6.388],
      [-2.995,-0.063,7.945],
      [3.012,0.04,7.951],
      [-2.89,-5.68,6.279],
      [3.116,-5.566,6.288],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [1,6,4],
      [9,4,6],
      [10,5,3],
      [5,10,8],
      [10,3,2],
      [2,11,10],
      [4,9,11],
      [11,2,4],
      [7,8,6],
      [9,6,8],
      [8,10,9],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.902,5.681],[-3.104,5.568]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,5.86,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.5,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "teldershof-80-amsterdam",
  name: "Teldershof 80",
  description: "De gevel aan de waterzijde is circa 6,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_04-06-15_01337/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
