// Lijnbaansgracht 319 · pand 179747 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179747",
  origin: [121279.03,485924.6],
  groundHeight: 43.701,
  groundSamplePoints: [[-0.797,-6.886],[0.356,-7.019],[-1.95,-6.753],[-0.918,-7.929]],
  groundNapM: 0.711,
  parts: [
  {
    vertices: [
      [-1.635,5.839,-0.55],
      [2.904,5.335,-0.55],
      [1.665,-5.799,-0.55],
      [-2.947,-5.265,-0.55],
      [2.007,-2.721,-0.55],
      [-2.533,-1.76,-0.55],
      [0.721,5.577,-0.55],
      [-2.533,-1.76,12.211],
      [-2.533,-1.76,13.097],
      [-2.01,-1.871,13.082],
      [-0.115,-2.272,13.028],
      [-0.115,-2.272,16.239],
      [2.904,5.335,13.047],
      [0.721,5.577,16.536],
      [-2.947,-5.265,13.087],
      [1.665,-5.799,12.957],
      [-1.635,5.839,12.642],
      [2.007,-2.721,12.967],
      [2.007,-2.721,12.804],
      [1.905,-2.699,12.97],
    ],
    faces: [
      [4,2,3],
      [6,5,0],
      [6,1,4],
      [5,4,3],
      [5,6,4],
      [8,9,7],
      [10,11,9],
      [6,13,12],
      [12,1,6],
      [7,5,3],
      [7,14,8],
      [14,7,3],
      [15,3,2],
      [3,15,14],
      [0,16,6],
      [13,6,16],
      [7,0,5],
      [0,7,16],
      [18,19,17],
      [11,10,19],
      [1,12,18],
      [18,4,1],
      [18,17,15],
      [2,4,18],
      [18,15,2],
      [16,7,9],
      [9,11,13],
      [13,16,9],
      [13,11,12],
      [18,12,19],
      [19,12,11],
      [8,14,9],
      [17,19,15],
      [9,14,10],
      [10,15,19],
      [15,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.947,-5.278],[1.664,-5.812]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.51,0.72],[4.59,6.56,0.58],[7.46,9.43,0.58],[10.33,12.31,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.95,
    sill: true,
    ledge: 4.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-319-12179747-amsterdam",
  name: "Lijnbaansgracht 319 · pand 179747",
  description: "De gevel aan de waterzijde is circa 4,64 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00639/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
