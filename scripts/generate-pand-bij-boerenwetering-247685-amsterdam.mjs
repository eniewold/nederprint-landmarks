// Pand bij Boerenwetering (247685) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247685",
  origin: [120890.36,483816.08],
  groundHeight: 43.531,
  groundSamplePoints: [[-6.402,0.557],[-6.522,-0.962],[-6.283,2.075],[-7.449,0.639]],
  groundNapM: 0.541,
  parts: [
  {
    vertices: [
      [-4.816,3.48,-0.55],
      [5.304,2.577,-0.55],
      [4.821,-3.486,-0.55],
      [-5.296,-2.595,-0.55],
      [-2.419,3.265,-0.55],
      [3.065,2.775,-0.55],
      [3.121,-3.336,-0.55],
      [-3.225,-2.778,-0.55],
      [4.821,-3.486,2.803],
      [5.304,2.577,2.78],
      [3.121,-3.336,2.84],
      [3.121,-3.336,7.601],
      [3.023,2.209,2.832],
      [3.023,2.209,7.605],
      [-4.816,3.48,2.796],
      [-5.296,-2.595,2.799],
      [-3.225,-2.778,7.592],
      [-3.225,-2.778,2.848],
      [3.065,2.775,2.83],
      [3.065,2.775,7.605],
      [-2.419,3.265,2.852],
      [-2.419,3.265,7.597],
    ],
    faces: [
      [6,1,2],
      [0,7,3],
      [7,0,4],
      [1,6,5],
      [5,7,4],
      [7,5,6],
      [1,9,2],
      [8,2,9],
      [8,6,2],
      [6,8,10],
      [12,13,10],
      [11,10,13],
      [14,0,3],
      [3,15,14],
      [10,7,6],
      [10,11,16],
      [7,10,17],
      [17,10,16],
      [15,3,7],
      [7,17,15],
      [5,18,9],
      [9,1,5],
      [18,19,12],
      [13,12,19],
      [0,14,4],
      [20,4,14],
      [20,21,19],
      [5,4,18],
      [20,19,18],
      [20,18,4],
      [16,20,17],
      [20,16,21],
      [8,9,12],
      [12,10,8],
      [18,12,9],
      [13,19,21],
      [16,11,13],
      [13,21,16],
      [14,15,17],
      [17,20,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.817,3.488],[-5.296,-2.587]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-boerenwetering-247685-amsterdam",
  name: "Pand bij Boerenwetering (247685)",
  description: "De gevel aan de waterzijde is circa 6,09 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/03/23/TMX7316010203-002471/pano_0000_001322/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
