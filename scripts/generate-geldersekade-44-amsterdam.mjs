// Geldersekade 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182532",
  origin: [121915.78,487592.5],
  groundHeight: 44.529,
  groundSamplePoints: [[6.223,-3.452],[5.956,-4.247],[6.49,-2.658],[7.218,-3.787]],
  groundNapM: 1.539,
  parts: [
  {
    vertices: [
      [-5.693,1.431,-0.55],
      [-3.833,4.528,-0.55],
      [5.409,-1.407,-0.55],
      [5.478,-1.43,-0.55],
      [4.409,-4.607,-0.55],
      [4.301,-4.571,-0.55],
      [-1.969,-0.806,-0.55],
      [-1.01,2.715,-0.55],
      [5.478,-1.43,12.945],
      [5.409,-1.407,12.945],
      [4.409,-4.607,12.933],
      [4.301,-4.571,12.932],
      [-3.833,4.528,11.184],
      [-5.693,1.431,11.395],
      [-1.01,2.715,12.909],
      [-1.01,2.715,10.61],
      [-2.316,0.867,10.77],
      [-2.316,0.867,12.898],
      [-1.969,-0.806,10.643],
      [-1.969,-0.806,12.897],
    ],
    faces: [
      [2,3,4],
      [0,7,6],
      [7,0,1],
      [5,2,4],
      [2,6,7],
      [6,2,5],
      [2,9,8],
      [8,3,2],
      [3,8,10],
      [10,4,3],
      [11,5,4],
      [4,10,11],
      [12,1,0],
      [0,13,12],
      [14,15,16],
      [16,17,14],
      [19,16,18],
      [16,19,17],
      [1,12,15],
      [15,7,1],
      [15,14,9],
      [2,7,15],
      [15,9,2],
      [18,0,6],
      [0,18,13],
      [18,6,5],
      [18,11,19],
      [11,18,5],
      [15,12,16],
      [13,18,16],
      [13,16,12],
      [14,17,19],
      [10,8,9],
      [19,11,9],
      [9,14,19],
      [10,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.409,-4.611],[5.478,-1.433]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.5,0.72],[4.58,6.53,0.58],[7.43,9.39,0.58],[10.29,12.25,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.89,
    sill: true,
    ledge: 4.02,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-44-amsterdam",
  name: "Geldersekade 44",
  description: "De gevel aan de waterzijde is circa 3,35 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00474/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
