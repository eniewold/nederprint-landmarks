// Veemarkt 106 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012072464",
  origin: [124443.43,486723.86],
  groundHeight: 44.069,
  groundSamplePoints: [[0.031,-7.363],[1.915,-7.354],[-1.854,-7.372],[0.035,-8.413]],
  groundNapM: 1.079,
  parts: [
  {
    vertices: [
      [-3.799,5.996,-0.55],
      [3.74,6.031,-0.55],
      [3.794,-5.986,-0.55],
      [-3.745,-6.021,-0.55],
      [-3.775,0.564,-0.55],
      [-0.354,6.012,-0.55],
      [-0.354,6.012,5.857],
      [-0.354,6.012,4.519],
      [-3.799,5.996,6.784],
      [3.74,6.031,4.513],
      [3.794,-5.986,4.626],
      [-3.745,-6.021,4.638],
      [-1.827,0.223,6.294],
      [-1.827,0.223,4.576],
      [-1.03,0.779,4.57],
      [-1.03,0.779,6.075],
      [-3.775,0.564,6.816],
      [-3.775,0.564,4.576],
      [-0.243,0.743,5.863],
      [-0.243,0.743,4.569],
    ],
    faces: [
      [5,4,0],
      [4,5,1],
      [4,2,3],
      [2,4,1],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [1,9,2],
      [10,2,9],
      [10,3,2],
      [3,10,11],
      [15,13,14],
      [13,15,12],
      [12,17,13],
      [17,12,16],
      [17,0,4],
      [17,16,8],
      [0,17,8],
      [17,4,3],
      [3,11,17],
      [7,6,19],
      [18,19,6],
      [18,14,19],
      [14,18,15],
      [16,12,15],
      [6,8,15],
      [15,18,6],
      [16,15,8],
      [9,7,19],
      [11,10,13],
      [13,17,11],
      [19,14,13],
      [9,19,10],
      [19,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.745,-6.03],[3.794,-5.996]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.95,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.59,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-106-amsterdam",
  name: "Veemarkt 106",
  description: "De gevel aan de waterzijde is circa 7,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000230/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
