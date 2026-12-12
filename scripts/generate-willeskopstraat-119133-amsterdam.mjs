// Willeskopstraat 119–133 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012144521",
  origin: [127667.26,478635.73],
  groundHeight: 41.868,
  groundSamplePoints: [[-0.0,-7.195],[4.086,-7.195],[-4.087,-7.196],[-0.0,-8.245]],
  groundNapM: -1.122,
  parts: [
  {
    vertices: [
      [8.172,5.851,-0.55],
      [8.173,-5.857,-0.55],
      [-8.173,-5.857,-0.55],
      [-8.176,5.834,-0.55],
      [-8.173,-5.857,11.273],
      [8.173,-5.857,11.281],
      [-8.176,5.834,11.286],
      [8.172,5.851,11.293],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.174,-5.846],[8.173,-5.845]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.63,0.72],[3.82,5.4,0.65],[6.41,8.0,0.65],[9.01,10.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.23,
    sill: false,
    ledge: 3.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "willeskopstraat-119133-amsterdam",
  name: "Willeskopstraat 119–133",
  description: "De gevel aan de waterzijde is circa 16,35 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/07/20/TMX7316010203-000850/pano_0000_001478/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
