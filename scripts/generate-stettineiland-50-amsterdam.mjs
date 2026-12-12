// Stettineiland 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247660",
  origin: [120435.22,489688.54],
  groundHeight: 43.766,
  groundSamplePoints: [[1.095,4.533],[-4.66,-0.276]],
  groundNapM: 0.776,
  parts: [
  {
    vertices: [
      [5.404,-2.715,-0.55],
      [1.722,-5.796,-0.55],
      [-5.408,2.723,-0.55],
      [-1.723,5.798,-0.55],
      [0.21,3.489,-0.55],
      [-3.732,0.722,-0.55],
      [2.777,0.422,-0.55],
      [-0.904,-2.657,-0.55],
      [0.21,3.489,8.949],
      [0.21,3.489,6.738],
      [-3.732,0.722,6.722],
      [-3.732,0.722,8.591],
      [-1.723,5.798,7.219],
      [-5.408,2.723,7.14],
      [2.777,0.422,12.557],
      [1.722,-5.796,8.817],
      [5.404,-2.715,8.809],
      [-0.904,-2.657,12.567],
    ],
    faces: [
      [6,0,1],
      [5,2,3],
      [7,4,6],
      [6,1,7],
      [4,5,3],
      [5,4,7],
      [10,11,9],
      [8,9,11],
      [3,12,9],
      [9,4,3],
      [10,2,5],
      [2,10,13],
      [2,13,3],
      [12,3,13],
      [9,8,14],
      [6,4,9],
      [9,14,6],
      [16,1,0],
      [1,16,15],
      [15,7,1],
      [7,15,17],
      [10,5,7],
      [10,17,11],
      [17,10,7],
      [6,14,16],
      [16,0,6],
      [10,9,12],
      [12,13,10],
      [14,8,17],
      [11,17,8],
      [17,15,14],
      [16,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.723,-5.799],[5.404,-2.719]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.83,0.65],[6.84,8.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.25,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-50-amsterdam",
  name: "Stettineiland 50",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/12/28/TMX7316010203-000529/pano_0000_000895/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
