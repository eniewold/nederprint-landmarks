// Amstel 258 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182633",
  origin: [121913.06,486291.67],
  groundHeight: 43.967,
  groundSamplePoints: [[5.901,1.796],[5.572,2.782],[6.23,0.811],[6.897,2.128]],
  groundNapM: 0.977,
  parts: [
  {
    vertices: [
      [-4.093,-3.315,-0.55],
      [-5.299,0.543,-0.55],
      [4.01,3.353,-0.55],
      [5.278,-0.602,-0.55],
      [-4.093,-3.315,13.831],
      [5.278,-0.602,14.138],
      [4.01,3.353,14.119],
      [-5.299,0.543,13.814],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,3],
      [5,3,6],
      [1,7,2],
      [6,2,7],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.278,-0.602],[3.963,3.34]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,2.93,0.72],[4.12,5.76,0.65],[6.77,8.41,0.65],[9.42,11.06,0.65],[12.07,13.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.07,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-258-amsterdam",
  name: "Amstel 258",
  description: "De gevel aan de waterzijde is circa 4,16 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01257/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
