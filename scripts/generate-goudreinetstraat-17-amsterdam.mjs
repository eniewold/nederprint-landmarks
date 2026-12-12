// Goudreinetstraat 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062774",
  origin: [121888.17,491520.87],
  groundHeight: 44.381,
  groundSamplePoints: [[4.826,-1.331],[5.158,-0.126],[4.493,-2.536],[5.838,-1.61]],
  groundNapM: 1.391,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.858,3.391,-0.55],
      [4.189,1.452,-0.55],
      [2.86,-3.368,-0.55],
      [-4.184,-1.428,-0.55],
      [4.189,1.452,7.094],
      [-2.858,3.391,7.052],
      [2.86,-3.368,7.084],
      [-4.184,-1.428,7.042],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.86,-3.382],[4.188,1.438]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.04,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudreinetstraat-17-amsterdam",
  name: "Goudreinetstraat 17",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00221/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
