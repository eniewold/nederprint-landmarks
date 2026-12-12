// Admiralengracht 160 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012064551",
  origin: [118914.4,487062.09],
  groundHeight: 43.587,
  groundSamplePoints: [[-6.526,-1.159],[-6.247,-2.722],[-6.804,0.404],[-7.559,-1.343]],
  groundNapM: 0.597,
  parts: [
  {
    vertices: [
      [-5.753,2.197,-0.55],
      [4.634,4.047,-0.55],
      [5.747,-2.204,-0.55],
      [-4.639,-4.057,-0.55],
      [4.634,4.047,12.472],
      [-5.753,2.197,12.686],
      [5.747,-2.204,12.45],
      [-4.639,-4.057,12.664],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-5.753,2.204],[-4.64,-4.049]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.61,3.05,0.72],[3.97,5.91,0.65],[6.86,8.8,0.65],[10.25,12.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.62,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-160-amsterdam",
  name: "Admiralengracht 160",
  description: "De gevel aan de waterzijde is circa 6,35 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track68_Sphere_00020/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
