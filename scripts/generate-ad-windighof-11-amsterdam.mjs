// Ad Windighof 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244740",
  origin: [128640.83,485497.46],
  groundHeight: 43.412,
  groundSamplePoints: [[-7.531,-2.254],[-5.736,-1.757]],
  groundNapM: 0.422,
  parts: [
  {
    vertices: [
      [7.634,2.98,-0.55],
      [-2.328,-8.364,-0.55],
      [-7.385,-4.14,-0.55],
      [-3.909,-0.171,-0.55],
      [-4.916,0.707,-0.55],
      [1.701,8.225,-0.55],
      [3.114,6.976,-0.55],
      [0.901,-4.688,-0.55],
      [-4.916,0.707,7.496],
      [-3.909,-0.171,7.492],
      [-2.328,-8.364,7.479],
      [0.901,-4.688,7.473],
      [-3.272,-0.219,10.657],
      [-3.272,-0.219,7.49],
      [0.901,-4.688,10.584],
      [-7.385,-4.14,7.499],
      [1.701,8.225,7.484],
      [7.634,2.98,10.605],
      [3.114,6.976,10.676],
      [3.114,6.976,7.478],
    ],
    faces: [
      [3,4,5],
      [7,6,0],
      [2,7,1],
      [7,2,3],
      [6,3,5],
      [6,7,3],
      [9,4,3],
      [4,9,8],
      [7,11,1],
      [10,1,11],
      [14,13,11],
      [13,14,12],
      [10,2,1],
      [2,10,15],
      [16,5,4],
      [4,8,16],
      [9,3,2],
      [2,15,9],
      [0,17,11],
      [11,7,0],
      [14,11,17],
      [12,19,13],
      [19,12,18],
      [5,16,19],
      [19,6,5],
      [19,18,17],
      [0,6,19],
      [19,17,0],
      [10,11,13],
      [9,15,13],
      [16,8,13],
      [13,19,16],
      [10,13,15],
      [9,13,8],
      [12,14,17],
      [17,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.384,-4.136],[-2.327,-8.361]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.45,0.72],[4.64,6.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.44,
    sill: false,
    ledge: 3.97,
  },
];

await canalBuilding(survey, facades, {
  slug: "ad-windighof-11-amsterdam",
  name: "Ad Windighof 11",
  description: "De gevel aan de waterzijde is circa 6,59 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000592/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
