// Prinsengracht 774 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171006",
  origin: [121649.71,486077.48],
  groundHeight: 43.574,
  groundSamplePoints: [[-3.223,10.017],[-5.126,9.51],[-1.321,10.524],[-3.494,11.032]],
  groundNapM: 0.584,
  parts: [
  {
    vertices: [
      [-6.681,7.7,-0.55],
      [0.931,9.728,-0.55],
      [5.155,-4.665,-0.55],
      [7.023,-10.955,-0.55],
      [4.365,-11.636,-0.55],
      [2.747,-6.313,-0.55],
      [-2.055,-7.682,-0.55],
      [5.388,-5.446,-0.55],
      [1.887,-6.558,-0.55],
      [0.931,9.728,18.665],
      [-6.681,7.7,18.731],
      [-2.055,-7.682,18.013],
      [1.887,-6.558,17.981],
      [7.023,-10.955,10.777],
      [5.388,-5.446,11.01],
      [4.365,-11.636,10.721],
      [5.155,-4.665,17.995],
      [5.388,-5.446,17.958],
      [2.747,-6.313,10.946],
      [2.747,-6.313,17.975],
    ],
    faces: [
      [7,3,4],
      [8,6,0],
      [8,2,5],
      [5,7,4],
      [1,8,0],
      [7,5,2],
      [2,8,1],
      [0,10,9],
      [9,1,0],
      [11,0,6],
      [0,11,10],
      [12,6,8],
      [6,12,11],
      [7,14,13],
      [13,3,7],
      [15,4,3],
      [3,13,15],
      [1,9,16],
      [16,2,1],
      [2,16,14],
      [14,7,2],
      [17,14,16],
      [18,8,5],
      [18,19,12],
      [8,18,12],
      [15,5,4],
      [5,15,18],
      [19,18,14],
      [14,17,19],
      [15,13,14],
      [14,18,15],
      [10,11,12],
      [19,16,12],
      [19,17,16],
      [10,12,9],
      [9,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.93,9.727],[-6.681,7.698]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.95,0.72],[4.14,6.1,0.65],[7.11,9.07,0.65],[10.08,12.05,0.65],[13.06,15.02,0.65],[16.03,17.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 18.63,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-774-amsterdam",
  name: "Prinsengracht 774",
  description: "De gevel aan de waterzijde is circa 7,88 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01361/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
