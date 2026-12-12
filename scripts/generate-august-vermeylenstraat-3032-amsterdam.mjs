// August Vermeylenstraat 30–32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138219",
  origin: [117296.33,487363.87],
  groundHeight: 42.662,
  groundSamplePoints: [[2.152,8.17],[-2.16,-8.17]],
  groundNapM: -0.328,
  parts: [
  {
    vertices: [
      [-6.648,-5.578,-0.55],
      [-3.024,8.151,-0.55],
      [6.501,5.637,-0.55],
      [6.458,5.471,-0.55],
      [6.596,5.437,-0.55],
      [3.017,-8.129,-0.55],
      [-3.024,8.151,7.714],
      [-6.648,-5.578,7.601],
      [3.017,-8.129,7.537],
      [6.596,5.437,7.648],
      [6.458,5.471,7.649],
      [6.501,5.637,7.65],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [4,9,8],
      [8,5,4],
      [3,10,9],
      [9,4,3],
      [2,11,10],
      [10,3,2],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.025,8.14],[-6.648,-5.59]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.51,0.72],[4.7,6.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.58,
    sill: false,
    ledge: 4.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "august-vermeylenstraat-3032-amsterdam",
  name: "August Vermeylenstraat 30–32",
  description: "De gevel aan de waterzijde is circa 14,2 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000895/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
