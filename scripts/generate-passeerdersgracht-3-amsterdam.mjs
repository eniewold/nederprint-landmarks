// Passeerdersgracht 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173800",
  origin: [120583.07,486704.32],
  groundHeight: 43.593,
  groundSamplePoints: [[-3.168,5.876],[-1.985,6.514],[-4.351,5.237],[-3.667,6.8]],
  groundNapM: 0.603,
  parts: [
  {
    vertices: [
      [-4.892,3.408,-0.55],
      [-0.161,5.96,-0.55],
      [4.898,-3.411,-0.55],
      [0.153,-5.971,-0.55],
      [2.962,-4.455,-0.55],
      [2.577,-4.663,-0.55],
      [-2.364,4.772,-0.55],
      [-0.161,5.96,8.333],
      [-2.364,4.772,11.687],
      [-4.892,3.408,7.868],
      [4.898,-3.411,8.189],
      [0.153,-5.971,8.062],
      [2.577,-4.663,2.442],
      [2.577,-4.663,11.721],
      [2.524,-4.562,2.463],
      [2.524,-4.562,11.721],
      [2.962,-4.455,2.462],
      [2.962,-4.455,11.135],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,6],
      [1,4,6],
      [5,6,4],
      [6,8,7],
      [7,1,6],
      [0,9,6],
      [8,6,9],
      [1,7,10],
      [10,2,1],
      [9,0,3],
      [3,11,9],
      [12,3,5],
      [12,13,11],
      [3,12,11],
      [14,15,13],
      [13,12,14],
      [17,14,16],
      [14,17,15],
      [16,4,2],
      [16,10,17],
      [10,16,2],
      [12,5,4],
      [4,16,12],
      [9,15,8],
      [15,9,11],
      [15,11,13],
      [8,15,17],
      [10,7,8],
      [8,17,10],
      [16,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.161,5.965],[-4.893,3.411]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.45,0.72],[4.53,6.12,0.58],[7.02,8.62,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.98,
    sill: true,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "passeerdersgracht-3-amsterdam",
  name: "Passeerdersgracht 3",
  description: "De gevel aan de waterzijde is circa 5,38 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00383/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
