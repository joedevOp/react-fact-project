import logoPng from "./assets/react.svg";
import "./App.css";

function App(){

  return (
    <main>
         <img src={logoPng} alt="logo"/>

         <h1> Fun facts about React </h1>

        <ul>
          <li>Was first released in 2013</li>
          <li>Was originally created by Joh Walke</li>
          <li>Has well over 100k stars on GitHub</li>
          <li>Is mainained by meat</li>
          <li>Powers thousands of enterprise apps, including mobile Apps</li>
        </ul>

    </main>

  );


}

export default App;
