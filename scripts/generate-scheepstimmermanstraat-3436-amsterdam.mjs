// Scheepstimmermanstraat 34–36 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012076372",
  origin: [125111.61,487219.48],
  groundHeight: 44.235,
  groundSamplePoints: [[4.538,-3.26],[-3.151,-4.614]],
  groundNapM: 1.245,
  parts: [
  {
    vertices: [
      [3.902,-7.443,-0.55],
      [-1.128,-8.329,-0.55],
      [-3.904,7.431,-0.55],
      [1.126,8.318,-0.55],
      [3.672,-6.135,-0.55],
      [-1.355,-7.04,-0.55],
      [-1.355,-7.04,10.676],
      [-1.355,-7.04,10.366],
      [3.672,-6.135,10.364],
      [3.672,-6.135,10.755],
      [3.902,-7.443,10.177],
      [-1.128,-8.329,10.182],
      [-3.904,7.431,10.513],
      [1.126,8.318,10.592],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [6,7,8],
      [8,9,6],
      [4,8,10],
      [10,0,4],
      [11,5,1],
      [5,11,7],
      [7,2,5],
      [7,6,12],
      [2,7,12],
      [2,12,3],
      [13,3,12],
      [3,13,8],
      [8,4,3],
      [9,8,13],
      [10,1,0],
      [1,10,11],
      [12,6,9],
      [9,13,12],
      [8,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.127,-8.32],[3.903,-7.434]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.47,0.65],[7.48,9.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.21,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-3436-amsterdam",
  name: "Scheepstimmermanstraat 34–36",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001497/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
