// Rapenburg 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181215",
  origin: [122370.48,487169.2],
  groundHeight: 44.037,
  groundSamplePoints: [[-4.946,-5.607],[-5.848,-4.751],[-4.043,-6.462],[-5.668,-6.369]],
  groundNapM: 1.047,
  parts: [
  {
    vertices: [
      [5.803,2.852,-0.55],
      [-2.212,-6.353,-0.55],
      [-2.541,-6.067,-0.55],
      [-2.403,-5.907,-0.55],
      [-5.822,-2.931,-0.55],
      [1.275,5.221,-0.55],
      [1.047,5.42,-0.55],
      [1.825,6.316,-0.55],
      [-2.212,-6.353,11.834],
      [5.803,2.852,11.814],
      [1.047,5.42,11.738],
      [1.275,5.221,11.742],
      [1.825,6.316,11.736],
      [-5.822,-2.931,11.76],
      [-2.403,-5.907,11.827],
      [-2.541,-6.067,11.827],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [1,3,0],
      [0,5,7],
      [5,0,3],
      [0,9,1],
      [8,1,9],
      [10,6,5],
      [5,11,10],
      [12,7,6],
      [6,10,12],
      [11,5,4],
      [4,13,11],
      [13,4,3],
      [3,14,13],
      [7,12,0],
      [9,0,12],
      [14,3,2],
      [2,15,14],
      [15,2,1],
      [1,8,15],
      [11,13,14],
      [12,10,11],
      [8,9,14],
      [14,15,8],
      [12,11,9],
      [14,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.822,-2.916],[-2.212,-6.338]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.65,0.65],[6.66,8.37,0.65],[9.38,11.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.73,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburg-32-amsterdam",
  name: "Rapenburg 32",
  description: "De gevel aan de waterzijde is circa 4,97 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000567/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
