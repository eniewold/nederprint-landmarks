// Pand bij Westlandgracht (228608) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012228608",
  origin: [117963.24,485254.41],
  groundHeight: 43.499,
  groundSamplePoints: [[3.164,0.04],[3.184,-1.686],[3.145,1.766],[4.214,0.052]],
  groundNapM: 0.509,
  parts: [
  {
    vertices: [
      [-1.85,3.406,-0.55],
      [1.781,3.469,-0.55],
      [1.86,-3.436,-0.55],
      [-1.77,-3.478,-0.55],
      [1.781,3.469,5.743],
      [-1.85,3.406,5.755],
      [1.86,-3.436,5.759],
      [-1.77,-3.478,5.771],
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
    line: [[1.854,-3.428],[1.775,3.477]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.58,0.72],[3.77,5.07,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.71,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-westlandgracht-228608-amsterdam",
  name: "Pand bij Westlandgracht (228608)",
  description: "De gevel aan de waterzijde is circa 6,91 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001960/pano_0000_000219/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
