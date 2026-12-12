// Nieuwe Oostenburgerdwarsstraat 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180785",
  origin: [123476.74,487065.43],
  groundHeight: 43.513,
  groundSamplePoints: [[5.069,4.978],[7.251,2.758],[2.888,7.198],[5.818,5.714]],
  groundNapM: 0.523,
  parts: [
  {
    vertices: [
      [8.469,-0.398,-0.55],
      [0.268,-8.46,-0.55],
      [-8.461,0.42,-0.55],
      [-0.255,8.482,-0.55],
      [-4.162,4.644,-0.55],
      [4.471,-4.328,-0.55],
      [-0.255,8.482,14.49],
      [-4.162,4.644,18.848],
      [8.469,-0.398,14.384],
      [-8.461,0.42,14.201],
      [0.268,-8.46,14.3],
      [4.471,-4.328,18.845],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [4,7,6],
      [6,3,4],
      [3,6,8],
      [8,0,3],
      [2,9,4],
      [7,4,9],
      [9,2,1],
      [1,10,9],
      [8,5,0],
      [5,8,11],
      [10,1,5],
      [5,11,10],
      [6,7,8],
      [11,8,7],
      [7,9,11],
      [10,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.469,-0.408],[-0.256,8.471]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,4.08,0.72],[5.16,7.56,0.58],[8.46,10.85,0.58],[11.75,14.15,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.79,
    sill: false,
    ledge: 4.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-oostenburgerdwarsstraat-9-amsterdam",
  name: "Nieuwe Oostenburgerdwarsstraat 9",
  description: "De gevel aan de waterzijde is circa 12,45 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001982/pano_0000_000839/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
