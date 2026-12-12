// Egelantiersgracht 189 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174255",
  origin: [120393.45,487607.39],
  groundHeight: 43.37,
  groundSamplePoints: [[-2.993,8.859],[-2.042,9.162],[-3.943,8.555],[-3.312,9.859]],
  groundNapM: 0.38,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 3 m².",
  parts: [
  {
    vertices: [
      [-4.481,6.956,-0.55],
      [-0.677,8.17,-0.55],
      [4.013,-5.584,-0.55],
      [1.801,-6.306,-0.55],
      [1.408,-7.959,-0.55],
      [0.686,-8.19,-0.55],
      [3.403,-3.796,-0.55],
      [-4.481,6.956,12.085],
      [0.686,-8.19,11.959],
      [1.801,-6.306,11.929],
      [1.801,-6.306,10.073],
      [2.257,-4.388,9.249],
      [2.257,-4.388,11.916],
      [-0.677,8.17,11.985],
      [4.013,-5.584,9.017],
      [1.408,-7.959,11.94],
      [3.403,-3.796,8.627],
      [3.403,-3.796,11.886],
    ],
    faces: [
      [6,0,1],
      [6,2,3],
      [3,4,5],
      [0,6,3],
      [0,3,5],
      [8,0,5],
      [0,8,7],
      [11,12,10],
      [9,10,12],
      [0,7,13],
      [13,1,0],
      [14,3,2],
      [3,14,10],
      [10,9,15],
      [4,3,10],
      [10,15,4],
      [15,5,4],
      [5,15,8],
      [17,11,16],
      [11,17,12],
      [1,13,16],
      [16,6,1],
      [17,16,13],
      [6,16,2],
      [14,2,16],
      [15,9,8],
      [7,8,12],
      [17,13,12],
      [9,12,8],
      [7,12,13],
      [11,10,14],
      [14,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.681,8.179],[-4.484,6.966]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.64,3.32,0.72],[4.1,5.84,0.58],[7.11,8.85,0.58],[9.78,11.52,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.97,
    sill: true,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-189-amsterdam",
  name: "Egelantiersgracht 189",
  description: "De gevel aan de waterzijde is circa 3,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/31/TMX7316010203-002923/pano_0001_000153/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
