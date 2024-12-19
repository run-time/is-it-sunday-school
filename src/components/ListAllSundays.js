import { useAppState } from "../state/AppStore";

export default function ListAllSundays() {
  const state = useAppState();

  return (
    <pre>{JSON.stringify(state)}</pre>
  );
}