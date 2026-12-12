// Amstel 282 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182463",
  origin: [121933.4,486223.34],
  groundHeight: 44.461,
  groundSamplePoints: [[6.507,1.876],[6.805,0.899],[6.208,2.853],[7.511,2.183]],
  groundNapM: 1.471,
  parts: [
  {
    vertices: [
      [5.812,-0.471,-0.55],
      [-4.591,-3.572,-0.55],
      [-5.798,0.471,-0.55],
      [4.58,3.564,-0.55],
      [5.22,1.466,-0.55],
      [-2.131,-2.838,-0.55],
      [-5.255,-1.346,-0.55],
      [4.58,3.564,13.004],
      [-5.798,0.471,13.093],
      [-5.255,-1.346,10.996],
      [-4.591,-3.572,11.023],
      [-5.255,-1.346,13.627],
      [5.22,1.466,13.622],
      [-2.131,-2.838,10.945],
      [-2.131,-2.838,13.243],
      [5.812,-0.471,13.278],
      [-2.944,-0.726,13.626],
      [-2.944,-0.726,10.924],
    ],
    faces: [
      [5,3,4],
      [4,0,5],
      [5,1,6],
      [5,2,3],
      [2,5,6],
      [2,8,7],
      [7,3,2],
      [9,6,1],
      [1,10,9],
      [9,2,6],
      [9,11,8],
      [2,9,8],
      [3,7,4],
      [12,4,7],
      [13,1,5],
      [1,13,10],
      [13,5,0],
      [13,15,14],
      [15,13,0],
      [14,17,13],
      [17,14,16],
      [16,9,17],
      [9,16,11],
      [4,12,15],
      [15,0,4],
      [10,13,17],
      [17,9,10],
      [7,8,16],
      [16,12,7],
      [11,16,8],
      [16,14,12],
      [15,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.812,-0.472],[4.619,3.436]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.57,3.65,0.72],[4.41,6.45,0.58],[7.35,9.4,0.58],[10.3,12.34,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.26,
    sill: true,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-282-amsterdam",
  name: "Amstel 282",
  description: "De gevel aan de waterzijde is circa 4,09 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01271/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
