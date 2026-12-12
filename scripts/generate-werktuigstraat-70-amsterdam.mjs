// Werktuigstraat 70 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249206",
  origin: [121830.04,491237.98],
  groundHeight: 44.317,
  groundSamplePoints: [[1.328,4.783],[0.315,5.064],[2.341,4.503],[1.609,5.795]],
  groundNapM: 1.327,
  parts: [
  {
    vertices: [
      [1.065,-4.029,-0.55],
      [-2.985,-2.908,-0.55],
      [-1.058,4.059,-0.55],
      [2.994,2.936,-0.55],
      [-2.985,-2.908,6.693],
      [1.065,-4.029,6.692],
      [2.994,2.936,6.911],
      [-1.058,4.059,6.912],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.993,2.921],[-1.058,4.044]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.16,0.72],[4.35,6.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.86,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "werktuigstraat-70-amsterdam",
  name: "Werktuigstraat 70",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_02406/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
