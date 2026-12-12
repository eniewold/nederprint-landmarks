// Pand bij Singelgracht (207164) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012207164",
  origin: [120391.03,488135.64],
  groundHeight: 42.88,
  groundSamplePoints: [[-1.429,-3.71],[-3.137,-3.06],[0.28,-4.36],[-1.802,-4.692]],
  groundNapM: -0.11,
  sourceNote: "Watergebouw. Peil en plaatsing volgens het PDOK-wateroppervlak rondom dit pand. Dakhoogte getoetst aan AHN.",
  groundClass: "water",
  heightCheck: {"samples":79,"delta":[0.05,0.09,0.11],"roofFraction":1.0,"measured":3.29,"model":3.25},
  parts: [
  {
    vertices: [
      [-4.365,-1.147,-0.55],
      [-2.462,3.744,-0.55],
      [4.371,1.143,-0.55],
      [2.468,-3.748,-0.55],
      [4.371,1.143,3.374],
      [-2.462,3.744,3.367],
      [2.468,-3.748,3.349],
      [-4.365,-1.147,3.342],
    ],
    faces: [
      [3,1,2],
      [1,5,2],
      [4,2,5],
      [2,4,6],
      [6,4,5],
      [5,7,6],
      [3,6,7],
      [6,3,2],
      [7,0,3],
      [1,3,0],
      [7,1,0],
      [1,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.365,-1.148],[2.468,-3.749]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.31,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.371,1.143],[-2.462,3.744]],
    margin: 0.58,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-singelgracht-207164-amsterdam",
  name: "Pand bij Singelgracht (207164)",
  description: "De gevel aan de waterzijde is circa 7,31 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-11_08-03-34_00294/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
