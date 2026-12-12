// IJburglaan 876 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012106977",
  origin: [128371.78,485225.74],
  groundHeight: 45.546,
  groundSamplePoints: [[-5.197,-5.908],[-6.217,-5.012],[-4.177,-6.804],[-5.89,-6.697]],
  groundNapM: 2.556,
  parts: [
  {
    vertices: [
      [2.258,6.69,-0.55],
      [6.337,3.104,-0.55],
      [-2.266,-6.689,-0.55],
      [-6.347,-3.106,-0.55],
      [-4.402,-0.892,-0.55],
      [-0.044,-4.16,-0.55],
      [2.258,6.69,13.478],
      [-4.402,-0.892,3.653],
      [-4.402,-0.892,11.551],
      [-0.044,-4.16,3.653],
      [-0.044,-4.16,11.578],
      [-2.266,-6.689,3.671],
      [6.337,3.104,13.425],
      [-6.347,-3.106,3.669],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [5,9,2],
      [11,2,9],
      [0,6,12],
      [12,1,0],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [7,4,3],
      [3,13,7],
      [13,3,2],
      [2,11,13],
      [6,8,10],
      [10,12,6],
      [9,7,11],
      [13,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.347,-3.102],[-2.266,-6.685]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.99,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.63,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-876-amsterdam",
  name: "IJburglaan 876",
  description: "De gevel aan de waterzijde is circa 5,43 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000469/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
