// Majanggracht 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012072046",
  origin: [123874.07,487917.73],
  groundHeight: 43.357,
  groundSamplePoints: [[-6.678,1.954],[-6.993,0.874],[-6.362,3.034],[-7.686,2.249]],
  groundNapM: 0.367,
  parts: [
  {
    vertices: [
      [4.753,-3.745,-0.55],
      [-6.012,-0.599,-0.55],
      [-4.75,3.72,-0.55],
      [6.016,0.574,-0.55],
      [5.311,0.779,-0.55],
      [4.358,-3.63,-0.55],
      [6.016,0.574,13.066],
      [5.311,0.779,13.073],
      [5.311,0.779,15.948],
      [-4.75,3.72,15.974],
      [3.219,-2.857,15.902],
      [3.219,-2.857,13.186],
      [4.753,-3.745,13.181],
      [-6.012,-0.599,15.92],
      [4.358,-3.63,13.185],
      [4.358,-3.63,15.893],
      [4.471,-3.24,15.898],
      [4.471,-3.24,13.175],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [2,9,7],
      [7,4,2],
      [8,7,9],
      [7,8,11],
      [10,11,8],
      [3,6,0],
      [12,0,6],
      [13,2,1],
      [2,13,9],
      [14,1,5],
      [14,15,13],
      [1,14,13],
      [12,5,0],
      [5,12,14],
      [11,10,16],
      [16,17,11],
      [17,16,14],
      [15,14,16],
      [8,9,10],
      [15,16,10],
      [13,10,9],
      [13,15,10],
      [7,11,17],
      [12,6,17],
      [17,14,12],
      [7,17,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.751,3.735],[-6.013,-0.584]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.01,0.72],[4.2,6.21,0.65],[7.22,9.22,0.65],[10.23,12.24,0.65],[13.25,15.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.89,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-15-amsterdam",
  name: "Majanggracht 15",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02872/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
