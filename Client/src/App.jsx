import { useState } from "react";

const App = () => {
      const [email, setEmail] = useState("");
      const [password, setPassword] = useState("");

      const handleFormSubmit = (e) => {
            e.preventDefault();
            const email = e.target.email.value;
            const password = e.target.password.value;
            console.log(email, password);
      };

      return (
            <form className="flex flex-col gap-2 p-4" onChange={handleFormSubmit}>
                  <h2 className="text-2xl font-semibold text-gray-500 text-center">Register</h2>
                  <div>
                        <label htmlFor="email">Email</label>
                        <input
                              className="p-2 border border-gray-300 rounded-md"
                              type="email"
                              placeholder="enter email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                        />
                  </div>
                  <div>
                        <label htmlFor="password">Password</label>
                        <input
                              className="p-2 border border-gray-300 rounded-md"
                              type="password"
                              placeholder="enter password"
                              required
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                        />
                  </div>
                  <button type="submit">Submit</button>
            </form>
      );
};
export default App;
