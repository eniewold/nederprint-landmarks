// Pand 12254597 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012254597",
  origin: [122705.9,486999.95],
  groundHeight: 44.086,
  groundSamplePoints: [[-1.55,-1.761],[-2.068,-2.674],[-1.137,-1.995],[-1.655,-2.908]],
  groundNapM: 1.096,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122701,486995,122711,487005&WIDTH=20&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.295,-0.35,5.09],
      [0.355,-1.29,5.09],
      [-0.355,1.3,5.09],
      [-0.355,1.3,-0.55],
      [0.355,-1.29,-0.55],
      [-1.295,-0.35,-0.55],
      [1.3,0.36,5.09],
      [1.3,0.36,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12254597-amsterdam", "Pand 12254597 (Amsterdam)", "Pand 12254597 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
