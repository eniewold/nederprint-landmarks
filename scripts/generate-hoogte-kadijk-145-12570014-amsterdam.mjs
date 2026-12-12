// Hoogte Kadijk 145 · pand 570014 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012570014",
  origin: [123118.03,486801.43],
  groundHeight: 44.259,
  groundSamplePoints: [[8.053,-4.517],[9.959,-0.878],[6.147,-8.156]],
  groundNapM: 1.269,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 127 m².",
  parts: [
  {
    vertices: [
      [5.342,6.457,-0.55],
      [10.665,3.386,-0.55],
      [7.185,-3.259,-0.55],
      [1.873,-0.785,-0.55],
      [1.873,-0.785,4.509],
      [7.185,-3.259,3.742],
      [10.665,3.386,3.689],
      [5.342,6.457,4.49],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,3,2],
      [3,5,4],
      [1,6,2],
      [5,2,6],
      [7,0,3],
      [3,4,7],
      [0,7,6],
      [6,1,0],
      [4,5,6],
      [6,7,4],
    ]
  },
  {
    vertices: [
      [-1.573,10.447,-0.55],
      [-4.862,4.517,-0.55],
      [-6.159,5.1,-0.55],
      [-2.699,11.096,-0.55],
      [-1.573,10.447,4.051],
      [-2.699,11.096,4.106],
      [-6.159,5.1,4.026],
      [-4.862,4.517,3.968],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [3,5,4],
      [4,0,3],
      [6,3,2],
      [3,6,5],
      [7,2,1],
      [2,7,6],
      [0,4,7],
      [7,1,0],
      [5,6,7],
      [7,4,5],
    ]
  },
  {
    vertices: [
      [-1.951,-0.797,-0.55],
      [6.008,-5.506,-0.55],
      [3.041,-11.17,-0.55],
      [-5.249,-6.387,-0.55],
      [-5.249,-6.387,4.183],
      [3.041,-11.17,4.285],
      [6.008,-5.506,4.291],
      [-1.951,-0.797,4.192],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,3,2],
      [2,5,4],
      [1,6,5],
      [5,2,1],
      [4,0,3],
      [0,4,7],
      [0,7,1],
      [6,1,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.045,-11.169],[10.669,3.388]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,3.1,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.74,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-145-12570014-amsterdam",
  name: "Hoogte Kadijk 145 · pand 570014",
  description: "De gevel aan de waterzijde is circa 16,43 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000077/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
