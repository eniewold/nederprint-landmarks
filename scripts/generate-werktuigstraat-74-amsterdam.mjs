// Werktuigstraat 74 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249204",
  origin: [121838.13,491235.74],
  groundHeight: 44.223,
  groundSamplePoints: [[1.327,4.783],[2.339,4.503],[0.315,5.063],[1.607,5.795]],
  groundNapM: 1.233,
  parts: [
  {
    vertices: [
      [1.063,-4.027,-0.55],
      [-2.986,-2.907,-0.55],
      [-1.057,4.059,-0.55],
      [2.99,2.936,-0.55],
      [-2.986,-2.907,6.801],
      [1.063,-4.027,6.832],
      [2.99,2.936,6.99],
      [-1.057,4.059,6.96],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.99,2.921],[-1.058,4.043]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.28,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.92,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "werktuigstraat-74-amsterdam",
  name: "Werktuigstraat 74",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_02407/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
