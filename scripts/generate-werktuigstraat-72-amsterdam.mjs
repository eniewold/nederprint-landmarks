// Werktuigstraat 72 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249205",
  origin: [121834.09,491236.86],
  groundHeight: 44.301,
  groundSamplePoints: [[1.323,4.783],[0.313,5.063],[2.332,4.504],[1.603,5.795]],
  groundNapM: 1.311,
  parts: [
  {
    vertices: [
      [-1.056,4.056,-0.55],
      [2.983,2.939,-0.55],
      [1.054,-4.027,-0.55],
      [-2.985,-2.909,-0.55],
      [2.983,2.939,6.914],
      [-1.056,4.056,6.914],
      [1.054,-4.027,6.718],
      [-2.985,-2.909,6.718],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.982,2.923],[-1.057,4.041]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.16,0.72],[4.35,6.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.87,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "werktuigstraat-72-amsterdam",
  name: "Werktuigstraat 72",
  description: "De gevel aan de waterzijde is circa 4,19 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_02406/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
