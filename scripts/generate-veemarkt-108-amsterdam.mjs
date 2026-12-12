// Veemarkt 108 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012093257",
  origin: [124450.97,486723.89],
  groundHeight: 44.214,
  groundSamplePoints: [[0.03,-7.359],[1.914,-7.351],[-1.855,-7.367],[0.034,-8.409]],
  groundNapM: 1.224,
  parts: [
  {
    vertices: [
      [3.793,-5.982,-0.55],
      [-3.746,-6.016,-0.55],
      [-3.8,6.001,-0.55],
      [3.739,6.033,-0.55],
      [3.762,0.865,-0.55],
      [0.436,6.019,-0.55],
      [0.436,6.019,5.699],
      [0.436,6.019,4.356],
      [0.526,0.438,4.424],
      [0.526,0.438,5.739],
      [3.762,0.865,4.422],
      [3.762,0.865,6.607],
      [-3.8,6.001,4.352],
      [3.739,6.033,6.586],
      [-3.746,-6.016,4.498],
      [3.793,-5.982,4.506],
    ],
    faces: [
      [4,0,1],
      [4,2,5],
      [5,3,4],
      [2,4,1],
      [6,7,8],
      [8,9,6],
      [9,8,10],
      [10,11,9],
      [2,12,5],
      [7,5,12],
      [7,6,13],
      [3,5,7],
      [7,13,3],
      [3,13,10],
      [10,4,3],
      [11,10,13],
      [12,2,1],
      [1,14,12],
      [14,1,0],
      [0,15,14],
      [4,10,0],
      [15,0,10],
      [6,9,11],
      [11,13,6],
      [12,14,8],
      [8,7,12],
      [15,10,8],
      [15,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.746,-6.026],[3.793,-5.992]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.82,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.46,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-108-amsterdam",
  name: "Veemarkt 108",
  description: "De gevel aan de waterzijde is circa 7,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000231/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
