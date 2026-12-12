// Hoek van Hollandstraat 41–47 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012095068",
  origin: [118056.69,484537.9],
  groundHeight: 43.878,
  groundSamplePoints: [[6.921,0.014],[6.911,3.796],[6.932,-3.769],[7.971,0.017]],
  groundNapM: 0.888,
  parts: [
  {
    vertices: [
      [5.593,-7.57,-0.55],
      [-5.555,-7.598,-0.55],
      [-5.597,7.532,-0.55],
      [5.55,7.56,-0.55],
      [0.058,7.546,-0.55],
      [0.092,-7.584,-0.55],
      [5.55,7.56,12.083],
      [0.058,7.546,16.129],
      [5.593,-7.57,12.084],
      [-5.597,7.532,12.084],
      [-5.555,-7.598,12.096],
      [0.092,-7.584,16.136],
    ],
    faces: [
      [1,2,4],
      [4,3,0],
      [4,5,1],
      [5,4,0],
      [4,7,6],
      [6,3,4],
      [3,6,0],
      [8,0,6],
      [9,2,1],
      [1,10,9],
      [10,1,5],
      [5,11,10],
      [2,9,4],
      [7,4,9],
      [8,5,0],
      [5,8,11],
      [9,10,7],
      [11,7,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.593,-7.555],[5.55,7.575]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.93,0.72],[4.12,6.0,0.65],[7.01,8.9,0.65],[9.91,11.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.43,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoek-van-hollandstraat-4147-amsterdam",
  name: "Hoek van Hollandstraat 41–47",
  description: "De gevel aan de waterzijde is circa 15,13 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/05/06/TMX7316010203-001691/pano_0001_003019/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
