import { useAppContext } from "../context/AppContext";

function Home() {
  const { user } = useAppContext();
  return <h2>Welcome to the Home Page, {user}!</h2>;
}

export default Home;
