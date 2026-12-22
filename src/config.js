// Public values only. Keep the release link empty until the listing is available.
export const site = {
  playURL: "",
  supportEmail: "",
  provider: "",
  addressLines: [],
  reviewed: false,
  lastUpdated: "",
};
export const draft = !(
  site.reviewed &&
  site.supportEmail &&
  site.provider &&
  site.addressLines.length &&
  site.lastUpdated
);
