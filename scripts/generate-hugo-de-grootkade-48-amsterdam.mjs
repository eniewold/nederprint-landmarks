// Hugo de Grootkade 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100326",
  origin: [119928.72,487366.06],
  groundHeight: 44.246,
  groundSamplePoints: [[2.013,-6.34],[3.295,-5.911],[0.732,-6.77],[2.347,-7.336]],
  groundNapM: 1.256,
  parts: [
  {
    vertices: [
      [4.147,-4.204,-0.55],
      [-0.979,-5.922,-0.55],
      [-4.104,3.704,-0.55],
      [-1.563,4.53,-0.55],
      [-1.872,5.47,-0.55],
      [0.7,6.315,-0.55],
      [3.732,-2.935,-0.55],
      [-1.428,-4.538,-0.55],
      [4.147,-4.204,14.729],
      [3.732,-2.935,16.839],
      [2.369,-4.644,17.269],
      [2.369,-4.644,14.953],
      [3.732,-2.935,17.171],
      [-1.872,5.47,16.513],
      [-1.563,4.53,16.582],
      [0.7,6.315,16.492],
      [-4.104,3.704,16.602],
      [-1.428,-4.538,17.206],
      [-1.428,-4.538,17.002],
      [-0.979,-5.922,14.701],
    ],
    faces: [
      [6,0,1],
      [7,2,3],
      [3,4,5],
      [7,6,1],
      [6,7,3],
      [6,3,5],
      [6,9,8],
      [8,0,6],
      [9,12,10],
      [10,11,9],
      [13,4,3],
      [3,14,13],
      [4,13,15],
      [15,5,4],
      [5,15,6],
      [9,6,15],
      [12,9,15],
      [2,16,14],
      [14,3,2],
      [10,18,11],
      [18,10,17],
      [19,7,1],
      [7,19,18],
      [19,1,0],
      [0,8,19],
      [16,2,7],
      [18,17,16],
      [16,7,18],
      [8,9,11],
      [11,18,19],
      [19,8,11],
      [15,13,14],
      [10,12,17],
      [16,17,14],
      [15,14,12],
      [14,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.979,-5.92],[4.147,-4.201]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.36,0.72],[4.44,6.38,0.58],[7.28,9.21,0.58],[10.11,12.04,0.58],[12.94,14.87,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.51,
    sill: true,
    ledge: 3.88,
  },
];

await canalBuilding(survey, facades, {
  slug: "hugo-de-grootkade-48-amsterdam",
  name: "Hugo de Grootkade 48",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_02577/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
