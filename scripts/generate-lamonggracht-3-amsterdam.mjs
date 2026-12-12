// Lamonggracht 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122578",
  origin: [123707.03,487988.38],
  groundHeight: 43.785,
  groundSamplePoints: [[-6.098,1.765],[-5.765,2.906],[-6.43,0.624],[-7.106,2.059]],
  groundNapM: 0.795,
  parts: [
  {
    vertices: [
      [-5.263,-0.967,-0.55],
      [-3.976,3.609,-0.55],
      [5.46,0.871,-0.55],
      [4.136,-3.694,-0.55],
      [-5.263,-0.967,13.771],
      [4.136,-3.694,13.763],
      [5.46,0.871,13.865],
      [-3.976,3.609,13.872],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,6],
      [6,2,1],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.137,3.67],[-5.466,-0.894]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.26,0.72],[4.45,6.66,0.65],[7.67,9.89,0.65],[10.9,13.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.75,
    sill: false,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "lamonggracht-3-amsterdam",
  name: "Lamonggracht 3",
  description: "De gevel aan de waterzijde is circa 4,75 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02518/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
