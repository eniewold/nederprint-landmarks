// Maria Austriastraat 851 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138038",
  origin: [128451.44,485382.23],
  groundHeight: 45.975,
  groundSamplePoints: [[-5.443,-4.017],[-6.136,-4.806]],
  groundNapM: 2.985,
  parts: [
  {
    vertices: [
      [-1.315,-5.85,-0.55],
      [-5.629,-2.059,-0.55],
      [1.315,5.846,-0.55],
      [5.629,2.057,-0.55],
      [-5.629,-2.059,9.075],
      [-1.315,-5.85,9.047],
      [5.629,2.057,9.067],
      [1.315,5.846,9.095],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.314,5.85],[-5.63,-2.055]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.8,0.72],[3.99,5.69,0.65],[6.7,8.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.04,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "maria-austriastraat-851-amsterdam",
  name: "Maria Austriastraat 851",
  description: "De gevel aan de waterzijde is circa 10,52 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_11-53-27_01441/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
