// Johan Broedeletstraat 41–43 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012143038",
  origin: [117338.71,487524.63],
  groundHeight: 42.587,
  groundSamplePoints: [[-2.122,-8.081],[2.113,8.073]],
  groundNapM: -0.403,
  parts: [
  {
    vertices: [
      [-3.094,8.05,-0.55],
      [6.637,5.505,-0.55],
      [3.078,-8.036,-0.55],
      [-6.639,-5.493,-0.55],
      [6.637,5.505,7.667],
      [-3.094,8.05,7.622],
      [3.078,-8.036,7.659],
      [-6.639,-5.493,7.615],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.095,8.04],[-6.639,-5.504]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.51,0.72],[4.7,6.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.58,
    sill: false,
    ledge: 4.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-broedeletstraat-4143-amsterdam",
  name: "Johan Broedeletstraat 41–43",
  description: "De gevel aan de waterzijde is circa 14,0 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000912/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
