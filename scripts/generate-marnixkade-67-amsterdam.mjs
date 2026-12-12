// Marnixkade 67 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168307",
  origin: [120402.81,488052.51],
  groundHeight: 43.783,
  groundSamplePoints: [[-6.101,2.378],[-5.587,3.715],[-6.616,1.041],[-7.081,2.755]],
  groundNapM: 0.793,
  parts: [
  {
    vertices: [
      [3.774,-4.575,-0.55],
      [-5.872,-0.78,-0.55],
      [-3.812,4.568,-0.55],
      [5.889,0.771,-0.55],
      [4.941,-1.625,-0.55],
      [-5.492,0.206,-0.55],
      [-4.038,3.983,-0.55],
      [-2.826,1.44,17.186],
      [-2.826,1.44,17.38],
      [-2.988,1.971,16.789],
      [-4.038,3.983,14.769],
      [-5.492,0.206,14.494],
      [-3.812,4.568,13.922],
      [4.941,-1.625,17.453],
      [5.889,0.771,13.975],
      [-5.872,-0.78,13.068],
      [3.774,-4.575,13.173],
      [-3.649,0.976,16.387],
    ],
    faces: [
      [5,0,1],
      [3,6,2],
      [6,3,4],
      [0,5,4],
      [6,4,5],
      [7,8,9],
      [11,6,5],
      [6,11,10],
      [12,2,6],
      [6,10,12],
      [3,14,4],
      [13,4,14],
      [15,5,1],
      [5,15,11],
      [2,12,3],
      [14,3,12],
      [15,1,0],
      [0,16,15],
      [7,17,8],
      [4,13,16],
      [16,0,4],
      [14,12,9],
      [8,13,9],
      [10,9,12],
      [14,9,13],
      [17,11,15],
      [8,16,13],
      [16,8,17],
      [16,17,15],
      [9,17,7],
      [17,9,10],
      [17,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.812,4.567],[-5.871,-0.781]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.01,0.72],[5.09,7.42,0.58],[8.32,10.65,0.58],[11.55,13.88,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.52,
    sill: true,
    ledge: 4.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-67-amsterdam",
  name: "Marnixkade 67",
  description: "De gevel aan de waterzijde is circa 5,73 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02542/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
