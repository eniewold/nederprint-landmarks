// Nico Jessekade 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153734",
  origin: [128594.39,484873.49],
  groundHeight: 44.856,
  groundSamplePoints: [[-3.322,3.032],[-4.605,1.57],[-2.039,4.494],[-4.111,3.725]],
  groundNapM: 1.866,
  parts: [
  {
    vertices: [
      [-4.872,-0.78,-0.55],
      [0.258,5.066,-0.55],
      [4.557,1.294,-0.55],
      [3.253,-0.192,-0.55],
      [3.818,-0.69,-0.55],
      [-0.026,-5.055,-0.55],
      [-3.158,1.173,-0.55],
      [1.355,-3.486,-0.55],
      [3.818,-0.69,9.007],
      [3.253,-0.192,9.002],
      [0.258,5.066,8.927],
      [-3.158,1.173,6.219],
      [-3.158,1.173,9.033],
      [4.557,1.294,8.962],
      [-4.872,-0.78,6.125],
      [-0.026,-5.055,6.126],
      [0.607,-1.799,9.057],
      [0.607,-1.799,6.229],
      [1.355,-3.486,6.201],
      [1.355,-3.486,9.083],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [7,5,0],
      [1,3,6],
      [6,7,0],
      [7,6,3],
      [3,9,4],
      [8,4,9],
      [11,1,6],
      [11,12,10],
      [1,11,10],
      [1,10,2],
      [13,2,10],
      [2,13,3],
      [9,3,13],
      [14,0,5],
      [5,15,14],
      [19,17,18],
      [17,19,16],
      [7,18,15],
      [15,5,7],
      [4,8,18],
      [18,7,4],
      [19,18,8],
      [12,11,17],
      [17,16,12],
      [14,6,0],
      [6,14,11],
      [13,10,9],
      [19,8,16],
      [12,16,10],
      [9,16,8],
      [16,9,10],
      [18,17,15],
      [14,15,17],
      [11,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.258,5.065],[-4.873,-0.782]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.14,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "nico-jessekade-3-amsterdam",
  name: "Nico Jessekade 3",
  description: "De gevel aan de waterzijde is circa 7,78 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02038/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
