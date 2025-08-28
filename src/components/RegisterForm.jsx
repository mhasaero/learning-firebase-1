import { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { app } from "../../firebaseConfig";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    if (id === "email") {
      setEmail(value);
    }
    if (id === "password") {
      setPassword(value);
    }
  };

  const handleSubmit = () => {
    const auth = getAuth(app);
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        console.log(user);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // ..
      });
    console.log(email, password);
  };

  return (
    <form
      id="register"
      className="w-96 flex flex-col justify-center gap-4 border-2 border-black mx-auto mt-30 p-4"
    >
      <h2>REGISTER</h2>
      <div className="flex justify-center gap-4">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          placeholder="email"
          id="email"
          value={email}
          onChange={(e) => handleChange(e)}
        />
      </div>
      <div className="flex justify-center gap-4">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          placeholder="password"
          id="password"
          value={password}
          onChange={(e) => handleChange(e)}
        />
      </div>

      <button
        type="button"
        className="border-2 border-black cursor-pointer"
        onClick={() => handleSubmit()}
      >
        Submit
      </button>
    </form>
  );
}
