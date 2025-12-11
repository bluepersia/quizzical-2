import Btn from "./Btn";

export default function Intro(props) {
  return (
    <section className="intro">
      <h1 className="intro__title">Quizzical</h1>
      <p className="intro__desc">Some description if needed</p>
      <Btn className="intro__btn" onClick={props.startGame}>
        Start quiz
      </Btn>
    </section>
  );
}
