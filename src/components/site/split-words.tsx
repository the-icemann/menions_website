import { Fragment } from "react"

/** Wraps each word in a clip mask so a heading can rise in word by word. */
export function SplitWords({ text, className, highlight }: { text: string; className?: string; highlight?: string[] }) {
  return (
    <>
      {text.split(" ").map((word, i) => {
        const hot = highlight?.includes(word.replace(/[.,!?]/g, ""))
        return (
          <Fragment key={i}>
            <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <span data-word className={`inline-block ${hot ? "text-silver" : ""} ${className ?? ""}`}>
                {word}
              </span>
            </span>{" "}
          </Fragment>
        )
      })}
    </>
  )
}
