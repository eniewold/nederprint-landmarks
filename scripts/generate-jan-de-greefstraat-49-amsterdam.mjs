// Jan de Greefstraat 49 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012143550",
  origin: [114913.08,488271.12],
  groundHeight: 42.109,
  groundSamplePoints: [[0.029,-6.244],[-1.754,-6.282],[1.811,-6.205],[0.051,-7.293]],
  groundNapM: -0.881,
  parts: [
  {
    vertices: [
      [-3.747,4.836,-0.55],
      [3.572,4.975,-0.55],
      [3.764,-5.229,-0.55],
      [3.577,-5.233,-0.55],
      [3.57,-4.813,-0.55],
      [-3.561,-4.968,-0.55],
      [3.663,0.143,-0.55],
      [-3.413,-4.964,-0.55],
      [-3.743,4.606,-0.55],
      [3.572,4.975,14.74],
      [-3.747,4.836,14.616],
      [-3.743,4.606,14.745],
      [-3.561,-4.968,14.633],
      [3.57,-4.813,14.717],
      [3.577,-5.233,14.485],
      [3.764,-5.229,14.487],
      [-3.413,-4.964,14.717],
      [-3.413,-4.964,14.663],
      [-3.416,-4.867,14.717],
      [3.663,0.143,17.455],
      [1.23,0.073,17.427],
    ],
    faces: [
      [8,1,6],
      [4,2,3],
      [7,5,8],
      [1,8,0],
      [2,4,6],
      [6,7,8],
      [7,6,4],
      [0,10,1],
      [9,1,10],
      [10,0,8],
      [8,11,10],
      [12,8,5],
      [8,12,11],
      [14,4,3],
      [4,14,13],
      [14,3,2],
      [2,15,14],
      [17,18,16],
      [17,7,4],
      [4,13,17],
      [1,9,6],
      [19,6,9],
      [6,19,15],
      [15,2,6],
      [12,5,7],
      [17,16,12],
      [12,7,17],
      [11,20,9],
      [9,10,11],
      [19,9,20],
      [13,14,15],
      [18,17,13],
      [19,20,13],
      [13,15,19],
      [18,13,20],
      [20,11,18],
      [12,16,18],
      [12,18,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.566,-4.971],[3.565,-4.817]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.82,0.65],[6.83,8.64,0.65],[9.65,11.46,0.65],[12.47,14.28,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.92,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-de-greefstraat-49-amsterdam",
  name: "Jan de Greefstraat 49",
  description: "De gevel aan de waterzijde is circa 7,13 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_04-06-15_01080/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
