import type { GatsbyConfig } from "gatsby"

const config: GatsbyConfig = {
  siteMetadata: {
    title: `Willow Wellness`,
    siteUrl: `https://willow-wellness.netlify.app`,
    description: `Clean Gatsby rebuild.`,
  },
  graphqlTypegen: true,
  plugins: [],
}

export default config
