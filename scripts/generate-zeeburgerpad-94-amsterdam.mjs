// Zeeburgerpad 94 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012145763",
  origin: [124931.35,486672.45],
  groundHeight: 44.511,
  groundSamplePoints: [[11.491,11.356],[9.383,10.462]],
  groundNapM: 1.521,
  parts: [
  {
    vertices: [
      [-10.01,-12.299,-0.55],
      [-10.094,12.439,-0.55],
      [9.089,12.452,-0.55],
      [9.101,8.064,-0.55],
      [10.301,8.072,-0.55],
      [10.248,-12.207,-0.55],
      [9.101,8.064,8.855],
      [9.089,12.452,8.853],
      [10.301,8.072,8.856],
      [-10.094,12.439,8.836],
      [-10.01,-12.299,8.846],
      [10.248,-12.207,8.863],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [3,6,4],
      [8,4,6],
      [9,1,0],
      [0,10,9],
      [1,9,2],
      [7,2,9],
      [10,0,5],
      [5,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.088,12.447],[-10.095,12.435]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.72,0.72],[3.91,5.53,0.65],[6.54,8.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.8,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-94-amsterdam",
  name: "Zeeburgerpad 94",
  description: "De gevel aan de waterzijde is circa 19,18 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000279/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
