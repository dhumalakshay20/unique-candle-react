import { Fragment } from "react";

// text with \n shown as line breaks
export default function Lines({ text }) {
  return text.split("\n").map((line, i) => <Fragment key={i}>{i > 0 && <br />}{line}</Fragment>);
}
