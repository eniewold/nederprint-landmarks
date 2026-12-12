// Wim Noordhoekkade 650 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244114",
  origin: [129536.29,484495.65],
  groundHeight: 45.523,
  groundSamplePoints: [[6.412,3.77],[7.125,2.557],[5.699,4.983],[7.317,4.302]],
  groundNapM: 2.533,
  parts: [
  {
    vertices: [
      [-6.677,-0.649,-0.55],
      [3.822,5.513,-0.55],
      [6.675,0.661,-0.55],
      [-3.831,-5.507,-0.55],
      [-2.663,-4.82,-0.55],
      [-5.417,0.09,-0.55],
      [1.407,4.095,-0.55],
      [4.12,-0.839,-0.55],
      [-5.417,0.09,3.205],
      [-6.677,-0.649,3.233],
      [1.407,4.095,12.055],
      [1.407,4.095,9.162],
      [-5.417,0.09,11.984],
      [-2.663,-4.82,3.12],
      [-2.663,-4.82,11.981],
      [6.675,0.661,9.127],
      [3.822,5.513,9.134],
      [-3.831,-5.507,3.146],
      [4.12,-0.839,12.052],
      [4.12,-0.839,9.156],
    ],
    faces: [
      [6,1,2],
      [5,4,0],
      [4,3,0],
      [7,6,2],
      [4,5,7],
      [6,7,5],
      [0,9,8],
      [8,5,0],
      [8,12,11],
      [6,5,8],
      [10,11,12],
      [11,6,8],
      [14,8,13],
      [8,14,12],
      [1,16,15],
      [15,2,1],
      [17,0,3],
      [0,17,9],
      [11,10,18],
      [18,19,11],
      [15,7,2],
      [7,15,19],
      [13,3,4],
      [3,13,17],
      [6,11,16],
      [16,1,6],
      [13,4,7],
      [19,18,14],
      [19,13,7],
      [13,19,14],
      [8,9,13],
      [17,13,9],
      [19,15,11],
      [16,11,15],
      [10,12,18],
      [14,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.674,0.66],[3.822,5.512]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.73,0.65],[6.74,8.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.09,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-650-amsterdam",
  name: "Wim Noordhoekkade 650",
  description: "De gevel aan de waterzijde is circa 5,63 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02510/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
