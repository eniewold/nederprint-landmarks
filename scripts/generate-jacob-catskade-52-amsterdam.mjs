// Jacob Catskade 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162757",
  origin: [120248.45,488319.0],
  groundHeight: 43.526,
  groundSamplePoints: [[2.462,-6.411],[3.63,-5.963],[1.295,-6.859],[2.838,-7.392]],
  groundNapM: 0.536,
  parts: [
  {
    vertices: [
      [4.312,-4.253,-0.55],
      [-0.357,-6.046,-0.55],
      [-4.313,4.261,-0.55],
      [0.355,6.052,-0.55],
      [1.279,3.649,-0.55],
      [-3.416,1.926,-0.55],
      [0.355,6.052,14.475],
      [-4.313,4.261,14.445],
      [-3.416,1.926,14.576],
      [-0.581,2.704,15.193],
      [-0.581,2.704,14.609],
      [-3.416,1.926,15.174],
      [1.279,3.649,15.227],
      [1.279,3.649,14.611],
      [-0.357,-6.046,14.75],
      [4.312,-4.253,14.806],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [2,7,3],
      [6,3,7],
      [7,2,5],
      [5,8,7],
      [8,11,10],
      [9,10,11],
      [10,9,13],
      [12,13,9],
      [3,6,4],
      [13,4,6],
      [8,5,1],
      [8,14,11],
      [14,8,1],
      [14,1,0],
      [0,15,14],
      [13,12,15],
      [0,4,13],
      [13,15,0],
      [8,10,7],
      [6,7,10],
      [13,6,10],
      [11,14,9],
      [15,12,9],
      [15,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.356,-6.047],[4.313,-4.255]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.79,0.72],[4.87,7.26,0.58],[8.16,10.54,0.58],[11.44,13.83,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.75,
    sill: true,
    ledge: 4.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-52-amsterdam",
  name: "Jacob Catskade 52",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02079/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
