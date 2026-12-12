// Hoekenes 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012097912",
  origin: [115118.67,485282.44],
  groundHeight: 42.434,
  groundSamplePoints: [[-7.775,-0.455],[-7.93,0.014],[-7.62,-0.925],[-8.772,-0.785]],
  groundNapM: -0.556,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 3 m².",
  parts: [
  {
    vertices: [
      [5.999,-1.403,-0.55],
      [-2.492,-4.105,-0.55],
      [-5.28,1.383,-0.55],
      [3.661,4.253,-0.55],
      [4.695,1.035,-0.55],
      [5.171,1.185,-0.55],
      [5.999,-1.403,5.665],
      [5.171,1.185,5.726],
      [4.695,1.035,5.728],
      [3.661,4.253,5.803],
      [-5.28,1.383,5.835],
      [-2.492,-4.105,5.695],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [5,7,6],
      [6,0,5],
      [4,8,7],
      [7,5,4],
      [3,9,8],
      [8,4,3],
      [2,10,9],
      [9,3,2],
      [11,2,1],
      [2,11,10],
      [6,1,0],
      [1,6,11],
      [9,10,8],
      [6,7,8],
      [11,8,10],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.988,1.486],[-3.033,-4.223]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.57,0.72],[3.76,5.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.68,
    sill: false,
    ledge: 3.09,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-66-amsterdam",
  name: "Hoekenes 66",
  description: "De gevel aan de waterzijde is circa 6,03 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000298/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
