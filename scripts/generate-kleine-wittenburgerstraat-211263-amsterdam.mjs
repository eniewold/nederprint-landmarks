// Kleine Wittenburgerstraat 211–263 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180558",
  origin: [123318.77,487194.04],
  groundHeight: 44.552,
  groundSamplePoints: [[5.202,-5.113],[7.412,-2.865],[2.992,-7.361],[5.951,-5.849]],
  groundNapM: 1.562,
  parts: [
  {
    vertices: [
      [-0.18,-8.651,-0.55],
      [-8.68,-0.175,-0.55],
      [0.129,8.646,-0.55],
      [8.66,0.34,-0.55],
      [7.665,-0.682,-0.55],
      [7.721,-0.738,-0.55],
      [7.665,-0.682,27.747],
      [8.66,0.34,27.747],
      [7.721,-0.738,27.747],
      [-0.18,-8.651,27.742],
      [0.129,8.646,27.734],
      [-8.68,-0.175,27.729],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [3,7,6],
      [6,4,3],
      [4,6,8],
      [8,5,4],
      [5,8,9],
      [9,0,5],
      [2,10,3],
      [7,3,10],
      [11,2,1],
      [2,11,10],
      [11,1,0],
      [0,9,11],
      [7,10,6],
      [9,8,6],
      [10,11,6],
      [9,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.18,-8.662],[8.659,0.329]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.95,0.72],[4.14,6.12,0.65],[7.13,9.11,0.65],[10.12,12.1,0.65],[13.11,15.09,0.65],[16.1,18.09,0.65],[19.1,21.08,0.65],[22.09,24.07,0.65],[25.08,27.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 27.7,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "kleine-wittenburgerstraat-211263-amsterdam",
  name: "Kleine Wittenburgerstraat 211–263",
  description: "De gevel aan de waterzijde is circa 12,61 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 9 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00872/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
