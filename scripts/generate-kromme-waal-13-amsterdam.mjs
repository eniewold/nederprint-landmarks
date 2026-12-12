// Kromme Waal 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182253",
  origin: [122006.48,487581.62],
  groundHeight: 44.886,
  groundSamplePoints: [[6.21,-3.763],[6.575,-2.306],[7.228,-4.018],[7.593,-2.561]],
  groundNapM: 1.896,
  parts: [
  {
    vertices: [
      [-3.324,5.795,-0.55],
      [5.63,-0.517,-0.55],
      [4.169,-6.348,-0.55],
      [-6.481,1.525,-0.55],
      [-4.783,3.821,-0.55],
      [4.968,-3.157,-0.55],
      [4.968,-3.157,15.597],
      [5.63,-0.517,11.268],
      [4.169,-6.348,10.034],
      [-4.783,3.821,15.668],
      [-6.481,1.525,10.485],
      [-3.324,5.795,11.468],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [1,7,5],
      [6,5,7],
      [5,6,8],
      [8,2,5],
      [10,4,3],
      [4,10,9],
      [8,3,2],
      [3,8,10],
      [0,11,7],
      [7,1,0],
      [11,0,4],
      [4,9,11],
      [9,8,6],
      [8,9,10],
      [6,7,11],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.17,-6.351],[5.63,-0.52]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.27,0.72],[5.35,7.78,0.58],[8.68,11.11,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.75,
    sill: true,
    ledge: 4.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "kromme-waal-13-amsterdam",
  name: "Kromme Waal 13",
  description: "De gevel aan de waterzijde is circa 6,01 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01922/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
