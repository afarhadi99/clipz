// Clipz catalog: plans, credit packs, feature flags, tracks, featured collection, videos.
export const plans = [{"id":"free","label":"Free","cents":0,"features":["Unlimited clips","Basic effects","Standard upload"]},{"id":"plus","label":"Creator","cents":900,"features":["Creator fund access","HD uploads","Pro effects"]},{"id":"studio","label":"Studio","cents":1900,"features":["Everything in Creator","4K uploads","Priority review"]}];

export const creditPacks = [{"id":"credits25","credits":25,"cents":300},{"id":"credits100","credits":100,"cents":900},{"id":"credits250","credits":250,"cents":1900}];

export const features = [{"id":"offlineMode","name":"Data saver","description":"Reduce data use on cellular.","plan":"plus"},{"id":"highResolution","name":"HD uploads","description":"Upload clips in high definition.","plan":"studio"}];

const T = [
  { id: 'afterglow', title: "Trendsetter", artist: "DJ Halcyon", album: "Sounds", length: 52, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: "Glow Up", artist: "PRISM", album: "Sounds", length: 55, credits: 0, artwork: 'night' },
  { id: 'glass-horizon', title: "Night Shift", artist: "sub_low", album: "After Hours", length: 57, credits: 0, artwork: 'ridge' },
  { id: 't04', title: "Trendsetter (Slowed)", artist: "DJ Halcyon", album: "Sounds", length: 48, credits: 0, artwork: 'lake' },
  { id: 't05', title: "Glow Up (Live)", artist: "PRISM", album: "Sounds", length: 50, credits: 0, artwork: 'shore' },
  { id: 't06', title: "Night Shift (Remix)", artist: "sub_low", album: "After Hours", length: 46, credits: 0, artwork: 'banner' },
  { id: 't07', title: 'After Hours', artist: "DJ Halcyon", album: "Sounds", length: 53, credits: 0, artwork: 'dawn' },
  { id: 't08', title: 'Late Nights', artist: "PRISM", album: "Sounds", length: 49, credits: 0, artwork: 'night' },
  { id: 't09', title: 'Daydream', artist: "sub_low", album: "After Hours", length: 51, credits: 0, artwork: 'ridge' },
  { id: 't10', title: 'Slow Motion', artist: "DJ Halcyon", album: "Sounds", length: 47, credits: 0, artwork: 'lake' },
  { id: 'p1', title: "Glow Up — Extended", artist: "PRISM", album: "Sounds", length: 62, credits: 10, artwork: 'shore' },
  { id: 'p2', title: "Night Shift — Deluxe Mix", artist: "sub_low", album: "After Hours", length: 58, credits: 10, artwork: 'ridge' }
];

export const tracks = T;

export const videos = [{"id":"v1","title":"neon rain walk (one take)","creator":"neonnico","likes":245300,"desc":"sandwich bag > rain cover","poster":"vid-0","src":"v1.mp4"},{"id":"v2","title":"Glow Up - full routine","creator":"dancedre","likes":89201,"desc":"slow it to 0.5x and learn it","poster":"vid-1","src":"v2.mp4"},{"id":"v3","title":"$12 vs $120 tripod","creator":"techtofu","likes":61450,"desc":"the plot twist","poster":"vid-2","src":"v3.mp4"},{"id":"v4","title":"one-pan garlic noodles","creator":"chefquick","likes":41288,"desc":"6 minutes, 0 leftovers","poster":"vid-3","src":"v4.mp4"},{"id":"v5","title":"chrome sunset - take 19","creator":"lensluna","likes":128940,"desc":"23 takes, 1 keeper","poster":"vid-0","src":"v5.mp4"}];

export const collection = [
  { id: 'lake', title: "neon sign dive", place: "Trending sound", alt: "A neon sign at night" },
  { id: 'shore', title: "city lights walk", place: "Trending sound", alt: "City lights blurred at night" },
  { id: 'ridge', title: "chrome sunset", place: "Trending sound", alt: "A sunset over chrome buildings" }
];

export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}
