// Admiralengracht 158 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012144120",
  origin: [118915.51,487055.84],
  groundHeight: 43.586,
  groundSamplePoints: [[-6.523,-1.161],[-6.801,0.402],[-6.245,-2.724],[-7.557,-1.345]],
  groundNapM: 0.596,
  parts: [
  {
    vertices: [
      [-5.749,2.193,-0.55],
      [4.637,4.045,-0.55],
      [5.751,-2.207,-0.55],
      [-4.637,-4.057,-0.55],
      [4.637,4.045,12.438],
      [-5.749,2.193,12.653],
      [5.751,-2.207,12.486],
      [-4.637,-4.057,12.701],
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
    line: [[-5.75,2.201],[-4.638,-4.05]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.34,2.78,0.72],[3.88,5.81,0.65],[6.82,8.75,0.65],[10.32,12.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.62,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-158-amsterdam",
  name: "Admiralengracht 158",
  description: "De gevel aan de waterzijde is circa 6,35 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track68_Sphere_00021/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
