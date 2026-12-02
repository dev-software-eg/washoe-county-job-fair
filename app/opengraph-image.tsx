import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Save the date: Washoe County No-Cost Career Fair, Northern Nevada's largest, coming spring 2027. Date and venue announced soon.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BRAND = {
  yellow: "#fcd52b",
  blue: "#0476a8",
  dark: "#033b4c",
  light: "#f1f6f8",
};

const root = process.cwd();
const font = (file: string) => readFile(join(root, "assets/fonts", file));
const png = async (file: string) =>
  `data:image/png;base64,${await readFile(join(root, "public/logos", file), "base64")}`;

const [
  robotoRegular,
  robotoBold,
  slabRegular,
  slabBold,
  slabExtraBold,
  sealSrc,
  partnershipSrc,
  employNvSrc,
] = await Promise.all([
  font("Roboto-Regular.ttf"),
  font("Roboto-Bold.ttf"),
  font("RobotoSlab-Regular.ttf"),
  font("RobotoSlab-Bold.ttf"),
  font("RobotoSlab-ExtraBold.ttf"),
  png("wc-seal.png"),
  png("in-partnership-with.png"),
  png("employnv-single.png"),
]);

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: BRAND.blue,
          fontFamily: "Roboto",
        }}
      >
        {/* Banner */}
        <div
          style={{
            height: 84,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: BRAND.yellow,
            color: BRAND.dark,
            fontFamily: "Roboto Slab",
            fontWeight: 800,
            fontSize: 46,
            textTransform: "uppercase",
          }}
        >
          Save the date: Spring 2027!
        </div>

        {/* Main */}
        <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 330,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img src={sealSrc} width={220} height={220} alt="" />
            <img
              src={partnershipSrc}
              width={135}
              height={14}
              alt=""
              style={{ marginTop: 30 }}
            />
            <img
              src={employNvSrc}
              width={162}
              height={80}
              alt=""
              style={{ marginTop: 6 }}
            />
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              paddingRight: 50,
              color: "white",
            }}
          >
            <div
              style={{
                display: "flex",
                fontFamily: "Roboto Slab",
                fontWeight: 700,
                fontSize: 36,
              }}
            >
              Washoe County Job Fair
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Roboto Slab",
                fontWeight: 400,
                fontSize: 36,
                marginTop: 2,
              }}
            >
              Northern Nevada’s Largest
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 18,
                padding: "12px 30px",
                backgroundColor: BRAND.dark,
                fontFamily: "Roboto Slab",
                fontWeight: 700,
                fontSize: 64,
              }}
            >
              <span style={{ color: BRAND.yellow, textDecoration: "underline" }}>
                NO
              </span>
              <span style={{ color: BRAND.yellow }}>-COST&nbsp;</span>
              <span style={{ color: "white" }}>CAREER FAIR</span>
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 26,
                color: BRAND.yellow,
                fontSize: 32,
              }}
            >
              <span style={{ fontWeight: 700 }}>COMING SPRING 2027</span>
              <span style={{ fontWeight: 400 }}>
                &nbsp;| Date &amp; venue announced soon
              </span>
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 14,
                color: BRAND.light,
                fontSize: 26,
              }}
            >
              Last fall: 90+ employers &amp; 3,600+ job openings. Even more
              this spring!
            </div>
          </div>
        </div>

        {/* Footer strip */}
        <div
          style={{
            height: 70,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: BRAND.dark,
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "white" }}>
            Your next chapter starts this spring
          </span>
          <span style={{ color: BRAND.yellow }}>
            &nbsp;&nbsp;•&nbsp;&nbsp;WashoeCountyJobFair.org
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Roboto", data: robotoRegular, weight: 400, style: "normal" },
        { name: "Roboto", data: robotoBold, weight: 700, style: "normal" },
        { name: "Roboto Slab", data: slabRegular, weight: 400, style: "normal" },
        { name: "Roboto Slab", data: slabBold, weight: 700, style: "normal" },
        {
          name: "Roboto Slab",
          data: slabExtraBold,
          weight: 800,
          style: "normal",
        },
      ],
    },
  );
}
