// Willeskopstraat 135–147 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012133903",
  origin: [127683.59,478635.74],
  groundHeight: 41.891,
  groundSamplePoints: [[0.004,-7.204],[-4.076,-7.204],[4.084,-7.203],[0.004,-8.253]],
  groundNapM: -1.099,
  parts: [
  {
    vertices: [
      [8.162,5.857,-0.55],
      [8.164,-5.863,-0.55],
      [-8.157,-5.867,-0.55],
      [-8.158,5.841,-0.55],
      [-8.157,-5.867,11.256],
      [8.164,-5.863,11.254],
      [-8.158,5.841,11.258],
      [8.162,5.857,11.257],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.157,-5.855],[8.164,-5.852]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.62,0.72],[3.81,5.39,0.65],[6.4,7.98,0.65],[8.99,10.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.21,
    sill: false,
    ledge: 3.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "willeskopstraat-135147-amsterdam",
  name: "Willeskopstraat 135–147",
  description: "De gevel aan de waterzijde is circa 16,32 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/07/20/TMX7316010203-000850/pano_0000_001475/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
