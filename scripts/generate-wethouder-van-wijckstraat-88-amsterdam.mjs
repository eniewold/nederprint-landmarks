// Wethouder Van Wijckstraat 88 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012144706",
  origin: [128177.37,478626.68],
  groundHeight: 42.123,
  groundSamplePoints: [[-0.848,-6.496],[0.049,-6.496],[-1.745,-6.496],[-0.848,-7.546]],
  groundNapM: -0.867,
  parts: [
  {
    vertices: [
      [-2.639,4.848,-0.55],
      [2.747,4.846,-0.55],
      [2.746,-4.249,-0.55],
      [0.947,-4.249,-0.55],
      [0.947,-5.157,-0.55],
      [-2.642,-5.157,-0.55],
      [-2.641,-4.358,-0.55],
      [2.746,-3.559,-0.55],
      [0.947,-5.157,2.916],
      [0.947,-4.249,2.731],
      [2.746,-4.249,2.737],
      [2.746,-3.559,2.597],
      [-2.642,-5.157,2.904],
      [-2.641,-4.358,2.741],
      [-2.639,4.848,8.221],
      [-2.641,-4.358,8.224],
      [2.746,-3.559,8.218],
      [2.747,4.846,8.215],
    ],
    faces: [
      [6,4,5],
      [3,1,7],
      [7,2,3],
      [4,6,3],
      [1,3,0],
      [0,3,6],
      [3,9,4],
      [8,4,9],
      [9,3,2],
      [2,10,9],
      [7,11,2],
      [10,2,11],
      [12,5,4],
      [4,8,12],
      [13,6,5],
      [5,12,13],
      [13,0,6],
      [13,15,14],
      [0,13,14],
      [16,13,11],
      [13,16,15],
      [1,17,11],
      [11,7,1],
      [16,11,17],
      [0,14,17],
      [17,1,0],
      [9,10,11],
      [12,8,13],
      [11,13,9],
      [9,13,8],
      [15,16,14],
      [17,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.642,-5.146],[2.745,-4.237]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.04,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
    top: {"center":2.73,"width":4.38,"peak":8.22,"eave":2.53,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-88-amsterdam",
  name: "Wethouder Van Wijckstraat 88",
  description: "De gevel aan de waterzijde is circa 5,46 m breed met tuitgevel. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00320/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
