// Pand bij Boerenwetering (246314) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246314",
  origin: [120871.19,484384.55],
  groundHeight: 43.703,
  groundSamplePoints: [[-5.164,0.442],[-5.08,1.444],[-5.249,-0.56],[-6.211,0.53]],
  groundNapM: 0.713,
  parts: [
  {
    vertices: [
      [-3.468,2.32,-0.55],
      [4.016,1.643,-0.55],
      [3.66,-2.29,-0.55],
      [-3.991,-1.669,-0.55],
      [-3.676,2.064,-0.55],
      [-3.483,2.052,-0.55],
      [3.66,-2.29,2.664],
      [4.016,1.643,2.648],
      [-3.676,2.064,2.619],
      [-3.991,-1.669,2.635],
      [-3.483,2.052,2.62],
      [-3.468,2.32,2.619],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [1,7,2],
      [6,2,7],
      [8,4,3],
      [3,9,8],
      [9,3,2],
      [2,6,9],
      [4,8,5],
      [10,5,8],
      [11,0,5],
      [5,10,11],
      [0,11,1],
      [7,1,11],
      [9,6,10],
      [10,8,9],
      [7,11,10],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.65,2.332],[-3.988,-1.675]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-boerenwetering-246314-amsterdam",
  name: "Pand bij Boerenwetering (246314)",
  description: "De gevel aan de waterzijde is circa 4,02 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000066/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
