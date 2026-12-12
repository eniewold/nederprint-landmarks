// Lijnbaansgracht 90 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174920",
  origin: [120302.25,487571.67],
  groundHeight: 43.534,
  groundSamplePoints: [[-4.96,-0.535],[-4.449,0.784],[-5.47,-1.855],[-5.939,-0.157]],
  groundNapM: 0.544,
  parts: [
  {
    vertices: [
      [-2.675,1.607,-0.55],
      [3.047,3.468,-0.55],
      [4.403,-0.704,-0.55],
      [-4.716,-3.671,-0.55],
      [-1.806,1.889,-0.55],
      [3.719,1.403,-0.55],
      [-3.655,-3.325,-0.55],
      [4.403,-0.704,12.738],
      [3.719,1.403,13.985],
      [3.047,3.468,12.926],
      [-1.806,1.889,12.691],
      [-2.675,1.607,11.073],
      [-4.716,-3.671,11.339],
      [-3.655,-3.325,12.734],
      [-3.655,-3.325,13.315],
      [-2.967,-1.584,13.547],
      [-2.967,-1.584,13.256],
      [-3.197,-2.165,13.276],
      [-2.452,-1.034,13.752],
      [-2.452,-1.034,13.88],
      [-2.609,-1.201,13.69],
      [-2.42,-0.893,13.822],
    ],
    faces: [
      [4,1,5],
      [4,6,0],
      [6,3,0],
      [2,4,5],
      [6,4,2],
      [5,8,7],
      [7,2,5],
      [4,10,1],
      [9,1,10],
      [1,9,5],
      [8,5,9],
      [11,0,3],
      [3,12,11],
      [0,11,4],
      [10,4,11],
      [12,3,6],
      [13,14,12],
      [12,6,13],
      [13,6,2],
      [2,7,13],
      [15,16,17],
      [13,17,14],
      [19,20,18],
      [16,15,20],
      [18,21,19],
      [8,9,10],
      [10,21,8],
      [21,10,11],
      [17,12,14],
      [12,17,16],
      [20,19,21],
      [12,16,11],
      [16,20,21],
      [21,11,16],
      [7,8,21],
      [17,13,7],
      [20,15,17],
      [7,21,18],
      [20,17,18],
      [7,18,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.68,1.616],[-4.721,-3.661]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.89,0.72],[4.08,5.93,0.65],[6.94,8.79,0.65],[9.8,11.66,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.3,
    sill: false,
    ledge: 3.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-90-amsterdam",
  name: "Lijnbaansgracht 90",
  description: "De gevel aan de waterzijde is circa 5,66 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00135/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
