import type { Metadata } from "next"

const TITLE = "Entropy Collapse and Top-p Sampling"
const DESCRIPTION =
  "A live policy-gradient simulation: penalize one rare token and watch the whole softmax distribution sharpen, then turn on top-p and watch the collapse stop. With the derivation it runs."
const URL = "https://tripl3.dev/entropy-collapse"

export const metadata: Metadata = {
  title: `${TITLE} | Triple Tres`,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "article",
    images: [{ url: "https://tripl3.dev/entropy-collapse-og.png", width: 1200, height: 630, alt: "Entropy falling to 0.467 bits after 60 penalized steps" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["https://tripl3.dev/entropy-collapse-og.png"] },
}

// Full-viewport frame, like /cv: the demo is a standalone page with its own styles. It links back
// to the site itself, so the frame does not trap the visitor.
export default function EntropyCollapsePage() {
  return (
    <iframe
      src="/demos/entropy-collapse/"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        border: "none",
        zIndex: 9999,
      }}
      title={TITLE}
    />
  )
}
