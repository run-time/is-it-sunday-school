import { useAppState } from "../state/AppStore";

export default function AppComponent() {
  const state = useAppState();
  console.log(state);

  return (
    <pre>show the state in curly braces</pre>
  );
}