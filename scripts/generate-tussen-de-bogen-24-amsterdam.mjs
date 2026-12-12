// Tussen de Bogen 24 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167831",
  origin: [120999.23,488548.63],
  groundHeight: 44.025,
  groundSamplePoints: [[4.947,5.496],[7.493,3.132],[2.399,7.861],[5.661,6.266]],
  groundNapM: 1.035,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":506,"delta":[0.07,0.14,0.22],"roofFraction":1.0,"measured":5.9,"model":5.94},
  courts: 0,
  parts: [
  {
    vertices: [
      [-9.127,0.218,4.9497],
      [1.066,-9.234,4.9534],
      [2.23,6.172,4.862],
      [2.23,6.172,-0.55],
      [1.066,-9.234,-0.55],
      [-9.127,0.218,-0.55],
      [9.122,-0.222,4.8645],
      [9.122,-0.222,-0.55],
      [-1.066,9.236,4.8607],
      [-1.066,9.236,-0.55],
    ],
    faces: [
      [0,1,2],
      [6,2,1],
      [6,3,2],
      [3,9,2],
      [2,9,8],
      [9,5,8],
      [8,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [4,3,7],
      [3,4,5],
      [5,9,3],
      [2,8,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.122,-0.222],[-1.066,9.236]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.19,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.83,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-24-amsterdam",
  name: "Tussen de Bogen 24",
  description: "De gevel aan de waterzijde is circa 13,9 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000216/equirectangular/panorama_4000.jpg"],
});
