// Houtmankade 101 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172632",
  origin: [120757.6,488885.34],
  groundHeight: 44.154,
  groundSamplePoints: [[-6.846,2.88],[-7.396,1.573],[-6.296,4.187],[-7.814,3.287]],
  groundNapM: 1.164,
  parts: [
  {
    vertices: [
      [4.496,-4.965,-0.55],
      [-6.7,-0.254,-0.55],
      [-4.501,4.972,-0.55],
      [6.69,0.264,-0.55],
      [4.632,-4.642,-0.55],
      [-6.103,1.166,-0.55],
      [5.625,0.712,-0.55],
      [5.625,0.712,16.703],
      [-4.501,4.972,16.682],
      [6.69,0.264,14.55],
      [-6.103,1.166,16.601],
      [-6.7,-0.254,14.054],
      [4.632,-4.642,14.707],
      [4.632,-4.642,14.666],
      [4.213,-3.205,16.396],
      [4.213,-3.205,16.622],
      [4.496,-4.965,14.127],
      [4.102,-3.157,16.621],
    ],
    faces: [
      [4,0,1],
      [6,5,2],
      [6,3,4],
      [5,4,1],
      [5,6,4],
      [2,8,6],
      [7,6,8],
      [6,7,9],
      [9,3,6],
      [11,5,1],
      [5,11,10],
      [10,2,5],
      [2,10,8],
      [14,15,12],
      [12,13,14],
      [3,9,4],
      [13,4,9],
      [11,1,0],
      [0,16,11],
      [14,17,15],
      [13,12,16],
      [0,4,16],
      [13,16,4],
      [8,10,7],
      [17,7,10],
      [9,7,14],
      [14,13,9],
      [17,14,7],
      [17,12,15],
      [16,10,11],
      [12,17,16],
      [10,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.502,4.97],[-6.701,-0.257]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.0,0.72],[4.19,6.18,0.65],[7.19,9.18,0.65],[10.19,12.18,0.65],[13.19,15.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.82,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-101-amsterdam",
  name: "Houtmankade 101",
  description: "De gevel aan de waterzijde is circa 5,67 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003804/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
