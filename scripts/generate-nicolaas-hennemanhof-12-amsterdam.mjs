// Nicolaas Hennemanhof 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012069810",
  origin: [128091.11,485586.28],
  groundHeight: 44.291,
  groundSamplePoints: [[5.128,0.522],[5.821,1.311]],
  groundNapM: 1.301,
  parts: [
  {
    vertices: [
      [3.658,-6.497,-0.55],
      [-6.882,2.905,-0.55],
      [-3.724,6.493,-0.55],
      [5.759,-1.869,-0.55],
      [6.893,-2.826,-0.55],
      [-6.882,2.905,8.526],
      [3.658,-6.497,8.609],
      [-3.724,6.493,8.648],
      [5.759,-1.869,8.724],
      [6.893,-2.826,8.734],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [5,1,0],
      [0,6,5],
      [5,2,1],
      [2,5,7],
      [2,7,3],
      [8,3,7],
      [4,9,6],
      [6,0,4],
      [3,8,4],
      [9,4,8],
      [5,6,8],
      [8,7,5],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.658,-6.493],[6.892,-2.823]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72],[3.84,5.39,0.65],[6.4,7.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.59,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-hennemanhof-12-amsterdam",
  name: "Nicolaas Hennemanhof 12",
  description: "De gevel aan de waterzijde is circa 4,89 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000027/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
