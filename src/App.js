import Register from "./components/Register";
import Login from "./components/Login";
import Products from "./components/Products";
import ipConfig from "./ipConfig.json";
import { Route, Switch } from "react-router-dom";

export const config = {
  endpoint: ipConfig.backendEndpoint,
};

function App() {
  return (
    <Switch>
      <Route exact path="/" component={Products} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
    </Switch>
  );
}

export default App;
