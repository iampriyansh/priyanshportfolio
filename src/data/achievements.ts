export type Achievement = {
  value: number
  suffix: string
  title: string
  detail: string
}

export const achievements: Achievement[] = [
  {
    value: 12,
    suffix: "+",
    title: "Hackathons",
    detail: "Participant in Brewing Codes 4.0, a 24-hour national hackathon.",
  },
  {
    value: 2,
    suffix: "",
    title: "National Semifinalist",
    detail: "Semifinalist at the PW IOI Hackathon and the Build for Bharat National Hackathon.",
  },
  {
    value: 1,
    suffix: "",
    title: "Patent",
    detail: "A filed invention in intelligent product systems.",
  },
  {
    value: 1,
    suffix: "",
    title: "Trademark",
    detail: "A protected brand identity in development.",
  },
  {
    value: 6,
    suffix: "",
    title: "Products Built",
    detail: "From idea to shipped, alone and with teams.",
  },
]

export const intellectualProperty = "Published intellectual property (patent / trademark)."
