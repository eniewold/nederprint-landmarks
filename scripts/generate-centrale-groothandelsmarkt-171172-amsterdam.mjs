// Centrale Groothandelsmarkt 171–172 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012202378",
  origin: [119402.64,487932.89],
  groundHeight: 43.523,
  groundSamplePoints: [[-23.806,-27.599],[-28.689,-23.402],[-18.924,-31.796],[-24.49,-28.396]],
  groundNapM: 0.533,
  parts: [
  {
    vertices: [
      [32.453,18.393,-0.55],
      [-13.353,-34.806,-0.55],
      [-32.692,-18.182,-0.55],
      [13.159,34.98,-0.55],
      [-32.692,-18.182,6.025],
      [-13.353,-34.806,6.023],
      [13.159,34.98,6.029],
      [32.453,18.393,6.028],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-32.691,-18.181],[-13.161,-34.97]],
    margin: 0.24,
    bays: 12,
    entrance: 0,
    storeys: [[0.53,2.72,0.72],[3.91,5.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.98,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "centrale-groothandelsmarkt-171172-amsterdam",
  name: "Centrale Groothandelsmarkt 171–172",
  description: "De gevel aan de waterzijde is circa 25,75 m breed met een uitstekende daklijst. Het model heeft 12 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001952/pano_0000_000271/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
