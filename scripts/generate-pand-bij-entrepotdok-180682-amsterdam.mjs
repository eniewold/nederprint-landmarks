// Pand bij Entrepotdok (180682) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180682",
  origin: [123207.95,486568.58],
  groundHeight: 44.264,
  groundSamplePoints: [[0.549,5.697],[-8.613,9.795],[9.71,1.599],[0.977,6.655]],
  groundNapM: 1.274,
  parts: [
  {
    vertices: [
      [14.852,-11.478,-0.55],
      [-14.484,1.678,-0.55],
      [-18.512,12.246,-0.55],
      [-18.329,12.658,-0.55],
      [18.317,-3.733,-0.55],
      [-14.484,1.678,4.24],
      [14.852,-11.478,4.262],
      [18.317,-3.733,4.53],
      [-18.512,12.246,4.487],
      [-18.329,12.658,4.501],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [4,7,6],
      [6,0,4],
      [5,2,1],
      [2,5,8],
      [8,3,2],
      [3,8,9],
      [3,9,4],
      [7,4,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[18.32,-3.731],[-18.325,12.66]],
    margin: 0.24,
    bays: 18,
    entrance: 0,
    storeys: [[0.53,3.82,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 4.46,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-entrepotdok-180682-amsterdam",
  name: "Pand bij Entrepotdok (180682)",
  description: "De gevel aan de waterzijde is circa 40,14 m breed met een uitstekende daklijst. Het model heeft 18 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/06/TMX7316010203-000354/pano_0002_000012/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
