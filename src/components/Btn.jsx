import clsx from "clsx";

export default function Btn(props) {
  const classes = clsx("btn", props.className);
  return (
    <button onClick={props.onClick} className={classes}>
      {props.children}
    </button>
  );
}
