// Pand 12172059 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012172059",
  origin: [120580.02,488144.25],
  groundHeight: 43.496,
  groundSamplePoints: [[2.536,0.578],[2.761,-0.406],[2.311,1.561],[3.56,0.812]],
  groundNapM: 0.506,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120575,488139,120585,488150&WIDTH=20&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.77,2.245,2.384],
      [-1.665,1.685,2.384],
      [1.67,-1.69,2.384],
      [1.67,-1.69,-0.55],
      [-1.665,1.685,-0.55],
      [0.77,2.245,-0.55],
      [-0.765,-2.25,2.384],
      [-0.765,-2.25,-0.55],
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
await building.save("pand-12172059-amsterdam", "Pand 12172059 (Amsterdam)", "Pand 12172059 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
