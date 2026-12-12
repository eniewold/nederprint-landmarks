// Hoek van Hollandstraat 25–31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012086893",
  origin: [118056.6,484568.07],
  groundHeight: 44.098,
  groundSamplePoints: [[6.927,0.019],[6.938,-3.731],[6.916,3.769],[7.977,0.022]],
  groundNapM: 1.108,
  parts: [
  {
    vertices: [
      [-5.33,7.472,-0.55],
      [5.557,7.501,-0.55],
      [5.598,-7.499,-0.55],
      [-5.33,-7.528,-0.55],
      [0.103,-7.514,-0.55],
      [0.059,7.486,-0.55],
      [5.598,-7.499,11.877],
      [5.557,7.501,11.88],
      [0.103,-7.514,15.908],
      [0.059,7.486,15.913],
      [-5.33,-7.528,12.023],
      [-5.33,7.472,12.06],
    ],
    faces: [
      [1,2,4],
      [4,3,0],
      [5,1,4],
      [4,0,5],
      [1,7,6],
      [6,2,1],
      [6,4,2],
      [4,6,8],
      [5,9,7],
      [7,1,5],
      [10,3,4],
      [4,8,10],
      [0,11,5],
      [9,5,11],
      [10,0,3],
      [0,10,11],
      [6,7,8],
      [9,8,7],
      [8,9,11],
      [11,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.598,-7.485],[5.556,7.515]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.87,0.72],[4.06,5.9,0.65],[6.91,8.74,0.65],[9.75,11.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.23,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoek-van-hollandstraat-2531-amsterdam",
  name: "Hoek van Hollandstraat 25–31",
  description: "De gevel aan de waterzijde is circa 15,0 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/05/06/TMX7316010203-001691/pano_0001_003013/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
