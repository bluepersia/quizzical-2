import Btn from "./Btn";

export default function Quiz() {
  const isGameOver = false;

  return (
    <>
      <h1 className="sr-only">Quiz</h1>
      <section className="quest">
        <h2 className="sr-only">Questionnaire</h2>
        <ol className="quest__list">
          <li className="quest__item">
            <h3 className="quest__question">
              How would one say goodbye in Spanish?
            </h3>
            <div className="quest__answers">
              <button className="quest__answer">Adiós</button>
              <button className="quest__answer">Hola</button>
              <button className="quest__answer">Au Revoir</button>
              <button className="quest__answer">Salir</button>
            </div>
          </li>
          <li className="quest__item">
            <h3 className="quest__question">
              Which best selling toy of 1983 caused hysteria, resulting in riots
              breaking in stores?
            </h3>
            <div className="quest__answers">
              <button className="quest__answer">Cabbage Patch Kids</button>
              <button className="quest__answer">Transformers</button>
              <button className="quest__answer">Care Bears</button>
              <button className="quest__answer">Rubik’s Cube</button>
            </div>
          </li>
          <li className="quest__item">
            <h3 className="quest__question">
              What is the hottest planet in our Solar System?
            </h3>
            <div className="quest__answers">
              <button className="quest__answer">Mercury</button>
              <button className="quest__answer">Venus</button>
              <button className="quest__answer">Mars</button>
              <button className="quest__answer">Saturn</button>
            </div>
          </li>
          <li className="quest__item">
            <h3 className="quest__question">
              In which country was the caesar salad invented?
            </h3>
            <div className="quest__answers">
              <button className="quest__answer">Italy</button>
              <button className="quest__answer">Portugal</button>
              <button className="quest__answer">Mexico</button>
              <button className="quest__answer">France</button>
            </div>
          </li>
          <li className="quest__item">
            <h3 className="quest__question">
              How Many Hearts Does An Octopus Have?
            </h3>
            <div className="quest__answers">
              <button className="quest__answer">One</button>
              <button className="quest__answer">Two</button>
              <button className="quest__answer">Three</button>
              <button className="quest__answer">Four</button>
            </div>
          </li>
        </ol>
      </section>
      <section className="status">
        <h2 className="sr-only">Game Status</h2>
        {isGameOver ? (
          <>
            <p className="status__result">You scored 3/5 correct answers</p>
            <Btn>Play again</Btn>
          </>
        ) : (
          <Btn>Check answers</Btn>
        )}
      </section>
    </>
  );
}
