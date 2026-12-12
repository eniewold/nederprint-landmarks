// Nicolaas Witsenkade 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179083",
  origin: [121455.51,485729.13],
  groundHeight: 43.589,
  groundSamplePoints: [[-0.944,-9.024],[-2.575,-8.86],[0.686,-9.188],[-1.049,-10.068]],
  groundNapM: 0.599,
  parts: [
  {
    vertices: [
      [2.453,-8.006,-0.55],
      [-4.071,-7.35,-0.55],
      [-2.504,7.878,-0.55],
      [0.929,7.525,-0.55],
      [0.958,7.82,-0.55],
      [4.048,7.501,-0.55],
      [-4.071,-7.35,16.35],
      [2.453,-8.006,16.355],
      [0.958,7.82,16.123],
      [0.929,7.525,16.127],
      [4.048,7.501,16.125],
      [-2.504,7.878,16.125],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,5],
      [10,5,8],
      [5,10,0],
      [7,0,10],
      [2,11,3],
      [9,3,11],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.071,-7.353],[2.452,-8.008]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.1,0.72],[4.29,6.37,0.65],[7.38,9.47,0.65],[10.48,12.57,0.65],[13.58,15.67,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.31,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-16-amsterdam",
  name: "Nicolaas Witsenkade 16",
  description: "De gevel aan de waterzijde is circa 6,56 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00827/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
