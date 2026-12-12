// IJburglaan 846 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100014",
  origin: [128308.41,485281.39],
  groundHeight: 45.554,
  groundSamplePoints: [[-5.195,-5.916],[-4.122,-6.86],[-6.268,-4.973],[-5.888,-6.705]],
  groundNapM: 2.564,
  parts: [
  {
    vertices: [
      [-4.951,-1.278,-0.55],
      [-2.234,1.78,-0.55],
      [2.167,6.789,-0.55],
      [6.462,3.015,-0.55],
      [-2.156,-6.793,-0.55],
      [-6.449,-3.019,-0.55],
      [-3.425,0.439,-0.55],
      [0.863,-3.356,-0.55],
      [-3.425,0.439,11.924],
      [-3.425,0.439,6.348],
      [0.863,-3.356,6.417],
      [0.863,-3.356,11.951],
      [-4.951,-1.278,6.389],
      [2.167,6.789,11.977],
      [-2.234,1.78,11.935],
      [6.462,3.015,12.004],
      [-6.449,-3.019,6.43],
      [-2.156,-6.793,6.499],
    ],
    faces: [
      [4,5,0],
      [1,2,3],
      [7,4,0],
      [7,1,3],
      [6,7,0],
      [1,7,6],
      [8,9,10],
      [10,11,8],
      [9,6,0],
      [0,12,9],
      [14,2,1],
      [2,14,13],
      [2,13,3],
      [15,3,13],
      [3,15,10],
      [10,7,3],
      [11,10,15],
      [16,5,4],
      [4,17,16],
      [12,0,5],
      [5,16,12],
      [9,1,6],
      [9,8,14],
      [1,9,14],
      [7,10,4],
      [17,4,10],
      [15,13,14],
      [8,11,14],
      [15,14,11],
      [12,16,17],
      [10,9,12],
      [12,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.45,-3.016],[-2.157,-6.789]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.92,0.72],[4.11,5.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.4,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-846-amsterdam",
  name: "IJburglaan 846",
  description: "De gevel aan de waterzijde is circa 5,72 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000477/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
