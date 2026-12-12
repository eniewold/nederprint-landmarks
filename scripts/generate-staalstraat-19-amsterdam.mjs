// Staalstraat 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178447",
  origin: [121713.28,486819.12],
  groundHeight: 44.313,
  groundSamplePoints: [[-0.684,-3.612],[-1.926,-3.468],[0.557,-3.757],[-0.805,-4.655]],
  groundNapM: 1.323,
  parts: [
  {
    vertices: [
      [-2.49,2.474,-0.55],
      [3.469,1.783,-0.55],
      [1.956,-2.573,-0.55],
      [-3.01,-1.996,-0.55],
      [3.469,1.783,11.333],
      [-2.49,2.474,11.339],
      [1.956,-2.573,11.357],
      [-3.01,-1.996,11.362],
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
    line: [[-3.012,-1.983],[1.955,-2.56]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72],[3.84,5.44,0.65],[6.45,8.06,0.65],[9.07,10.68,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.32,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "staalstraat-19-amsterdam",
  name: "Staalstraat 19",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/26/TMX7316010203-002546/pano_0001_000081/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
