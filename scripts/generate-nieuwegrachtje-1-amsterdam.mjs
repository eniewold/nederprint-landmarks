// Nieuwegrachtje 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181211",
  origin: [122379.14,487099.72],
  groundHeight: 43.312,
  groundSamplePoints: [[4.508,3.62],[-5.606,-2.357]],
  groundNapM: 0.322,
  parts: [
  {
    vertices: [
      [1.417,4.529,-0.55],
      [5.816,0.656,-0.55],
      [-1.214,-4.745,-0.55],
      [-5.818,-0.286,-0.55],
      [3.536,2.664,-0.55],
      [-3.562,-2.471,-0.55],
      [5.816,0.656,13.352],
      [3.536,2.664,16.069],
      [-1.214,-4.745,13.159],
      [1.417,4.529,13.555],
      [-5.818,-0.286,13.286],
      [-3.562,-2.471,16.11],
    ],
    faces: [
      [5,4,2],
      [4,1,2],
      [0,5,3],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [8,2,1],
      [1,6,8],
      [3,10,0],
      [9,0,10],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [0,9,4],
      [7,4,9],
      [6,7,8],
      [11,8,7],
      [10,11,9],
      [7,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.416,4.543],[-5.818,-0.273]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.26,0.72],[4.45,6.67,0.65],[7.68,9.9,0.65],[10.91,13.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.77,
    sill: false,
    ledge: 3.78,
  },
  {
    line: [[5.815,0.67],[1.416,4.543]],
    margin: 0.47,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.65,0.65],[3.84,5.48,0.65],[6.49,8.13,0.65],[9.14,10.78,0.65],[11.79,13.43,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwegrachtje-1-amsterdam",
  name: "Nieuwegrachtje 1",
  description: "De gevel aan de waterzijde is circa 8,69 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/06/TMX7316010203-000354/pano_0001_001229/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
