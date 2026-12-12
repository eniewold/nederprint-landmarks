// Veemarkt 102 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135603",
  origin: [124428.35,486723.79],
  groundHeight: 44.23,
  groundSamplePoints: [[0.033,-7.36],[1.917,-7.351],[-1.852,-7.368],[0.037,-8.41]],
  groundNapM: 1.24,
  parts: [
  {
    vertices: [
      [3.796,-5.983,-0.55],
      [-3.743,-6.018,-0.55],
      [-3.797,6.0,-0.55],
      [3.742,6.032,-0.55],
      [-3.773,0.588,-0.55],
      [0.131,6.017,-0.55],
      [0.131,6.017,5.604],
      [0.131,6.017,4.368],
      [-3.797,6.0,6.634],
      [3.742,6.032,4.356],
      [-3.773,0.588,4.427],
      [-3.743,-6.018,4.482],
      [-3.773,0.588,6.651],
      [3.796,-5.983,4.457],
      [-0.269,0.67,4.414],
      [-0.269,0.67,5.732],
      [-0.396,3.657,4.39],
      [-0.396,3.657,5.752],
    ],
    faces: [
      [0,1,4],
      [4,2,5],
      [4,3,0],
      [3,4,5],
      [2,8,7],
      [7,5,2],
      [6,7,8],
      [5,7,9],
      [9,3,5],
      [10,4,1],
      [1,11,10],
      [10,2,4],
      [10,12,8],
      [2,10,8],
      [3,9,0],
      [13,0,9],
      [13,1,0],
      [1,13,11],
      [15,10,14],
      [10,15,12],
      [16,17,14],
      [15,14,17],
      [7,6,16],
      [17,16,6],
      [12,15,17],
      [6,8,17],
      [12,17,8],
      [13,9,14],
      [10,11,14],
      [7,16,9],
      [13,14,11],
      [14,9,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.743,-6.027],[3.796,-5.993]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.78,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.42,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-102-amsterdam",
  name: "Veemarkt 102",
  description: "De gevel aan de waterzijde is circa 7,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000229/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
