import { existsSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const numbers = ["01","02","03","05","06","07","08","09","10","11","12","13","14","15","16","17","18"];
const root = process.cwd();
const media = join(root, "public", "media");
for (const folder of ["previews", "posters", "optimized"]) mkdirSync(join(media, folder), { recursive: true });
if (spawnSync("ffmpeg", ["-version"], { stdio: "ignore" }).status !== 0) {
  console.error("FFmpeg was not found. Install FFmpeg, then run: npm run optimize-videos");
  process.exit(1);
}
for (const number of numbers) {
  const input = join(media, "originals", `project-${number}.mp4`);
  if (!existsSync(input)) { console.warn(`Missing ${input}; skipped.`); continue; }
  const scale = "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))'";
  const previewScale = "scale='if(gt(iw,ih),min(720,iw),-2)':'if(gt(iw,ih),-2,min(720,ih))'";
  const jobs = [
    ["-y","-ss","1","-i",input,"-t","7","-an","-vf",previewScale,"-c:v","libx264","-crf","27","-preset","medium","-pix_fmt","yuv420p","-movflags","+faststart",join(media,"previews",`project-${number}.mp4`)],
    ["-y","-ss","2","-i",input,"-frames:v","1","-vf",previewScale,"-quality","82",join(media,"posters",`project-${number}.webp`)],
    ["-y","-i",input,"-vf",scale,"-c:v","libx264","-crf","23","-preset","medium","-c:a","aac","-b:a","128k","-movflags","+faststart",join(media,"optimized",`project-${number}.mp4`)],
  ];
  for (const args of jobs) { const result = spawnSync("ffmpeg", args, { stdio: "inherit" }); if (result.status !== 0) process.exit(result.status ?? 1); }
}
