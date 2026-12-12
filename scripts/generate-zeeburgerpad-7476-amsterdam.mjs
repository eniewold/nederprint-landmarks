// Zeeburgerpad 74–76 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012119968",
  origin: [124728.81,486669.63],
  groundHeight: 43.556,
  groundSamplePoints: [[-0.035,11.373],[4.187,11.394],[-4.258,11.353],[-0.041,12.423]],
  groundNapM: 0.566,
  parts: [
  {
    vertices: [
      [-8.473,9.988,-0.55],
      [8.417,10.069,-0.55],
      [8.48,-9.965,-0.55],
      [-8.409,-10.067,-0.55],
      [8.466,-5.457,-0.55],
      [8.449,0.103,-0.55],
      [8.417,10.069,4.273],
      [-8.473,9.988,4.282],
      [8.449,0.103,6.124],
      [8.449,0.103,4.269],
      [0.207,0.359,4.274],
      [0.207,0.359,6.173],
      [0.443,-5.05,4.272],
      [0.443,-5.05,5.466],
      [8.466,-5.457,5.398],
      [8.466,-5.457,4.267],
      [-8.409,-10.067,4.275],
      [8.48,-9.965,4.266],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [3,5,4],
      [5,3,0],
      [0,7,6],
      [6,1,0],
      [10,11,8],
      [8,9,10],
      [13,10,12],
      [10,13,11],
      [1,6,9],
      [9,5,1],
      [9,8,14],
      [4,5,15],
      [9,14,15],
      [9,15,5],
      [16,0,3],
      [0,16,7],
      [17,3,2],
      [3,17,16],
      [14,12,15],
      [12,14,13],
      [4,15,17],
      [17,2,4],
      [8,11,13],
      [13,14,8],
      [9,6,10],
      [17,15,12],
      [7,10,6],
      [16,17,12],
      [10,7,16],
      [16,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.416,10.064],[-8.474,9.983]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,3.59,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.23,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-7476-amsterdam",
  name: "Zeeburgerpad 74–76",
  description: "De gevel aan de waterzijde is circa 16,89 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000259/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
