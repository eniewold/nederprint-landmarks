// Marnixstraat 303 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169799",
  origin: [120228.26,487481.64],
  groundHeight: 43.131,
  groundSamplePoints: [[7.748,-2.137],[8.113,-1.067],[7.382,-3.206],[8.741,-2.476]],
  groundNapM: 0.141,
  parts: [
  {
    vertices: [
      [-6.961,-0.485,-0.55],
      [-6.197,3.409,-0.55],
      [-6.033,3.822,-0.55],
      [7.205,0.429,-0.55],
      [5.744,-3.849,-0.55],
      [-2.12,-1.767,-0.55],
      [-0.765,2.471,-0.55],
      [5.744,-3.849,16.608],
      [7.205,0.429,16.558],
      [-0.765,2.471,17.178],
      [-0.765,2.471,17.458],
      [-2.12,-1.767,17.212],
      [-2.12,-1.767,17.498],
      [-6.033,3.822,16.557],
      [-6.197,3.409,16.557],
      [-6.961,-0.485,16.64],
    ],
    faces: [
      [6,4,5],
      [5,0,1],
      [1,2,6],
      [4,6,3],
      [5,1,6],
      [3,8,4],
      [7,4,8],
      [9,10,8],
      [3,6,8],
      [9,8,6],
      [10,9,11],
      [11,12,10],
      [2,13,6],
      [9,6,13],
      [13,2,1],
      [1,14,13],
      [14,1,0],
      [0,15,14],
      [15,0,5],
      [5,11,15],
      [7,5,4],
      [11,7,12],
      [5,7,11],
      [13,14,9],
      [11,9,14],
      [15,11,14],
      [8,10,7],
      [12,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.739,-3.839],[7.201,0.439]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.15,0.72],[4.34,6.49,0.65],[7.5,9.64,0.65],[10.65,12.79,0.65],[13.8,15.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.59,
    sill: false,
    ledge: 3.67,
  },
  {
    line: [[-6.038,3.831],[-6.965,-0.475]],
    margin: 0.35,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.15,0.65],[4.34,6.49,0.65],[7.5,9.64,0.65],[10.65,12.8,0.65],[13.81,15.95,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-303-amsterdam",
  name: "Marnixstraat 303",
  description: "De gevel aan de waterzijde is circa 4,52 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00297/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
