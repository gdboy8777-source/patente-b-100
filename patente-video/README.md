# patente-video (Remotion)

৯টি deterministic 3D ক্লিপ (`Math.random` সিডেড, সময় = frame). দৃশ্য আসে `../patente/src/three/sim3d.ts` (`SimScene.renderAt`) থেকে।

```bash
npm ci
npx remotion render src/index.ts S3-Stop out/S3-Stop.mp4   # একটা একটা করে
npm run render:all                                            # for-লুপে একটার পর একটা
```
GitHub-এ রেন্ডার: Actions → "Render 3D videos (Remotion)".
