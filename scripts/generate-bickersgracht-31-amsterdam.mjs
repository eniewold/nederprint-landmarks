// Bickersgracht 31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167844",
  origin: [121052.68,488658.6],
  groundHeight: 43.029,
  groundSamplePoints: [[-7.502,-0.527],[-7.661,-2.282],[-7.344,1.229],[-8.548,-0.432]],
  groundNapM: 0.039,
  parts: [
  {
    vertices: [
      [4.465,-5.107,-0.55],
      [-6.474,-4.157,-0.55],
      [-5.84,2.865,-0.55],
      [-0.393,2.44,-0.55],
      [-0.052,6.245,-0.55],
      [5.433,5.756,-0.55],
      [-6.474,-4.157,5.37],
      [4.465,-5.107,5.214],
      [-0.052,6.245,5.338],
      [-0.393,2.44,5.322],
      [5.433,5.756,5.26],
      [-5.84,2.865,5.4],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [9,4,3],
      [4,9,8],
      [4,8,10],
      [10,5,4],
      [5,10,7],
      [7,0,5],
      [2,11,9],
      [9,3,2],
      [6,2,1],
      [2,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.841,2.863],[-6.475,-4.159]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.39,0.72],[3.58,4.69,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.33,
    sill: false,
    ledge: 2.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "bickersgracht-31-amsterdam",
  name: "Bickersgracht 31",
  description: "De gevel aan de waterzijde is circa 7,05 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000207/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
