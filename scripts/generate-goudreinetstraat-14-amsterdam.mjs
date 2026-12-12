// Goudreinetstraat 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012106483",
  origin: [121884.19,491506.41],
  groundHeight: 44.253,
  groundSamplePoints: [[4.821,-1.331],[5.154,-0.126],[4.489,-2.536],[5.834,-1.61]],
  groundNapM: 1.263,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.859,3.39,-0.55],
      [4.184,1.453,-0.55],
      [2.857,-3.369,-0.55],
      [-4.186,-1.43,-0.55],
      [4.184,1.453,7.201],
      [-2.859,3.39,7.164],
      [2.857,-3.369,7.227],
      [-4.186,-1.43,7.19],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[2.856,-3.383],[4.184,1.438]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.31,0.72],[4.5,6.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.17,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudreinetstraat-14-amsterdam",
  name: "Goudreinetstraat 14",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000283/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
