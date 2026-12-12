// Nassaukade 63 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012124441",
  origin: [120384.5,488118.82],
  groundHeight: 42.878,
  groundSamplePoints: [[-4.678,1.792],[-5.472,-0.251],[-3.883,3.836],[-5.656,2.172]],
  groundNapM: -0.112,
  sourceNote: "Watergebouw. Peil en plaatsing volgens het PDOK-wateroppervlak rondom dit pand. Dakhoogte getoetst aan AHN.",
  groundClass: "water",
  heightCheck: {"samples":158,"delta":[0.05,0.08,0.11],"roofFraction":1.0,"measured":5.87,"model":5.84},
  parts: [
  {
    vertices: [
      [-5.009,-2.783,-0.55],
      [-1.832,5.39,-0.55],
      [5.0,2.79,-0.55],
      [1.823,-5.384,-0.55],
      [5.0,2.79,5.942],
      [-1.832,5.39,5.971],
      [1.823,-5.384,5.942],
      [-5.009,-2.783,5.97],
    ],
    faces: [
      [3,1,2],
      [4,2,1],
      [2,4,6],
      [6,4,5],
      [1,5,4],
      [1,7,5],
      [5,7,6],
      [0,6,7],
      [6,0,3],
      [1,3,0],
      [7,1,0],
      [6,3,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.831,5.39],[-5.008,-2.784]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.69,0.72],[3.88,5.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.93,
    sill: false,
    ledge: 3.21,
  },
  {
    line: [[1.823,-5.384],[5.0,2.79]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.68,0.65],[3.87,5.26,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-63-amsterdam",
  name: "Nassaukade 63",
  description: "De gevel aan de waterzijde is circa 8,77 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_01605/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
