// Warmondstraat 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012103082",
  origin: [118376.63,485563.24],
  groundHeight: 43.596,
  groundSamplePoints: [[-6.477,-0.028],[-6.482,1.497],[-6.471,-1.553],[-7.527,-0.032]],
  groundNapM: 0.606,
  parts: [
  {
    vertices: [
      [-5.133,3.017,-0.55],
      [5.125,3.056,-0.55],
      [5.146,-3.044,-0.55],
      [-5.112,-3.082,-0.55],
      [1.251,3.041,-0.55],
      [1.603,-3.058,-0.55],
      [-2.718,-3.074,-0.55],
      [-2.738,3.026,-0.55],
      [5.125,3.056,12.413],
      [1.251,3.041,12.573],
      [1.603,-3.058,14.712],
      [1.603,-3.058,12.563],
      [1.251,3.041,14.815],
      [-2.738,3.026,16.369],
      [-5.133,3.017,12.327],
      [5.146,-3.044,12.417],
      [-5.112,-3.082,12.357],
      [-2.718,-3.074,16.395],
    ],
    faces: [
      [5,1,2],
      [7,6,0],
      [6,3,0],
      [1,5,4],
      [4,6,7],
      [6,4,5],
      [4,9,8],
      [8,1,4],
      [9,12,10],
      [10,11,9],
      [0,14,7],
      [13,7,14],
      [1,8,2],
      [15,2,8],
      [14,0,3],
      [3,16,14],
      [15,5,2],
      [5,15,11],
      [7,13,9],
      [9,4,7],
      [12,9,13],
      [16,3,6],
      [6,17,16],
      [11,6,5],
      [11,10,17],
      [6,11,17],
      [8,9,11],
      [11,15,8],
      [16,17,13],
      [13,14,16],
      [12,13,17],
      [17,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.138,3.027],[-5.116,-3.073]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.11,0.72],[4.3,6.37,0.65],[7.38,9.46,0.65],[10.47,12.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.18,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-55-amsterdam",
  name: "Warmondstraat 55",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00716/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
