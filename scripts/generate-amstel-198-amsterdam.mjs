// Amstel 198 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182678",
  origin: [121818.99,486611.17],
  groundHeight: 44.577,
  groundSamplePoints: [[2.382,0.077],[2.877,-1.68],[1.887,1.834],[3.393,0.362]],
  groundNapM: 1.587,
  parts: [
  {
    vertices: [
      [1.902,-3.863,-0.55],
      [-2.346,0.911,-0.55],
      [-0.016,3.182,-0.55],
      [0.094,3.213,-0.55],
      [1.98,-3.122,-0.55],
      [1.885,-3.152,-0.55],
      [2.075,-3.815,-0.55],
      [-2.346,0.911,14.982],
      [1.902,-3.863,15.051],
      [2.075,-3.815,15.058],
      [1.885,-3.152,15.062],
      [-0.016,3.182,15.103],
      [1.98,-3.122,15.066],
      [0.094,3.213,15.108],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [5,6,0],
      [3,5,2],
      [1,5,0],
      [7,1,0],
      [0,8,7],
      [8,0,6],
      [6,9,8],
      [5,10,9],
      [9,6,5],
      [1,7,2],
      [11,2,7],
      [10,5,4],
      [4,12,10],
      [3,13,12],
      [12,4,3],
      [2,11,3],
      [13,3,11],
      [10,12,13],
      [8,9,10],
      [11,7,10],
      [10,13,11],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.073,-3.803],[0.093,3.225]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.86,0.65],[6.87,8.7,0.65],[9.71,11.54,0.65],[12.55,14.38,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.02,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-198-amsterdam",
  name: "Amstel 198",
  description: "De gevel aan de waterzijde is circa 7,3 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01120/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
