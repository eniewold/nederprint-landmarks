// Griseldestraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012072227",
  origin: [118354.63,487721.63],
  groundHeight: 43.752,
  groundSamplePoints: [[1.626,-4.482],[-0.942,-5.304],[4.193,-3.659],[1.946,-5.482]],
  groundNapM: 0.762,
  parts: [
  {
    vertices: [
      [-3.922,-4.832,-0.55],
      [-6.181,2.204,-0.55],
      [-2.253,3.41,-0.55],
      [-1.988,2.589,-0.55],
      [4.389,4.545,-0.55],
      [6.348,-1.541,-0.55],
      [-1.988,2.589,14.451],
      [-2.253,3.41,14.453],
      [4.389,4.545,14.382],
      [-6.181,2.204,14.496],
      [-3.922,-4.832,14.477],
      [6.348,-1.541,14.366],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,6],
      [6,3,2],
      [3,6,8],
      [8,4,3],
      [10,1,0],
      [1,10,9],
      [1,9,7],
      [7,2,1],
      [11,0,5],
      [0,11,10],
      [4,8,11],
      [11,5,4],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.921,-4.841],[6.349,-1.551]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.71,0.72],[3.9,5.59,0.65],[6.6,8.3,0.65],[9.31,11.0,0.65],[12.01,13.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.35,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "griseldestraat-1-amsterdam",
  name: "Griseldestraat 1",
  description: "De gevel aan de waterzijde is circa 10,78 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001953/pano_0000_000301/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
