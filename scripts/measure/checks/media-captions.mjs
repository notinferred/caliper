// Media captions: every video that can play sound has a captions track that loads. Also lists the page's media for judging CON-009 to CON-011.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const name = 'media-captions';
export const rules = ['CON-008'];
export const needs = 'browser';

const TRACK_TIMEOUT_MS = 5000;
const MAX_LISTED = 40;

async function inspectMedia({ trackTimeout, maxListed }) {
  window.axe.setup(document);
  const selectorFor = (element) => window.axe.utils.getSelector(element);

  // Over file:// a track file next to the page is refused as cross-origin, so local files are checked from disk instead.
  const loadTrack = (track) => new Promise((resolve) => {
    const src = track.src;
    if (!track.getAttribute('src')) return resolve({ src: '', state: 'error' });
    if (src.startsWith('file:')) return resolve({ src, state: 'file' });
    const finish = (state) => resolve({ src, state });
    if (track.readyState === 2) return finish('loaded');
    if (track.readyState === 3) return finish('error');
    track.addEventListener('load', () => finish('loaded'), { once: true });
    track.addEventListener('error', () => finish('error'), { once: true });
    track.track.mode = 'hidden';
    setTimeout(() => finish(track.readyState === 2 ? 'loaded' : track.readyState === 3 ? 'error' : 'pending'), trackTimeout);
  });

  const videos = [];
  for (const video of [...document.querySelectorAll('video')].slice(0, maxListed)) {
    const silent = (video.muted || video.hasAttribute('muted')) && !video.controls;
    const captionTracks = [...video.querySelectorAll('track')].filter((track) => (track.getAttribute('kind') ?? '').toLowerCase() === 'captions');
    videos.push({
      selector: selectorFor(video),
      silent,
      hasDescriptionsTrack: [...video.querySelectorAll('track')].some((track) => (track.getAttribute('kind') ?? '').toLowerCase() === 'descriptions'),
      captions: silent ? [] : await Promise.all(captionTracks.map(loadTrack)),
    });
  }
  const audios = [...document.querySelectorAll('audio')].slice(0, maxListed).map((audio) => ({ selector: selectorFor(audio), controls: audio.controls }));
  const frames = [...document.querySelectorAll('iframe, embed, object')].slice(0, maxListed)
    .map((frame) => ({ selector: selectorFor(frame), src: (frame.getAttribute('src') ?? frame.getAttribute('data') ?? '').slice(0, 200) }));
  window.axe.teardown();
  return { videos, audios, frames };
}

function localTrackLoads(src) {
  try {
    const file = fileURLToPath(src);
    if (!existsSync(file) || !statSync(file).isFile()) return false;
    return readFileSync(file, 'utf8').replace(/^﻿/, '').startsWith('WEBVTT');
  } catch {
    return false;
  }
}

function resolveLocalTracks(video) {
  return { ...video, captions: video.captions.map((track) => (track.state === 'file' ? { ...track, state: localTrackLoads(track.src) ? 'loaded' : 'error' } : track)) };
}

function videoState(video) {
  const states = video.captions.map((track) => track.state);
  if (states.includes('loaded')) return 'pass';
  if (states.length === 0) return 'unknown';
  if (states.every((state) => state === 'error')) return 'fail';
  return 'unknown';
}

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const media = await page.evaluate(inspectMedia, { trackTimeout: TRACK_TIMEOUT_MS, maxListed: MAX_LISTED });
  media.videos = media.videos.map(resolveLocalTracks);
  const values = { ...media };
  const withSound = media.videos.filter((video) => !video.silent).map((video) => ({ ...video, state: videoState(video) }));

  if (withSound.length === 0) {
    const reason = media.videos.length ? 'every video on the page is muted and offers no controls' : 'the page has no video element';
    return [{ rule: 'CON-008', state: 'n/a', values, reason }];
  }
  const failing = withSound.filter((video) => video.state === 'fail');
  if (failing.length) {
    const evidence = failing.map((video) => ({
      kind: 'measurement',
      value: `captions track did not load: ${video.captions.map((track) => track.src || '(no src)').join(', ')}`,
      threshold: 'a captions track whose file loads',
      selector: video.selector,
      url,
    }));
    return [{ rule: 'CON-008', state: 'fail', values, evidence }];
  }
  const undecided = withSound.filter((video) => video.state === 'unknown');
  if (undecided.length) {
    return [{
      rule: 'CON-008',
      state: 'unknown',
      values,
      reason: `${undecided.length} video(s) have no captions track that loaded (${undecided.map((video) => video.selector).join(', ')}); they may have open captions in the picture or no sound, which a person must confirm`,
    }];
  }
  return [{ rule: 'CON-008', state: 'pass', values }];
}
