import mene from "./Me"
import * as sve from "./Arteon"


function App() {
  return (
    <div>
      <p>{mene.firstname}</p>
      <p>{mene.lastname}</p>
      <p>{sve.godina}</p>
      <p>{sve.konja}</p>
      <p>{sve.oprema}</p>
    </div>
  );
}

export default App;
