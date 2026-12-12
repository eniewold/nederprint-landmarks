// Ad Windighof 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246482",
  origin: [128658.67,485481.83],
  groundHeight: 43.648,
  groundSamplePoints: [[-6.346,0.791],[1.635,-6.179]],
  groundNapM: 0.658,
  parts: [
  {
    vertices: [
      [7.762,2.85,-0.55],
      [-1.762,-8.006,-0.55],
      [-6.836,-3.807,-0.55],
      [-6.729,-3.682,-0.55],
      [-7.716,-2.822,-0.55],
      [1.824,8.052,-0.55],
      [-3.589,1.883,-0.55],
      [-1.095,4.725,-0.55],
      [4.917,-0.394,-0.55],
      [2.48,-3.172,-0.55],
      [-1.095,4.725,7.451],
      [-3.589,1.883,10.398],
      [-6.836,-3.807,10.502],
      [-1.762,-8.006,10.441],
      [-6.729,-3.682,10.499],
      [1.824,8.052,7.471],
      [7.762,2.85,7.463],
      [4.917,-0.394,7.444],
      [-7.716,-2.822,10.51],
      [2.48,-3.172,10.325],
    ],
    faces: [
      [8,5,0],
      [1,3,9],
      [3,1,2],
      [3,4,6],
      [5,8,7],
      [6,9,3],
      [9,7,8],
      [7,9,6],
      [10,7,6],
      [6,11,10],
      [13,2,1],
      [2,13,12],
      [14,3,2],
      [2,12,14],
      [10,5,7],
      [5,10,15],
      [5,15,16],
      [16,0,5],
      [0,16,17],
      [17,8,0],
      [14,4,3],
      [4,14,18],
      [9,19,1],
      [13,1,19],
      [11,6,4],
      [4,18,11],
      [8,17,9],
      [19,9,17],
      [15,10,17],
      [17,16,15],
      [13,19,14],
      [14,12,13],
      [11,18,14],
      [11,14,19],
      [10,11,19],
      [19,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.716,-2.818],[-1.761,-8.003]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.26,0.72],[4.45,6.6,0.65],[7.61,9.77,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.41,
    sill: false,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "ad-windighof-13-amsterdam",
  name: "Ad Windighof 13",
  description: "De gevel aan de waterzijde is circa 7,9 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000595/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
