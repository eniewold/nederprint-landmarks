// Stettineiland 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247658",
  origin: [120427.45,489682.08],
  groundHeight: 42.646,
  groundSamplePoints: [[3.196,2.661],[-3.188,-2.663]],
  groundNapM: -0.344,
  parts: [
  {
    vertices: [
      [5.963,-2.746,-0.55],
      [1.669,-6.361,-0.55],
      [-5.977,2.774,-0.55],
      [-1.643,6.34,-0.55],
      [-0.049,4.437,-0.55],
      [-4.345,0.824,-0.55],
      [-1.193,-2.94,-0.55],
      [3.116,0.655,-0.55],
      [-4.345,0.824,10.481],
      [-4.345,0.824,7.993],
      [-1.193,-2.94,14.867],
      [-5.977,2.774,8.113],
      [-1.643,6.34,8.107],
      [-0.049,4.437,10.459],
      [-0.049,4.437,7.99],
      [1.669,-6.361,10.784],
      [5.963,-2.746,10.807],
      [3.116,0.655,14.866],
    ],
    faces: [
      [5,2,3],
      [0,6,7],
      [6,0,1],
      [4,5,3],
      [5,7,6],
      [7,5,4],
      [9,5,6],
      [9,10,8],
      [10,9,6],
      [9,2,5],
      [2,9,11],
      [2,11,12],
      [12,3,2],
      [9,8,13],
      [13,14,9],
      [3,12,14],
      [14,4,3],
      [15,1,0],
      [0,16,15],
      [15,6,1],
      [6,15,10],
      [14,13,17],
      [7,4,14],
      [14,17,7],
      [7,17,16],
      [16,0,7],
      [11,9,12],
      [14,12,9],
      [8,10,17],
      [17,13,8],
      [10,15,16],
      [16,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.67,-6.364],[5.963,-2.748]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.63,0.72],[3.82,5.4,0.65],[6.41,8.0,0.65],[9.01,10.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.23,
    sill: false,
    ledge: 3.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-46-amsterdam",
  name: "Stettineiland 46",
  description: "De gevel aan de waterzijde is circa 5,61 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/12/28/TMX7316010203-000529/pano_0000_000897/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
