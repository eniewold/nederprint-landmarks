// Annie Boshof 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252082",
  origin: [129381.81,484585.96],
  groundHeight: 44.805,
  groundSamplePoints: [[-5.916,5.199],[-5.032,6.208],[-6.8,4.191],[-6.706,5.892]],
  groundNapM: 1.815,
  parts: [
  {
    vertices: [
      [-6.509,2.475,-0.55],
      [-6.198,2.194,-0.55],
      [-3.205,5.709,-0.55],
      [-3.486,5.923,-0.55],
      [-3.132,6.326,-0.55],
      [6.682,-2.297,-0.55],
      [3.141,-6.325,-0.55],
      [-6.668,2.294,-0.55],
      [1.177,2.539,-0.55],
      [-2.415,-1.443,-0.55],
      [1.177,2.539,6.633],
      [-3.132,6.326,6.563],
      [-3.486,5.923,6.565],
      [-2.415,-1.443,9.515],
      [-2.415,-1.443,6.651],
      [3.141,-6.325,9.598],
      [6.682,-2.297,9.599],
      [1.177,2.539,9.517],
      [-6.668,2.294,6.583],
      [-6.198,2.194,6.587],
      [-6.509,2.475,6.582],
      [-3.205,5.709,6.569],
    ],
    faces: [
      [8,5,6],
      [1,7,0],
      [2,3,4],
      [9,8,6],
      [7,1,9],
      [8,2,4],
      [2,9,1],
      [8,9,2],
      [4,11,8],
      [10,8,11],
      [11,4,3],
      [3,12,11],
      [14,9,6],
      [14,15,13],
      [15,14,6],
      [5,16,15],
      [15,6,5],
      [17,10,14],
      [14,13,17],
      [10,17,16],
      [5,8,10],
      [10,16,5],
      [18,7,9],
      [9,14,18],
      [0,20,1],
      [19,1,20],
      [20,0,7],
      [7,18,20],
      [12,3,2],
      [2,21,12],
      [21,2,1],
      [1,19,21],
      [13,15,17],
      [16,17,15],
      [11,12,21],
      [14,10,21],
      [20,18,19],
      [11,21,10],
      [14,19,18],
      [14,21,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.133,6.326],[-6.669,2.293]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.99,0.72],[4.18,5.89,0.65]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "annie-boshof-5-amsterdam",
  name: "Annie Boshof 5",
  description: "De gevel aan de waterzijde is circa 5,36 m breed. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02844/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
