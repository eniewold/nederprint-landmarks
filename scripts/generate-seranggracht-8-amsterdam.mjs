// Seranggracht 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135503",
  origin: [124049.53,487885.33],
  groundHeight: 43.501,
  groundSamplePoints: [[6.673,-1.948],[6.993,-0.853],[6.354,-3.042],[7.681,-2.242]],
  groundNapM: 0.511,
  parts: [
  {
    vertices: [
      [-4.741,3.762,-0.55],
      [6.018,0.621,-0.55],
      [4.738,-3.757,-0.55],
      [-6.02,-0.616,-0.55],
      [6.018,0.621,13.03],
      [-4.741,3.762,13.133],
      [4.738,-3.757,12.96],
      [-6.02,-0.616,13.064],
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
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.738,-3.758],[6.017,0.62]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.25,0.65],[7.26,9.28,0.65],[10.29,12.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.94,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-8-amsterdam",
  name: "Seranggracht 8",
  description: "De gevel aan de waterzijde is circa 4,56 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02984/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
