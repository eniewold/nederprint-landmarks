// Scheepsbouwweg 143 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249151",
  origin: [121803.41,491084.68],
  groundHeight: 44.225,
  groundSamplePoints: [[6.357,-1.758],[6.656,-0.675],[6.057,-2.841],[5.345,-1.478]],
  groundNapM: 1.235,
  parts: [
  {
    vertices: [
      [3.445,-3.269,-0.55],
      [-4.652,-1.031,-0.55],
      [-3.449,3.301,-0.55],
      [4.643,1.063,-0.55],
      [3.445,-3.269,7.053],
      [4.643,1.063,7.025],
      [-3.449,3.301,6.932],
      [-4.652,-1.031,6.96],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.445,-3.284],[4.642,1.047]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.99,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-143-amsterdam",
  name: "Scheepsbouwweg 143",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00403/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
