// Hoek van Hollandstraat 33–39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012069606",
  origin: [118056.65,484553.02],
  groundHeight: 43.788,
  groundSamplePoints: [[6.919,0.014],[6.93,-3.764],[6.909,3.791],[7.969,0.017]],
  groundNapM: 0.798,
  parts: [
  {
    vertices: [
      [-5.203,7.288,-0.55],
      [-5.19,7.523,-0.55],
      [5.548,7.551,-0.55],
      [5.59,-7.56,-0.55],
      [-5.557,-7.588,-0.55],
      [-5.596,7.28,-0.55],
      [0.051,7.536,-0.55],
      [0.088,-7.574,-0.55],
      [0.088,-7.574,16.235],
      [5.59,-7.56,12.191],
      [-5.596,7.28,12.175],
      [-5.557,-7.588,12.185],
      [-5.203,7.288,12.457],
      [5.548,7.551,12.186],
      [0.051,7.536,16.227],
      [-5.19,7.523,12.467],
    ],
    faces: [
      [4,5,0],
      [0,1,6],
      [6,2,3],
      [0,7,4],
      [7,0,6],
      [7,6,3],
      [9,7,3],
      [7,9,8],
      [10,5,4],
      [4,11,10],
      [5,10,0],
      [12,0,10],
      [2,13,3],
      [9,3,13],
      [6,14,13],
      [13,2,6],
      [12,1,0],
      [1,12,15],
      [1,15,6],
      [14,6,15],
      [11,4,7],
      [7,8,11],
      [8,9,14],
      [13,14,9],
      [12,10,11],
      [14,15,12],
      [11,8,12],
      [14,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.59,-7.545],[5.548,7.565]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.95,0.72],[4.14,6.05,0.65],[7.06,8.97,0.65],[9.98,11.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.54,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoek-van-hollandstraat-3339-amsterdam",
  name: "Hoek van Hollandstraat 33–39",
  description: "De gevel aan de waterzijde is circa 15,11 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/05/06/TMX7316010203-001691/pano_0001_003016/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
