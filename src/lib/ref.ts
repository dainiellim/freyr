/** Tags a link to one of the other game sites, so it can see the visit came from Zolitaire, and from where. */
export const withRef = (url: string, medium = "header-banner") =>
  `${url}/?ref=zolitaire.io&utm_source=zolitaire.io&utm_medium=${medium}&utm_campaign=more-games`;
