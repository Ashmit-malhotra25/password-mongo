//1
You wrote:
let passwords = [];
This passwords is NOT state — it’s just a normal variable.
So when you call savePassword, localStorage does get updated, but React doesn’t re-render because this variable is not reactive!

//2
absolute is relative to a parent and doesn’t scroll with the page.
fixed is relative to the viewport and always covers the screen, even on scroll.

//
import Navbar from "./components/Navbar";
import "./App.css";
import "tailwindcss";
import { useEffect, useState } from "react";
function App() {
  const [hidden, setHidden] = useState(false);
  const [form, setForm] = useState({});
  const [passwords,setPasswords] = useState([])
  const handleClick = (e) => {
    setHidden(!hidden);
  };
  
  const handleClick2 = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  
  useEffect(() => {
   const pass = JSON.parse(localStorage.getItem("passwords")) || [];
   setPasswords(pass);
  }, [])
  
  const savePassword = (e) => {
    // Pehle old passwords uthao
    if (!form.url || !form.username || !form.password) {
      alert("Please fill all fields!");
      return; // stop here
    }
   let storedPass = JSON.parse(localStorage.getItem("passwords")) || [];

    // Naya password object banao
    storedPass.push(form);

    // Fir wapas localStorage mein save karo
    localStorage.setItem("passwords", JSON.stringify(storedPass));
    setPasswords(storedPass);

  };
  return (
    <>
      <div className="fixed inset-0 z-[-2] h-screen w-screen rotate-180 transform bg-white bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div>
      <div className="fixed top-0 left-0 w-full z-10">
        <Navbar />
      </div>
      <div className="content flex items-center justify-center my-15 flex-col gap-10 pt-20">
        <div className="heading">
          <span className="font-bold text-5xl">
            Pass<span className="text-green-300">Mate</span>
          </span>
          <h1 className="text-md my-1 text-slate-500 -ml-1">
            Your Very Own Password Buddy
          </h1>
        </div>
        <input
          type="text"
          name="url"
          id="url"
          value={form.url}
          placeholder="Enter Website URL"
          className="bg-white border-3 rounded-xl w-1/2 p-1 pl-2 border-purple-900"
          onChange={handleClick2}
        />
        <div className="manager w-1/2 flex  items-center justify-center gap-4 relative">
          <input
            type="text"
            name="username"
            id="username"
            value={form.username}
            placeholder="Enter Website Username"
            className="bg-white border-3 rounded-xl p-1 pl-2 border-purple-900 w-[160%] "
            onChange={handleClick2}
          />
          <input
            type={hidden ? "text" : "password"}
            name="password"
            id="password"
            value={form.password}
            placeholder="Enter Password"
            className="bg-white border-3 rounded-xl p-1 pl-2 border-purple-900 w-3/4 "
            onChange={handleClick2}
          />
          {hidden && (
            <img
              src="/eyecross.png"
              alt=""
              className="w-[30px] h-[30px] absolute right-3 hover:cursor-pointer"
              onClick={(e) => {
                handleClick(e);
              }}
            />
          )}
          {!hidden && (
            <img
              src="/eye.png"
              alt=""
              className="w-[30px] h-[30px] absolute right-3 hover:cursor-pointer"
              onClick={(e) => {
                handleClick(e);
              }}
            />
          )}
        </div>
        <div>
          <button
            type="button"
            className="bg-purple-900 text-white p-3 font-medium rounded-full hover:cursor-pointer"
            onClick={savePassword}
          >
            Add Password
          </button>
        </div>
        <div className="w-full">
          <h1 className="text-center p-3 text-xl font-medium ">
            Your Passwords
          </h1>
          {passwords.length ===0 &&
          <div className="bg-red-400">No Passwords to Show </div>}
          <div className="bg-purple-900 h-1/2 w-3/4 text-white font-medium mx-auto flex justify-around p-2 border-2 border-purple-300 rounded-2xl">
            <span>Site</span>
            <span>Username</span>
            <span>Password</span>
          </div>
          {passwords.length > 0 &&
            passwords.map((item, index) => (
              <div className="w-full" key={index}>
                {/* <h1 className="text-center">Your Passwords</h1> */}
                <div className="bg-purple-300 h-1/2 w-3/4 text-white font-medium mx-auto flex justify-around p-2 border-2 border-purple-300 rounded-2xl my-2">
                  <span className="">{item.url}</span>
                  <span>{item.username}</span>
                  <span>{item.password}</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}

export default App;
