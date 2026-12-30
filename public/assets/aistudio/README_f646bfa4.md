# Wind meadow

Copy grassland.js and field.webp to the same directory on your site. Load the script once as a classic script. No build or dependencies required.

```html
<script defer src="/assets/grassland.js"></script>
<footer class="meadow-footer">
  <wind-meadow></wind-meadow>
  <div class="content">Your footer content</div>
</footer>
<style>
.meadow-footer {position:relative; isolation:isolate; min-height:clamp(240px,30vw,450px); background:#183743}
.meadow-footer .content {position:relative; color:white; padding:3rem; background:linear-gradient(#071d30b3,transparent)}
</style>
```

The element follows the operating system by default. For an existing website toggle set the theme attribute on wind-meadow to light or dark on each change. Remove the attribute to resume automatic switching. The paused attribute stops motion. Reduced motion, hidden tabs and offscreen elements pause automatically.

The included texture is a title-free crop from the supplied recording. Use it on a public site only if you have the rights to that artwork. Keep the image on the same origin so the night palette can read the canvas. The demo controls in index.html are separate from the component. Open the standalone preview offline or serve this folder with a local HTTP server.
