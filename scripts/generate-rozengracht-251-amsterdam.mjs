// Rozengracht 251 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169816",
  origin: [120118.38,487225.1],
  groundHeight: 44.625,
  groundSamplePoints: [[-4.522,-1.248],[-3.674,-4.507],[-5.37,2.01],[-5.538,-1.513]],
  groundNapM: 1.635,
  parts: [
  {
    vertices: [
      [-4.91,5.597,-0.55],
      [0.754,7.666,-0.55],
      [5.405,-5.057,-0.55],
      [-1.518,-7.439,-0.55],
      [0.754,7.666,14.985],
      [-4.91,5.597,14.911],
      [5.405,-5.057,15.114],
      [-1.518,-7.439,15.023],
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
    line: [[-4.911,5.609],[-1.52,-7.426]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,4.11,0.72],[5.19,7.61,0.58],[8.51,10.94,0.58],[11.84,14.26,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.9,
    sill: true,
    ledge: 4.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-251-amsterdam",
  name: "Rozengracht 251",
  description: "De gevel aan de waterzijde is circa 13,47 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/28/TMX7316010203-002637/pano_0001_000001/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
