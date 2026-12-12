// Aaf Bouberstraat 33–37 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012133357",
  origin: [116323.97,485591.61],
  groundHeight: 42.351,
  groundSamplePoints: [[-7.937,-0.216],[-7.906,-2.786],[-7.969,2.353],[-8.987,-0.229]],
  groundNapM: -0.639,
  parts: [
  {
    vertices: [
      [-6.649,4.936,-0.55],
      [6.528,5.091,-0.55],
      [6.648,-5.188,-0.55],
      [1.948,-5.242,-0.55],
      [1.938,-4.344,-0.55],
      [-1.862,-4.385,-0.55],
      [-1.852,-5.286,-0.55],
      [-6.524,-5.344,-0.55],
      [-1.862,-4.385,5.604],
      [1.938,-4.344,5.597],
      [-6.524,-5.344,5.614],
      [-1.852,-5.286,5.605],
      [6.528,5.091,5.58],
      [-6.649,4.936,5.606],
      [1.948,-5.242,5.597],
      [6.648,-5.188,5.588],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [1,4,0],
      [5,7,0],
      [0,4,5],
      [9,5,4],
      [5,9,8],
      [11,7,6],
      [7,11,10],
      [5,8,6],
      [11,6,8],
      [0,13,12],
      [12,1,0],
      [13,0,7],
      [7,10,13],
      [15,3,2],
      [3,15,14],
      [3,9,4],
      [9,3,14],
      [1,12,2],
      [15,2,12],
      [9,14,15],
      [10,11,8],
      [12,13,9],
      [9,15,12],
      [10,8,13],
      [8,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.65,4.939],[-6.525,-5.339]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.51,0.72],[3.7,4.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.57,
    sill: false,
    ledge: 3.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "aaf-bouberstraat-3337-amsterdam",
  name: "Aaf Bouberstraat 33–37",
  description: "De gevel aan de waterzijde is circa 10,28 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-02_11-44-00_00214/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
