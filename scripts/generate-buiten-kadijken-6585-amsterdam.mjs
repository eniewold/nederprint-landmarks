// Buiten Kadijken 65–85 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170344",
  origin: [122968.71,486951.32],
  groundHeight: 44.334,
  groundSamplePoints: [[4.244,7.432],[6.826,5.899],[1.662,8.964],[4.78,8.335]],
  groundNapM: 1.344,
  parts: [
  {
    vertices: [
      [8.72,3.216,-0.55],
      [1.193,-9.43,-0.55],
      [-8.092,-3.903,-0.55],
      [-6.091,-0.542,-0.55],
      [-7.121,0.072,-0.55],
      [-1.608,9.346,-0.55],
      [1.193,-9.43,15.452],
      [8.72,3.216,15.404],
      [-7.121,0.072,15.536],
      [-6.091,-0.542,15.526],
      [-1.608,9.346,15.501],
      [-8.092,-3.903,15.539],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [9,4,3],
      [4,9,8],
      [10,5,4],
      [4,8,10],
      [5,10,7],
      [7,0,5],
      [9,3,2],
      [2,11,9],
      [6,2,1],
      [2,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.719,3.206],[-1.609,9.336]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.91,0.72],[4.1,6.0,0.65],[7.01,8.92,0.65],[9.93,11.83,0.65],[12.84,14.74,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.38,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-kadijken-6585-amsterdam",
  name: "Buiten Kadijken 65–85",
  description: "De gevel aan de waterzijde is circa 12,01 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000044/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
