// Tweede Wittenburgerdwarsstraat 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180577",
  origin: [123236.79,487229.24],
  groundHeight: 44.205,
  groundSamplePoints: [[-6.267,-4.274],[4.273,6.285]],
  groundNapM: 1.215,
  parts: [
  {
    vertices: [
      [-6.31,-2.309,-0.55],
      [2.318,6.34,-0.55],
      [6.325,2.342,-0.55],
      [-2.315,-6.308,-0.55],
      [-4.751,-0.747,-0.55],
      [-0.948,-4.939,-0.55],
      [1.365,5.383,-0.55],
      [3.97,4.692,-0.55],
      [2.318,6.34,9.108],
      [1.365,5.383,8.336],
      [1.365,5.383,9.065],
      [3.35,4.118,8.334],
      [3.35,4.118,8.885],
      [-4.751,-0.747,2.854],
      [-4.751,-0.747,8.259],
      [3.97,4.692,8.341],
      [3.97,4.692,8.91],
      [-6.31,-2.309,2.938],
      [-2.315,-6.308,2.752],
      [-0.948,-4.939,2.678],
      [-0.948,-4.939,8.238],
      [6.325,2.342,8.33],
    ],
    faces: [
      [5,3,0],
      [6,1,7],
      [7,2,5],
      [5,0,4],
      [5,6,7],
      [6,5,4],
      [9,1,6],
      [9,10,8],
      [1,9,8],
      [12,9,11],
      [9,12,10],
      [13,6,4],
      [13,14,9],
      [6,13,9],
      [12,11,15],
      [15,16,12],
      [1,8,15],
      [15,7,1],
      [16,15,8],
      [18,0,3],
      [0,18,17],
      [20,13,19],
      [13,20,14],
      [13,4,0],
      [0,17,13],
      [7,15,21],
      [21,2,7],
      [5,19,3],
      [18,3,19],
      [2,21,19],
      [19,5,2],
      [20,19,21],
      [10,12,8],
      [16,8,12],
      [13,17,19],
      [18,19,17],
      [9,14,11],
      [21,15,11],
      [20,11,14],
      [20,21,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.318,6.329],[-6.311,-2.32]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.89,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.53,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-wittenburgerdwarsstraat-4-amsterdam",
  name: "Tweede Wittenburgerdwarsstraat 4",
  description: "De gevel aan de waterzijde is circa 12,22 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001982/pano_0000_000632/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
