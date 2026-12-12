// Maria Montessoristraat 35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012108561",
  origin: [115256.25,484969.64],
  groundHeight: 42.569,
  groundSamplePoints: [[3.641,1.164],[2.968,3.259]],
  groundNapM: -0.421,
  parts: [
  {
    vertices: [
      [1.009,4.929,-0.55],
      [3.7,-3.45,-0.55],
      [-0.878,-4.92,-0.55],
      [-0.995,-4.535,-0.55],
      [-1.108,-4.566,-0.55],
      [-3.484,2.681,-0.55],
      [-3.223,2.812,-0.55],
      [-3.432,3.5,-0.55],
      [1.623,3.018,-0.55],
      [-3.092,1.485,-0.55],
      [1.623,3.018,8.613],
      [1.009,4.929,5.398],
      [3.7,-3.45,5.688],
      [-0.878,-4.92,5.661],
      [-3.432,3.5,5.34],
      [-0.995,-4.535,5.834],
      [-1.108,-4.566,5.836],
      [-3.092,1.485,8.577],
      [-3.484,2.681,6.56],
      [-3.223,2.812,6.492],
    ],
    faces: [
      [6,7,0],
      [3,8,1],
      [1,2,3],
      [3,4,9],
      [9,5,6],
      [8,6,0],
      [8,3,9],
      [8,9,6],
      [0,11,8],
      [10,8,11],
      [8,10,12],
      [12,1,8],
      [13,2,1],
      [1,12,13],
      [7,14,0],
      [11,0,14],
      [13,3,2],
      [3,13,15],
      [15,4,3],
      [4,15,16],
      [16,9,4],
      [9,16,17],
      [18,5,9],
      [9,17,18],
      [5,18,19],
      [19,6,5],
      [14,7,6],
      [6,19,14],
      [13,12,15],
      [17,16,15],
      [10,15,12],
      [10,17,15],
      [10,11,17],
      [18,17,19],
      [14,19,11],
      [19,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.721,3.419],[-0.981,-4.941]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.11,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "maria-montessoristraat-35-amsterdam",
  name: "Maria Montessoristraat 35",
  description: "De gevel aan de waterzijde is circa 8,8 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00259/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
