// Westerkade 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173525",
  origin: [120318.76,487705.96],
  groundHeight: 43.794,
  groundSamplePoints: [[4.035,-1.595],[4.982,0.829],[3.087,-4.019],[5.013,-1.978]],
  groundNapM: 0.804,
  parts: [
  {
    vertices: [
      [0.887,-5.961,-0.55],
      [-4.678,-3.771,-0.55],
      [-0.876,5.951,-0.55],
      [4.678,3.733,-0.55],
      [2.066,4.776,-0.55],
      [-1.832,-4.892,-0.55],
      [2.066,4.776,15.517],
      [2.066,4.776,15.564],
      [0.383,0.602,15.549],
      [-1.832,-4.892,15.529],
      [-1.832,-4.892,15.591],
      [0.887,-5.961,12.922],
      [-0.876,5.951,12.827],
      [-4.678,-3.771,12.887],
      [4.678,3.733,12.948],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [7,8,6],
      [9,10,8],
      [11,5,0],
      [9,11,10],
      [5,11,9],
      [12,2,1],
      [1,13,12],
      [13,1,5],
      [5,9,13],
      [3,14,11],
      [11,0,3],
      [4,6,14],
      [14,3,4],
      [2,12,4],
      [6,4,12],
      [7,6,12],
      [10,11,8],
      [6,8,14],
      [11,14,8],
      [13,9,8],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.882,-5.951],[4.673,3.744]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.16,0.72],[4.35,6.47,0.65],[7.48,9.61,0.65],[10.62,12.74,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.38,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerkade-11-amsterdam",
  name: "Westerkade 11",
  description: "De gevel aan de waterzijde is circa 10,41 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track14_Sphere_00034/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
