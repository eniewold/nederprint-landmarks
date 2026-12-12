// Brouwersgracht 29 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179835",
  origin: [121235.0,488033.01],
  groundHeight: 44.113,
  groundSamplePoints: [[2.867,3.266],[2.277,4.655],[3.276,4.233],[1.278,5.077]],
  groundNapM: 1.123,
  parts: [
  {
    vertices: [
      [-0.653,3.283,-0.55],
      [3.342,1.595,-0.55],
      [0.461,-3.466,-0.55],
      [-3.268,-1.427,-0.55],
      [2.15,2.098,-0.55],
      [-0.654,-2.856,-0.55],
      [-0.654,-2.856,13.214],
      [0.461,-3.466,10.732],
      [-0.653,3.283,12.894],
      [-3.268,-1.427,13.078],
      [3.342,1.595,10.506],
      [2.15,2.098,13.021],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [7,5,2],
      [5,7,6],
      [8,0,3],
      [3,9,8],
      [9,3,5],
      [5,6,9],
      [1,10,2],
      [7,2,10],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,10],
      [10,11,6],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.34,1.6],[-0.655,3.289]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.29,0.72],[4.37,6.17,0.58],[7.07,8.88,0.58],[9.78,11.59,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.23,
    sill: true,
    ledge: 3.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-29-amsterdam",
  name: "Brouwersgracht 29",
  description: "De gevel aan de waterzijde is circa 4,34 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/16/TMX7316010203-002936/pano_0008_000016/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
