// Oude Waal 11–12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171909",
  origin: [122057.51,487359.35],
  groundHeight: 44.468,
  groundSamplePoints: [[5.373,5.864],[3.78,7.311],[6.965,4.416],[6.079,6.641]],
  groundNapM: 1.478,
  parts: [
  {
    vertices: [
      [1.278,7.76,-0.55],
      [7.649,1.968,-0.55],
      [-1.145,-7.785,-0.55],
      [-7.701,-1.891,-0.55],
      [3.661,-2.455,-0.55],
      [-3.038,3.12,-0.55],
      [-0.811,5.514,-0.55],
      [5.609,-0.295,-0.55],
      [3.661,-2.455,15.748],
      [3.661,-2.455,12.842],
      [5.609,-0.295,18.117],
      [2.486,-1.921,15.433],
      [2.486,-1.921,12.849],
      [2.641,-1.524,12.855],
      [2.641,-1.524,15.757],
      [7.649,1.968,15.677],
      [1.278,7.76,15.687],
      [-7.701,-1.891,12.835],
      [-1.145,-7.785,12.756],
      [-0.811,5.514,18.142],
      [-3.038,3.12,15.479],
      [-3.038,3.12,12.916],
    ],
    faces: [
      [5,2,3],
      [7,0,1],
      [6,4,5],
      [2,5,4],
      [0,7,6],
      [4,6,7],
      [7,10,9],
      [9,4,7],
      [8,9,10],
      [13,14,11],
      [11,12,13],
      [0,16,15],
      [15,1,0],
      [18,3,2],
      [3,18,17],
      [16,0,6],
      [6,19,16],
      [8,13,9],
      [13,8,14],
      [1,15,7],
      [10,7,15],
      [11,21,12],
      [21,11,20],
      [17,5,3],
      [5,17,21],
      [4,9,18],
      [18,2,4],
      [21,6,5],
      [21,20,19],
      [6,21,19],
      [21,17,12],
      [9,13,12],
      [18,12,17],
      [18,9,12],
      [15,16,10],
      [19,10,16],
      [8,10,14],
      [20,11,14],
      [19,14,10],
      [19,20,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.65,1.969],[1.279,7.76]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.05,0.72],[4.24,6.28,0.65],[7.29,9.33,0.65],[10.34,12.37,0.65],[13.38,15.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.06,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-waal-1112-amsterdam",
  name: "Oude Waal 11–12",
  description: "De gevel aan de waterzijde is circa 8,61 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01995/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
