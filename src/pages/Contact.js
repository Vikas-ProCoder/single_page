import { useAppContext } from "../context/AppContext";

function Contact() {
  const { setUser } = useAppContext();

  return (
    <div>
      <h2>Contact Us</h2>
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setUser(e.target.value)}
      />
    </div>
  );
}

export default Contact;
