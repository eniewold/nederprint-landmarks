// Pand bij Singelgracht (253929) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253929",
  origin: [121501.52,485724.1],
  groundHeight: 43.612,
  groundSamplePoints: [[-0.912,-8.829],[0.738,-9.0],[-2.562,-8.659],[-1.019,-9.874]],
  groundNapM: 0.622,
  parts: [
  {
    vertices: [
      [-2.542,7.761,-0.55],
      [4.075,7.227,-0.55],
      [2.527,-7.825,-0.55],
      [-4.072,-7.144,-0.55],
      [4.075,7.227,15.246],
      [-2.542,7.761,15.291],
      [2.527,-7.825,15.711],
      [-4.072,-7.144,15.752],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.073,-7.146],[2.527,-7.827]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.41,0.72],[4.49,6.45,0.58],[7.35,9.31,0.58],[10.21,12.17,0.58],[13.07,15.03,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.67,
    sill: true,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-singelgracht-253929-amsterdam",
  name: "Pand bij Singelgracht (253929)",
  description: "De gevel aan de waterzijde is circa 6,64 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00836/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
