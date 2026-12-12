// Korte Zoutkeetsgracht 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173098",
  origin: [120806.02,489040.58],
  groundHeight: 44.396,
  groundSamplePoints: [[0.827,2.698],[-0.612,3.153],[2.266,2.244]],
  groundNapM: 1.406,
  parts: [
  {
    vertices: [
      [2.91,0.39,-0.55],
      [3.233,0.285,-0.55],
      [2.656,-1.656,-0.55],
      [2.462,-1.615,-0.55],
      [2.317,-2.267,-0.55],
      [-3.323,-0.59,-0.55],
      [-2.458,2.324,-0.55],
      [2.98,0.706,-0.55],
      [-3.323,-0.59,2.89],
      [2.317,-2.267,2.891],
      [2.462,-1.615,2.905],
      [-2.458,2.324,2.957],
      [2.656,-1.656,2.906],
      [3.233,0.285,2.951],
      [2.91,0.39,2.951],
      [2.98,0.706,2.958],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [0,5,6],
      [5,0,3],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [8,6,5],
      [6,8,11],
      [10,3,2],
      [2,12,10],
      [0,14,13],
      [13,1,0],
      [7,15,14],
      [14,0,7],
      [6,11,7],
      [15,7,11],
      [1,13,12],
      [12,2,1],
      [8,9,10],
      [15,11,14],
      [12,13,10],
      [11,8,14],
      [14,10,13],
      [10,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.298,0.502],[-2.458,2.32]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.27,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-zoutkeetsgracht-10-amsterdam",
  name: "Korte Zoutkeetsgracht 10",
  description: "De gevel aan de waterzijde is circa 6,04 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000146/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
