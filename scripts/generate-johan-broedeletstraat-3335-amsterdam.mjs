// Johan Broedeletstraat 33–35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012067163",
  origin: [117331.6,487497.54],
  groundHeight: 42.605,
  groundSamplePoints: [[-2.115,-8.075],[2.12,8.079]],
  groundNapM: -0.385,
  parts: [
  {
    vertices: [
      [-3.071,8.052,-0.55],
      [6.63,5.515,-0.55],
      [3.07,-8.025,-0.55],
      [-6.615,-5.492,-0.55],
      [6.63,5.515,7.748],
      [-3.071,8.052,7.691],
      [3.07,-8.025,7.72],
      [-6.615,-5.492,7.664],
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
    line: [[-3.072,8.042],[-6.616,-5.502]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.54,0.72],[4.73,6.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.63,
    sill: false,
    ledge: 4.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-broedeletstraat-3335-amsterdam",
  name: "Johan Broedeletstraat 33–35",
  description: "De gevel aan de waterzijde is circa 14,0 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000909/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
