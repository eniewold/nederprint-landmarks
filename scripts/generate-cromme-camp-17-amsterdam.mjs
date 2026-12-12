// Cromme Camp 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012145450",
  origin: [115071.95,485959.26],
  groundHeight: 42.184,
  groundSamplePoints: [[1.431,-4.478],[-0.098,-4.968],[2.96,-3.987],[1.752,-5.477]],
  groundNapM: -0.806,
  parts: [
  {
    vertices: [
      [-4.045,2.23,-0.55],
      [1.998,4.172,-0.55],
      [4.078,-2.204,-0.55],
      [-2.038,-4.167,-0.55],
      [-3.037,-0.983,-0.55],
      [3.044,0.967,-0.55],
      [-4.045,2.23,2.938],
      [-3.037,-0.983,5.212],
      [-2.038,-4.167,2.954],
      [1.998,4.172,2.928],
      [4.078,-2.204,2.947],
      [3.044,0.967,5.205],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [10,3,2],
      [3,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.039,-4.173],[4.077,-2.211]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.62,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "cromme-camp-17-amsterdam",
  name: "Cromme Camp 17",
  description: "De gevel aan de waterzijde is circa 6,42 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00975/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
