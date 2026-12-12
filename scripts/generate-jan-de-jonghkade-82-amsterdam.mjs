// Jan de Jonghkade 82 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012133794",
  origin: [116567.89,488074.94],
  groundHeight: 42.907,
  groundSamplePoints: [[-5.771,1.529],[-4.602,5.943],[-6.94,-2.885],[-6.786,1.798]],
  groundNapM: -0.083,
  sourceNote: "Watergebouw. Peil en plaatsing volgens het PDOK-wateroppervlak rondom dit pand. Dakhoogte getoetst aan AHN.",
  groundClass: "water",
  heightCheck: {"samples":501,"delta":[0.02,0.04,0.08],"roofFraction":1.0,"measured":3.89,"model":3.87},
  parts: [
  {
    vertices: [
      [-2.132,10.011,-0.55],
      [6.805,7.644,-0.55],
      [2.128,-10.013,-0.55],
      [-6.807,-7.647,-0.55],
      [2.128,-10.013,3.887],
      [6.805,7.644,4.003],
      [-6.807,-7.647,3.896],
      [-2.132,10.011,4.013],
    ],
    faces: [
      [3,1,2],
      [4,2,1],
      [4,3,2],
      [3,4,6],
      [6,4,5],
      [1,5,4],
      [5,1,0],
      [1,3,0],
      [6,0,3],
      [0,6,7],
      [5,7,6],
      [0,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.128,10.012],[-6.804,-7.645]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,3.24,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.88,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.132,-10.012],[6.809,7.645]],
    margin: 0.71,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.23,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-de-jonghkade-82-amsterdam",
  name: "Jan de Jonghkade 82",
  description: "De gevel aan de waterzijde is circa 18,27 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001953/pano_0000_000495/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
