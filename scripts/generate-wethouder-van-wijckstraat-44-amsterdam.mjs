// Wethouder Van Wijckstraat 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012087283",
  origin: [128076.55,478619.29],
  groundHeight: 42.209,
  groundSamplePoints: [[-0.007,-6.331],[-1.417,-6.334],[1.403,-6.329],[-0.005,-7.381]],
  groundNapM: -0.781,
  parts: [
  {
    vertices: [
      [-2.796,4.993,-0.55],
      [2.829,4.974,-0.55],
      [2.811,-4.988,-0.55],
      [-2.828,-4.997,-0.55],
      [-2.172,4.991,-0.55],
      [-2.3,-4.996,-0.55],
      [-2.3,-4.996,8.173],
      [-2.3,-4.996,5.429],
      [-2.172,4.991,5.412],
      [-2.172,4.991,8.181],
      [2.811,-4.988,5.42],
      [-2.796,4.993,8.16],
      [-2.828,-4.997,8.155],
      [2.829,4.974,5.403],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [8,9,7],
      [6,7,9],
      [10,5,2],
      [5,10,7],
      [12,0,3],
      [0,12,11],
      [7,3,5],
      [7,6,12],
      [3,7,12],
      [1,13,2],
      [10,2,13],
      [4,8,13],
      [13,1,4],
      [0,11,8],
      [8,4,0],
      [9,8,11],
      [7,10,8],
      [13,8,10],
      [12,6,11],
      [9,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.829,-4.986],[2.811,-4.976]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.42,0.72],[3.61,4.74,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.38,
    sill: false,
    ledge: 2.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-44-amsterdam",
  name: "Wethouder Van Wijckstraat 44",
  description: "De gevel aan de waterzijde is circa 5,64 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00340/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
