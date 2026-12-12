// Goudreinetstraat 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012087444",
  origin: [121892.15,491535.33],
  groundHeight: 44.292,
  groundSamplePoints: [[4.83,-1.329],[5.162,-0.124],[4.498,-2.534],[5.842,-1.608]],
  groundNapM: 1.302,
  parts: [
  {
    vertices: [
      [-2.857,3.395,-0.55],
      [4.192,1.455,-0.55],
      [2.865,-3.367,-0.55],
      [-4.185,-1.427,-0.55],
      [4.192,1.455,7.166],
      [-2.857,3.395,7.124],
      [2.865,-3.367,7.178],
      [-4.185,-1.427,7.137],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[2.864,-3.381],[4.192,1.44]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.29,0.72],[4.48,6.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.13,
    sill: false,
    ledge: 3.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudreinetstraat-20-amsterdam",
  name: "Goudreinetstraat 20",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00233/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
