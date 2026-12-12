// Hoek van Hollandstraat 9–15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132073",
  origin: [118056.52,484598.25],
  groundHeight: 43.657,
  groundSamplePoints: [[6.922,0.014],[6.932,-3.764],[6.912,3.791],[7.972,0.017]],
  groundNapM: 0.667,
  parts: [
  {
    vertices: [
      [5.594,-7.559,-0.55],
      [-5.548,-7.589,-0.55],
      [-5.59,7.522,-0.55],
      [5.552,7.55,-0.55],
      [0.034,7.536,-0.55],
      [0.094,-7.574,-0.55],
      [5.552,7.55,12.292],
      [0.034,7.536,16.354],
      [-5.548,-7.589,12.327],
      [0.094,-7.574,16.361],
      [5.594,-7.559,12.312],
      [-5.59,7.522,12.334],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [2,11,4],
      [7,4,11],
      [10,5,0],
      [5,10,9],
      [8,9,7],
      [7,11,8],
      [6,7,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.593,-7.545],[5.551,7.565]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.98,0.72],[4.17,6.11,0.65],[7.12,9.06,0.65],[10.07,12.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.65,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoek-van-hollandstraat-915-amsterdam",
  name: "Hoek van Hollandstraat 9–15",
  description: "De gevel aan de waterzijde is circa 15,11 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/05/06/TMX7316010203-001691/pano_0001_003007/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
