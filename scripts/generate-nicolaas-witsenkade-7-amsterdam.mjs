// Nicolaas Witsenkade 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179375",
  origin: [121397.22,485734.89],
  groundHeight: 43.618,
  groundSamplePoints: [[-0.913,-8.953],[0.693,-9.121],[-2.52,-8.784],[-1.023,-9.997]],
  groundNapM: 0.628,
  parts: [
  {
    vertices: [
      [-3.985,-7.27,-0.55],
      [-3.987,-7.162,-0.55],
      [-2.431,7.946,-0.55],
      [4.008,7.284,-0.55],
      [2.441,-7.944,-0.55],
      [-3.987,-7.162,17.049],
      [-3.985,-7.27,17.052],
      [2.441,-7.944,17.062],
      [-2.431,7.946,16.661],
      [4.008,7.284,16.67],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [6,0,4],
      [4,7,6],
      [8,2,1],
      [1,5,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [7,4,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.985,-7.273],[2.44,-7.947]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.74,0.72],[4.82,7.03,0.58],[7.93,10.14,0.58],[11.04,13.26,0.58],[14.16,16.37,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.01,
    sill: true,
    ledge: 4.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-7-amsterdam",
  name: "Nicolaas Witsenkade 7",
  description: "De gevel aan de waterzijde is circa 6,46 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00815/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
