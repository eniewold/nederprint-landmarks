// Hobbemakade 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165731",
  origin: [120867.93,485215.86],
  groundHeight: 44.091,
  groundSamplePoints: [[6.622,1.474],[6.664,2.862],[6.58,0.085],[7.672,1.442]],
  groundNapM: 1.101,
  parts: [
  {
    vertices: [
      [5.357,4.277,-0.55],
      [5.189,-1.276,-0.55],
      [-4.498,-4.129,-0.55],
      [-6.096,0.769,-0.55],
      [-4.744,1.165,-0.55],
      [-4.856,1.132,-0.55],
      [-0.02,2.62,-0.55],
      [1.147,-2.466,-0.55],
      [-3.312,-3.779,-0.55],
      [5.357,4.277,14.617],
      [-0.02,2.62,14.557],
      [-0.02,2.62,17.057],
      [-4.744,1.165,16.944],
      [1.147,-2.466,17.059],
      [1.147,-2.466,14.563],
      [-6.096,0.769,13.987],
      [-4.498,-4.129,14.129],
      [-3.312,-3.779,16.952],
      [5.189,-1.276,14.608],
      [-4.856,1.132,16.941],
    ],
    faces: [
      [6,0,1],
      [5,2,3],
      [7,6,1],
      [2,5,8],
      [6,7,4],
      [4,8,5],
      [8,4,7],
      [6,10,0],
      [9,0,10],
      [4,12,10],
      [10,6,4],
      [11,10,12],
      [10,11,14],
      [13,14,11],
      [15,3,2],
      [2,16,15],
      [16,2,8],
      [8,17,16],
      [0,9,18],
      [18,1,0],
      [3,15,5],
      [19,5,15],
      [14,8,7],
      [14,13,17],
      [8,14,17],
      [14,7,1],
      [1,18,14],
      [5,19,4],
      [12,4,19],
      [17,15,16],
      [15,17,19],
      [9,10,18],
      [14,18,10],
      [13,11,12],
      [19,17,12],
      [13,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.189,-1.262],[5.357,4.291]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.02,0.72],[5.1,7.44,0.58],[8.34,10.69,0.58],[11.59,13.93,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.57,
    sill: true,
    ledge: 4.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-66-amsterdam",
  name: "Hobbemakade 66",
  description: "De gevel aan de waterzijde is circa 5,56 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_09-14-27_00600/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
