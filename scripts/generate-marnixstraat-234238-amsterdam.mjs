// Marnixstraat 234–238 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170728",
  origin: [120215.78,487095.04],
  groundHeight: 44.838,
  groundSamplePoints: [[8.163,3.459],[7.657,4.635],[8.668,2.284],[9.127,3.875]],
  groundNapM: 1.848,
  parts: [
  {
    vertices: [
      [5.912,5.265,-0.55],
      [7.936,0.562,-0.55],
      [-5.921,-5.281,-0.55],
      [-7.936,-0.575,-0.55],
      [6.705,0.045,-0.55],
      [-6.244,-4.525,-0.55],
      [5.034,4.894,-0.55],
      [6.504,3.89,-0.55],
      [6.705,0.045,15.388],
      [6.705,0.045,13.814],
      [7.936,0.562,15.387],
      [6.702,0.264,15.395],
      [6.702,0.264,13.862],
      [-6.244,-4.525,15.427],
      [-6.244,-4.525,13.883],
      [6.504,3.89,13.193],
      [5.912,5.265,13.171],
      [6.504,3.89,15.513],
      [5.034,4.894,15.565],
      [5.034,4.894,13.398],
      [-7.936,-0.575,15.576],
      [-5.921,-5.281,13.694],
    ],
    faces: [
      [4,2,5],
      [4,3,6],
      [6,0,7],
      [7,1,4],
      [3,4,5],
      [6,7,4],
      [9,4,1],
      [9,10,8],
      [10,9,1],
      [8,12,9],
      [12,8,11],
      [11,14,12],
      [14,11,13],
      [0,16,7],
      [15,7,16],
      [15,17,10],
      [1,7,15],
      [15,10,1],
      [3,20,19],
      [19,6,3],
      [18,19,20],
      [21,2,4],
      [4,9,21],
      [21,5,2],
      [5,21,14],
      [14,3,5],
      [14,13,20],
      [3,14,20],
      [6,19,16],
      [16,0,6],
      [19,18,17],
      [17,15,19],
      [9,12,14],
      [14,21,9],
      [15,16,19],
      [11,8,10],
      [20,13,11],
      [17,18,11],
      [11,10,17],
      [20,11,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.934,0.575],[5.911,5.277]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.32,0.72],[4.4,6.3,0.58],[7.2,9.1,0.58],[10.0,11.9,0.58],[12.8,14.7,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.34,
    sill: true,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-234238-amsterdam",
  name: "Marnixstraat 234–238",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00143/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
