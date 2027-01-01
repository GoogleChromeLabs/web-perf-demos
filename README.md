# Web Performance Demos

Small, focused demos of web performance techniques and browser APIs, covering
Core Web Vitals, speculative loading, the back/forward cache, and HTML streaming.

Most demos are hosted on [chrome.dev](https://chrome.dev/), and all of them can be
[run locally](#running-locally).

## Demos

| Demo | What it shows | Live |
| --- | --- | --- |
| [`bfcache-no-store`](bfcache-no-store) | Back/forward cache behavior for pages served with `Cache-Control: no-store` | [Open](https://chrome.dev/f/bfcache_no_store/) |
| [`cls-demos`](cls-demos) | Pages with and without Cumulative Layout Shift (CLS) | [Some CLS](https://chrome.dev/cls-demos/some-cls.html), [no CLS](https://chrome.dev/cls-demos/log-no-cls.html) |
| [`event-logger`](event-logger) | A log of the events that fire on a page as you interact with it and navigate away | [Open](https://chrome.dev/event-logger/) |
| [`horizontal-lazy-loading`](horizontal-lazy-loading) | When lazy-loaded images load in a horizontal scroller | [Open](https://chrome.dev/horizontal-lazy-loading/) |
| [`inp-demo`](inp-demo) | Interaction to Next Paint (INP), measured live | [Open](https://chrome.dev/inp-demo/) |
| [`patching-demos`](patching-demos) | Out-of-order HTML streaming with `<template for>` patches | Local only |
| [`prerender-demos`](prerender-demos) | Prefetch and prerender variations using speculation rules | [Open](https://chrome.dev/prerender-demos/) |
| [`prerender-stats-demo-local-storage`](prerender-stats-demo-local-storage) | Prerender statistics tracked in local storage | [Open](https://chrome.dev/prerender-stats-demo-local-storage/) |
| [`speculative-loading`](speculative-loading) | Speculation rules on a small multi-page site | [Open](https://chrome.dev/speculative-loading/) |

### Learn Performance

These demos accompany the [Learn Performance](https://web.dev/learn/performance)
course on web.dev.

| Demo | Course module | Live |
| --- | --- | --- |
| [HTTP caching](learn-performance-demos/learn-performance-caching) | [Read](https://web.dev/learn/performance/general-html-performance) | [Open](https://chrome.dev/f/learn_performance_caching/) |
| [CSS loading](learn-performance-demos/learn-performance-css) | [Read](https://web.dev/learn/performance/optimize-resource-loading) | [Open](https://chrome.dev/f/learn_performance_css/) |
| [Lazy-loading iframes](learn-performance-demos/learn-performance-defer-iframes) | [Read](https://web.dev/learn/performance/lazy-load-images-and-iframe-elements) | [Open](https://chrome.dev/f/learn_performance_defer_iframes/) |
| [Lazy-loading images](learn-performance-demos/learn-performance-defer-images) | [Read](https://web.dev/learn/performance/lazy-load-images-and-iframe-elements) | [Open](https://chrome.dev/f/learn_performance_defer_images/) |
| [JavaScript code splitting](learn-performance-demos/learn-performance-dynamic-import) | [Read](https://web.dev/learn/performance/code-split-javascript) | [Open](https://chrome.dev/f/learn_performance_dynamic_import/) |
| [Reading image metadata with and without a web worker](learn-performance-demos/learn-performance-exif-worker) | – | [With worker](https://chrome.dev/learn_performance_exif_worker/with-worker.html), [without](https://chrome.dev/learn_performance_exif_worker/without-worker.html) |
| [Web fonts](learn-performance-demos/learn-performance-fonts) | [Read](https://web.dev/learn/performance/optimize-web-fonts) | [Open](https://chrome.dev/f/learn_performance_fonts/) |
| [Image performance](learn-performance-demos/learn-performance-images) | [Read](https://web.dev/learn/performance/image-performance) | [Open](https://chrome.dev/f/learn_performance_images/) |
| [JavaScript loading](learn-performance-demos/learn-performance-javascript) | [Read](https://web.dev/learn/performance/optimize-resource-loading) | [Open](https://chrome.dev/f/learn_performance_javascript/) |
| [Prefetching and prerendering](learn-performance-demos/learn-performance-prefetch-and-prerender) | [Read](https://web.dev/learn/performance/prefetching-prerendering-precaching) | [Open](https://chrome.dev/f/learn_performance_prefetch_and_prerender/) |
| [React `useTransition`](learn-performance-demos/learn-performance-react-use-transition) | – | Local only |
| [Resource hints](learn-performance-demos/learn-performance-resource-hints) | [Read](https://web.dev/learn/performance/resource-hints) | [Open](https://chrome.dev/f/learn_performance_resource_hints/) |
| [Scheduling non-critical work](learn-performance-demos/learn-performance-scheduling) | – | [Open](https://chrome.dev/f/learn_performance_scheduling/) |
| [Video performance](learn-performance-demos/learn-performance-video) | [Read](https://web.dev/learn/performance/video-performance) | [Open](https://chrome.dev/f/learn_performance_video/) |

## Running locally

You need [Node.js](https://nodejs.org/) 22 or later and npm. Each demo is
self-contained, so there is nothing to install at the repository root.

```sh
git clone https://github.com/GoogleChromeLabs/web-perf-demos.git
cd web-perf-demos
```

Run each of the following commands from the repository root.

### Static demos

This covers `cls-demos`, `event-logger`, `horizontal-lazy-loading`,
`prerender-demos`, `prerender-stats-demo-local-storage`, `speculative-loading`,
and `learn-performance-exif-worker`:

```sh
npx http-server . -p 8080
```

Then open a demo by its path, such as <http://localhost:8080/prerender-demos/>.

### INP demo

```sh
cd inp-demo
npm ci
npm start
```

Open <http://localhost:4000/>.

### Back/forward cache demo

```sh
cd bfcache-no-store
node local-server.js
```

Open <http://localhost:8080/>.

### Patching demos

These servers have no dependencies:

```sh
node patching-demos/css-wrapped-demo.js
```

| Server | Default URL |
| --- | --- |
| `counter.js` | <http://localhost:8080/> |
| `css-wrapped-demo.js` | <http://localhost:3000/> |
| `grandfather-clock.js` | <http://localhost:8080/> |
| `photo-album-server.js` | <http://localhost:3000/> |

These demos use experimental HTML features, so they may not work in every browser.

### Learn Performance demos

Most of these are Cloud Functions, which you can run with the
[Functions Framework](https://github.com/GoogleCloudPlatform/functions-framework-nodejs).
The target is the directory name with underscores instead of hyphens:

```sh
cd learn-performance-demos/learn-performance-caching
npm ci
npx @google-cloud/functions-framework --source=server.js --target=learn_performance_caching
```

Open <http://localhost:8080/>.

The React demo uses Vite instead and runs at <http://localhost:3000/>:

```sh
cd learn-performance-demos/learn-performance-react-use-transition
npm ci
npm start
```

## Deployment

Deploying requires the [Google Cloud CLI](https://cloud.google.com/sdk/docs/install)
and permission to deploy to chrome.dev. From the directory of the demo you want to
deploy:

```sh
npm run deploy
```

Static demos sync to a Cloud Storage bucket. This also deletes any remote files that
don't exist locally, so deploy from a clean, up-to-date checkout. Other demos deploy
as Cloud Functions and need `npm run permission` after their first deployment to make
them public.

`patching-demos` and `learn-performance-react-use-transition` have no deploy script.

## Contributing

Contributions are welcome. Read the [contributing guide](CONTRIBUTING) first, which
covers the Contributor License Agreement and code review process. To report a
problem, [open an issue](https://github.com/GoogleChromeLabs/web-perf-demos/issues).

## License

Licensed under the [Apache License 2.0](LICENSE).
