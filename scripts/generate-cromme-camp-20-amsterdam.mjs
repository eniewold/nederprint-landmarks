// Cromme Camp 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140730",
  origin: [115090.3,485965.16],
  groundHeight: 42.139,
  groundSamplePoints: [[1.453,-4.48],[3.002,-3.983],[-0.096,-4.977],[1.774,-5.48]],
  groundNapM: -0.851,
  courts: 0,
  parts: [
  {
    vertices: [
      [4.139,-2.194,-0.55],
      [-2.058,-4.182,-0.55],
      [-4.158,2.191,-0.55],
      [2.08,4.196,-0.55],
      [3.113,0.991,-0.55],
      [-3.101,-1.016,-0.55],
      [3.113,0.991,5.264],
      [2.08,4.196,2.993],
      [-3.101,-1.016,5.246],
      [-2.058,-4.182,2.991],
      [-4.158,2.191,2.968],
      [4.139,-2.194,2.999],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [9,1,0],
      [0,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [8,9,6],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.058,-4.189],[4.139,-2.201]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.31,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "cromme-camp-20-amsterdam",
  name: "Cromme Camp 20",
  description: "De gevel aan de waterzijde is circa 6,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000381/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
