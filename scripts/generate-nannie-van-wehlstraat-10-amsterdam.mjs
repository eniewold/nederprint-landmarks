// Nannie van Wehlstraat 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100928",
  origin: [115715.01,488190.02],
  groundHeight: 42.004,
  groundSamplePoints: [[-4.916,0.351],[-4.878,-1.687],[-4.954,2.39],[-5.966,0.332]],
  groundNapM: -0.986,
  parts: [
  {
    vertices: [
      [-3.493,-3.702,-0.55],
      [-3.644,4.453,-0.55],
      [1.601,4.551,-0.55],
      [1.68,0.627,-0.55],
      [4.656,0.685,-0.55],
      [4.726,-3.533,-0.55],
      [1.322,-3.603,-0.55],
      [1.946,0.632,-0.55],
      [-3.644,4.453,5.894],
      [-3.493,-3.702,5.966],
      [1.601,4.551,5.836],
      [1.322,-3.603,3.217],
      [4.726,-3.533,3.245],
      [1.322,-3.603,5.913],
      [1.329,0.605,3.152],
      [1.329,0.605,5.875],
      [1.68,0.627,3.154],
      [1.68,0.627,5.871],
      [1.946,0.632,3.156],
      [4.656,0.685,3.179],
    ],
    faces: [
      [3,6,0],
      [3,1,2],
      [7,4,5],
      [1,3,0],
      [6,7,5],
      [7,6,3],
      [8,1,0],
      [0,9,8],
      [1,8,10],
      [10,2,1],
      [11,6,5],
      [5,12,11],
      [11,0,6],
      [11,13,9],
      [0,11,9],
      [14,15,11],
      [13,11,15],
      [17,14,16],
      [14,17,15],
      [2,10,16],
      [16,3,2],
      [17,16,10],
      [3,16,7],
      [18,7,16],
      [7,18,4],
      [19,4,18],
      [4,19,5],
      [12,5,19],
      [9,13,15],
      [10,8,15],
      [15,17,10],
      [9,15,8],
      [14,11,16],
      [18,16,11],
      [12,19,18],
      [12,18,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.642,4.454],[-3.491,-3.701]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.86,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "nannie-van-wehlstraat-10-amsterdam",
  name: "Nannie van Wehlstraat 10",
  description: "De gevel aan de waterzijde is circa 8,16 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/30/TMX7316010203-002654/pano_0010_000062/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
