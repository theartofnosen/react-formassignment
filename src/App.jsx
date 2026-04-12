import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="form-box">
        <h2>Register</h2>
        <div className="inputs">
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="E-mail" />
          <input type="text" placeholder="Phone" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />
        </div>
        <button>Register</button>
        <button className="sign-btn">Have an account? Sign in </button>
      </div>
    </div>
  );
}

export default App;
