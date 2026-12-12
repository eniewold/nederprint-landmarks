// Reguliersgracht 122 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180324",
  origin: [121531.94,485955.42],
  groundHeight: 43.613,
  groundSamplePoints: [[4.314,0.121],[4.246,1.683],[4.382,-1.441],[5.363,0.167]],
  groundNapM: 0.623,
  parts: [
  {
    vertices: [
      [3.102,-3.049,-0.55],
      [-3.622,-2.982,-0.55],
      [-3.29,-1.341,-0.55],
      [-2.812,-1.345,-0.55],
      [-2.767,3.255,-0.55],
      [2.829,3.199,-0.55],
      [2.946,0.819,-0.55],
      [-0.052,3.228,-0.55],
      [0.241,-3.02,-0.55],
      [-1.138,-3.006,-0.55],
      [-1.643,3.244,-0.55],
      [2.829,3.199,8.913],
      [-0.052,3.228,12.606],
      [2.946,0.819,8.901],
      [3.102,-3.049,8.925],
      [0.241,-3.02,12.592],
      [-2.767,3.255,10.404],
      [-2.812,-1.345,10.582],
      [-3.29,-1.341,10.555],
      [-3.622,-2.982,10.601],
      [-1.138,-3.006,10.738],
      [-1.643,3.244,10.466],
    ],
    faces: [
      [7,5,6],
      [6,0,8],
      [3,1,2],
      [3,4,10],
      [3,7,6],
      [3,8,9],
      [1,3,9],
      [7,3,10],
      [8,3,6],
      [7,12,11],
      [11,5,7],
      [5,11,13],
      [13,6,5],
      [6,13,0],
      [14,0,13],
      [14,8,0],
      [8,14,15],
      [16,4,3],
      [3,17,16],
      [2,18,3],
      [17,3,18],
      [18,2,1],
      [1,19,18],
      [20,9,8],
      [8,15,20],
      [4,16,10],
      [21,10,16],
      [10,21,7],
      [12,7,21],
      [19,1,9],
      [9,20,19],
      [18,19,17],
      [21,16,17],
      [20,17,19],
      [20,21,17],
      [13,11,12],
      [15,14,13],
      [13,12,15],
      [20,12,21],
      [12,20,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.102,-3.062],[2.829,3.186]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.41,0.72],[4.49,6.25,0.58],[7.15,8.92,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.56,
    sill: true,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-122-amsterdam",
  name: "Reguliersgracht 122",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00772/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
