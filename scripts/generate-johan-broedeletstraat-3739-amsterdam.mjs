// Johan Broedeletstraat 37–39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012076690",
  origin: [117335.15,487511.09],
  groundHeight: 42.631,
  groundSamplePoints: [[-2.113,-8.083],[2.121,8.071]],
  groundNapM: -0.359,
  parts: [
  {
    vertices: [
      [-3.079,8.047,-0.55],
      [6.638,5.504,-0.55],
      [3.08,-8.035,-0.55],
      [-6.621,-5.498,-0.55],
      [6.638,5.504,7.685],
      [-3.079,8.047,7.622],
      [3.08,-8.035,7.618],
      [-6.621,-5.498,7.555],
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
    line: [[-3.079,8.036],[-6.622,-5.508]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.49,0.72],[4.68,6.89,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.53,
    sill: false,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-broedeletstraat-3739-amsterdam",
  name: "Johan Broedeletstraat 37–39",
  description: "De gevel aan de waterzijde is circa 14,0 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000911/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
