// Binnen Bantammerstraat 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171487",
  origin: [121940.84,487449.37],
  groundHeight: 44.785,
  groundSamplePoints: [[-3.678,-4.035],[-2.979,-4.67],[-4.377,-3.4],[-4.383,-4.812]],
  groundNapM: 1.795,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.124,4.102,-0.55],
      [4.338,2.014,-0.55],
      [-1.373,-4.302,-0.55],
      [-4.169,-1.762,-0.55],
      [-3.7,-1.244,-0.55],
      [-0.822,-3.692,-0.55],
      [2.778,3.027,-0.55],
      [-2.213,-2.509,13.688],
      [-2.213,-2.509,1.264],
      [-0.822,-3.692,1.248],
      [-0.822,-3.692,11.117],
      [2.778,3.027,13.791],
      [1.124,4.102,11.245],
      [4.338,2.014,11.207],
      [-4.169,-1.762,0.873],
      [-1.373,-4.302,0.767],
      [-3.7,-1.244,11.141],
      [-3.7,-1.244,1.282],
    ],
    faces: [
      [4,0,6],
      [6,1,5],
      [4,2,3],
      [5,4,6],
      [2,4,5],
      [10,8,9],
      [8,10,7],
      [0,12,6],
      [11,6,12],
      [6,11,13],
      [13,1,6],
      [15,3,2],
      [3,15,14],
      [16,17,8],
      [8,7,16],
      [17,0,4],
      [17,16,12],
      [0,17,12],
      [14,4,3],
      [4,14,17],
      [1,13,9],
      [9,5,1],
      [10,9,13],
      [5,9,15],
      [15,2,5],
      [7,11,12],
      [12,16,7],
      [11,7,13],
      [10,13,7],
      [15,9,8],
      [8,17,14],
      [14,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.863,3.812],[-3.908,-1.472]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.29,0.72],[5.37,7.82,0.58],[8.72,11.16,0.58]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-bantammerstraat-2-amsterdam",
  name: "Binnen Bantammerstraat 2",
  description: "De gevel aan de waterzijde is circa 7,12 m breed. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03679/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
