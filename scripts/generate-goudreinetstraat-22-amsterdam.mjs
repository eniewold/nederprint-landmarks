// Goudreinetstraat 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099765",
  origin: [121894.83,491545.02],
  groundHeight: 44.393,
  groundSamplePoints: [[4.818,-1.331],[5.157,-0.101],[4.48,-2.56],[5.831,-1.609]],
  groundNapM: 1.403,
  parts: [
  {
    vertices: [
      [-2.861,3.434,-0.55],
      [4.2,1.524,-0.55],
      [2.84,-3.415,-0.55],
      [-4.21,-1.475,-0.55],
      [4.2,1.524,7.072],
      [-2.861,3.434,7.041],
      [2.84,-3.415,7.063],
      [-4.21,-1.475,7.032],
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
    line: [[2.84,-3.43],[4.194,1.486]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.24,0.72],[4.43,6.38,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.02,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudreinetstraat-22-amsterdam",
  name: "Goudreinetstraat 22",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00231/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
