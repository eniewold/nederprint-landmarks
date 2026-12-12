// Lijnbaansgracht 334 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180175",
  origin: [121319.62,485919.27],
  groundHeight: 43.607,
  groundSamplePoints: [[-0.636,-5.952],[-1.787,-5.831],[0.515,-6.073],[-0.746,-6.996]],
  groundNapM: 0.617,
  parts: [
  {
    vertices: [
      [-1.811,4.86,-0.55],
      [2.791,4.367,-0.55],
      [1.808,-4.838,-0.55],
      [-2.796,-4.353,-0.55],
      [2.463,1.297,-0.55],
      [-2.13,1.876,-0.55],
      [2.124,-1.873,-0.55],
      [-2.472,-1.326,-0.55],
      [2.791,4.367,3.56],
      [-1.811,4.86,3.617],
      [-2.13,1.876,3.712],
      [2.124,-1.873,11.725],
      [2.463,1.297,3.658],
      [2.463,1.297,7.902],
      [-2.13,1.876,7.872],
      [-2.796,-4.353,7.783],
      [1.808,-4.838,7.855],
      [-2.472,-1.326,11.734],
    ],
    faces: [
      [6,2,3],
      [1,5,0],
      [5,1,4],
      [7,6,3],
      [5,4,7],
      [6,7,4],
      [0,9,8],
      [8,1,0],
      [9,0,5],
      [5,10,9],
      [12,13,11],
      [6,4,12],
      [12,11,6],
      [10,14,13],
      [13,12,10],
      [1,8,4],
      [12,4,8],
      [15,3,2],
      [2,16,15],
      [6,11,16],
      [16,2,6],
      [10,5,7],
      [10,17,14],
      [17,10,7],
      [15,7,3],
      [7,15,17],
      [9,10,8],
      [12,8,10],
      [11,13,14],
      [14,17,11],
      [17,15,16],
      [16,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.796,-4.367],[1.807,-4.852]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.79,0.72],[5.51,7.71,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.43,
    sill: true,
    ledge: 5.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-334-amsterdam",
  name: "Lijnbaansgracht 334",
  description: "De gevel aan de waterzijde is circa 4,63 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00647/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
