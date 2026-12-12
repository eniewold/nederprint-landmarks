// Jacob Catskade 54 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156311",
  origin: [120243.73,488317.19],
  groundHeight: 43.523,
  groundSamplePoints: [[2.462,-6.413],[1.27,-6.871],[3.655,-5.955],[2.838,-7.393]],
  groundNapM: 0.533,
  parts: [
  {
    vertices: [
      [4.363,-4.236,-0.55],
      [-0.408,-6.067,-0.55],
      [-4.363,4.239,-0.55],
      [0.407,6.071,-0.55],
      [-0.408,-6.067,14.95],
      [4.363,-4.236,14.947],
      [0.407,6.071,14.486],
      [-4.363,4.239,14.49],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.407,-6.068],[4.364,-4.237]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.83,0.72],[4.91,7.33,0.58],[8.23,10.66,0.58],[11.56,13.98,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.9,
    sill: true,
    ledge: 4.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-54-amsterdam",
  name: "Jacob Catskade 54",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02078/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
