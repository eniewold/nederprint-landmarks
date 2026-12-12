// Nieuwe Achtergracht 99 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170353",
  origin: [122470.78,486243.98],
  groundHeight: 43.9,
  groundSamplePoints: [[2.066,-6.841],[3.409,-6.431],[0.723,-7.251],[2.372,-7.845]],
  groundNapM: 0.91,
  parts: [
  {
    vertices: [
      [-4.371,4.734,-0.55],
      [1.006,6.355,-0.55],
      [4.356,-4.727,-0.55],
      [-1.019,-6.368,-0.55],
      [1.006,6.355,17.254],
      [-4.371,4.734,17.396],
      [4.356,-4.727,17.445],
      [-1.019,-6.368,17.587],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-1.015,-6.37],[4.359,-4.73]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.7,0.65],[6.71,8.48,0.65],[9.49,11.25,0.65],[12.26,14.02,0.65],[15.03,16.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.43,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-99-amsterdam",
  name: "Nieuwe Achtergracht 99",
  description: "De gevel aan de waterzijde is circa 5,62 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02329/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
