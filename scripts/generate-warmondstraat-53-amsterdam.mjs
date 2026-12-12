// Warmondstraat 53 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012098408",
  origin: [118376.61,485569.34],
  groundHeight: 43.587,
  groundSamplePoints: [[-6.479,-0.027],[-6.474,-1.553],[-6.485,1.498],[-7.529,-0.031]],
  groundNapM: 0.597,
  parts: [
  {
    vertices: [
      [-5.136,3.018,-0.55],
      [5.124,3.055,-0.55],
      [5.145,-3.044,-0.55],
      [-5.113,-3.083,-0.55],
      [-2.714,3.027,-0.55],
      [1.511,3.042,-0.55],
      [2.521,-3.054,-0.55],
      [-2.714,-3.074,-0.55],
      [-2.714,3.027,16.398],
      [-5.136,3.018,12.329],
      [5.145,-3.044,12.438],
      [5.124,3.055,12.432],
      [-5.113,-3.083,12.32],
      [2.521,-3.054,14.33],
      [2.521,-3.054,12.478],
      [1.422,-0.992,12.493],
      [1.422,-0.992,14.77],
      [1.511,3.042,12.488],
      [-2.714,-3.074,16.353],
      [1.511,3.042,14.765],
      [1.314,-0.993,14.811],
      [1.314,-0.993,12.495],
    ],
    faces: [
      [6,1,2],
      [0,7,3],
      [7,0,4],
      [1,6,5],
      [7,5,6],
      [7,4,5],
      [0,9,4],
      [8,4,9],
      [1,11,2],
      [10,2,11],
      [12,0,3],
      [0,12,9],
      [15,16,13],
      [13,14,15],
      [10,6,2],
      [6,10,14],
      [5,17,11],
      [11,1,5],
      [12,3,7],
      [7,18,12],
      [14,7,6],
      [14,13,18],
      [7,14,18],
      [4,8,17],
      [17,5,4],
      [19,17,8],
      [17,19,21],
      [20,21,19],
      [21,20,16],
      [16,15,21],
      [18,8,9],
      [9,12,18],
      [11,17,15],
      [14,10,15],
      [21,15,17],
      [11,15,10],
      [18,13,20],
      [19,8,20],
      [16,20,13],
      [18,20,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.14,3.028],[-5.118,-3.073]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.11,0.72],[4.3,6.37,0.65],[7.38,9.45,0.65],[10.46,12.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.16,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-53-amsterdam",
  name: "Warmondstraat 53",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00715/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
