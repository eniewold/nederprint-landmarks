// Brouwersgracht 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171077",
  origin: [121336.46,488048.94],
  groundHeight: 43.637,
  groundSamplePoints: [[-2.623,-5.138],[-1.27,-5.638],[-3.976,-4.637],[-2.987,-6.122]],
  groundNapM: 0.647,
  parts: [
  {
    vertices: [
      [-0.34,5.195,-0.55],
      [4.77,2.42,-0.55],
      [0.635,-4.733,-0.55],
      [-2.824,-3.144,-0.55],
      [-4.684,-2.749,-0.55],
      [-4.477,-2.385,-0.55],
      [-4.562,-2.347,-0.55],
      [2.087,3.877,-0.55],
      [-2.011,-3.517,-0.55],
      [2.087,3.877,16.125],
      [-0.34,5.195,11.28],
      [4.77,2.42,10.674],
      [-4.562,-2.347,11.235],
      [-4.477,-2.385,11.398],
      [0.635,-4.733,10.96],
      [-2.824,-3.144,14.58],
      [-2.011,-3.517,16.146],
      [-4.684,-2.749,11.39],
    ],
    faces: [
      [5,6,0],
      [7,1,2],
      [3,4,5],
      [3,7,8],
      [7,2,8],
      [0,3,5],
      [7,3,0],
      [0,10,7],
      [9,7,10],
      [7,9,11],
      [11,1,7],
      [12,0,6],
      [0,12,10],
      [12,6,5],
      [5,13,12],
      [1,11,2],
      [14,2,11],
      [15,3,8],
      [8,16,15],
      [17,4,3],
      [3,15,17],
      [14,8,2],
      [8,14,16],
      [17,5,4],
      [5,17,13],
      [11,9,16],
      [16,14,11],
      [13,17,15],
      [15,16,9],
      [13,10,12],
      [13,15,9],
      [10,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.86,-2.871],[0.551,-4.872]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.1,0.72],[4.29,6.07,0.65],[7.08,8.87,0.65],[9.88,11.66,0.65]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-44-amsterdam",
  name: "Brouwersgracht 44",
  description: "De gevel aan de waterzijde is circa 5,77 m breed. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01253/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
