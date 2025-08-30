import Navbar from "./components/Navbar";
import "./App.css";
import "tailwindcss";
import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  const [hidden, setHidden] = useState(false);
  const [form, setForm] = useState({});
  const [passwords, setPasswords] = useState([]);
  const handleClick = () => {
    setHidden(!hidden);
  };

  const handleClick2 = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const getPasswords = async () => {
    const pass = await fetch("http://localhost:3000/");
    const passW = await pass.json();
    setPasswords(passW);
  };
  useEffect(() => {
    getPasswords();
  }, []);

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Text Copied");
  };
  const savePassword = async () => {
    // Pehle old passwords uthao
    if (urlExists) {
      toast.success("Please change the URL");
      return;
    }
    if (!form.url || !form.username || !form.password) {
      toast.success("Please fill all fields!");
      return; // stop here
    }
    //post request to api to save password in database
    const res = await fetch("http://localhost:3000/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    })
  

    // Fir wapas localStorage mein save karo
    await getPasswords();
    setForm({
      url: "",
      password: "",
      username: "",
    });
    toast.success("Password Saved");
  };
  const handleDelete = async (id) => {
    console.log("Deleting password with id ", id);
    let c = window.confirm("Are you Sure You want to Delete Password");
    if (c) {
      await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      setPasswords(passwords.filter(item=> item._id !== id))
      toast.success("Password Deleted");
    }
  };
  const handleEdit = async (id) => {
    let a = passwords.findIndex((item) => item._id === id);
    setForm(passwords[a]);
    await fetch("http://localhost:3000/", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setPasswords(passwords.filter((item) => item._id !== id));
  };
  const urlExists = passwords.some(
    (item) => (item.url || "").toLowerCase() === (form.url || "").toLowerCase()
  );
  const deleteAll = async () => {
    let a = window.confirm("Are you Sure you want to Delete Everything");
    if (a) {
      await fetch("http://localhost:3000/all", {
        method: "DELETE",
      });
      await getPasswords();
      toast.success("All Passwords Deleted");
    }
  };
  return (
    <>
      <ToastContainer position="top-right" autoClose={1000} theme="colored" />
      <div className="fixed inset-0 z-[-2] h-screen w-screen rotate-180 transform bg-white bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div>
      <div className="fixed top-0 left-0 w-full z-10">
        <Navbar />
      </div>
      <div className="flex flex-col min-h-screen justify-between">
        <div className="content flex items-center justify-center my-15 flex-col gap-10 pt-20">
          <div className="flex justify-center items-center">
            <div className="heading mx-auto text-center">
              <span className="font-bold text-7xl text-shadow-sm text-shadow-black tracking-wide drop-shadow-lg bg-gradient-to-r from-purple-400 via-pink-400 to-green-300 bg-clip-text text-transparent animate-pulse">
                Pass
                <span className="text-green-300 text-shadow-sm text-shadow-green-400 drop-shadow-md animate-bounce">
                  Mate
                </span>
              </span>
              <h1 className="text-md my-1 text-slate-500 -ml-1 italic tracking-wider">
                Your Very Own Password Buddy
              </h1>
            </div>
            <div className="hidden md:block">
              <img src="/bhoot.gif" alt="" className="" />
            </div>
          </div>
          {/* ...rest of your code remains unchanged... */}
          <div className="w-full flex flex-col justify-center items-center">
            <input
              type="text"
              name="url"
              id="url"
              value={form.url}
              placeholder="Enter Website URL"
              className="peer bg-white border-3 rounded-xl w-1/2 p-1 pl-2 border-purple-900 focus:border-red-500 focus:outline-none "
              onChange={handleClick2}
              aria-invalid={urlExists}
            />
            <p
              className={`${
                urlExists ? "visible text-red-500 font-medium" : "invisible"
              }`}
            >
              This URL already Exists.
            </p>
          </div>
          {/* ...rest of your code remains unchanged... */}
          <div className="manager w-1/2 flex md:flex-row flex-col items-center justify-center gap-4 relative">
            <input
              type="text"
              name="username"
              id="username"
              value={form.username}
              placeholder="Enter Website Username"
              className="bg-white border-3 rounded-xl p-1 pl-2 border-purple-900 w-[160%] focus:border-blue-500 focus:outline-none"
              onChange={handleClick2}
            />
            <input
              type={hidden ? "text" : "password"}
              name="password"
              id="password"
              value={form.password}
              placeholder="Enter Password"
              className="bg-white border-3 rounded-xl p-1 pl-2 border-purple-900 w-3/4 focus:border-green-500 focus:outline-none"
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
                className="w-[30px] h-[30px] absolute md:right-3 hover:cursor-pointer"
                onClick={(e) => {
                  handleClick(e);
                }}
              />
            )}
          </div>
          <div className="flex justify-center items-center">
            <button
              type="button"
              className="bg-purple-900 text-white p-3 font-medium rounded-md hover:cursor-pointer hover:bg-purple-400 shadow-lg shadow-purple-900/30 transition-colors duration-500 "
              onClick={savePassword}
            >
              <lord-icon
                src="https://cdn.lordicon.com/fjvfsqea.json"
                trigger="hover"
                stroke="bold"
                colors="primary:#ffffff,secondary:#ffffff"
                style={{ paddingTop: "2px" }}
              ></lord-icon>
              Save
            </button>
          </div>
          {passwords.length === 0 && (
            <div className="text-red-400 w-1/2 text-center italic opacity-70">
              No Passwords to Show{" "}
            </div>
          )}
          {passwords.length > 0 && (
            <div className="w-full">
              <div className="w-1/2 flex justify-between items-center mx-auto">
                <h1 className="text-center p-3 text-2xl font-bold text-red-400 pl-0">
                  YOUR PASSWORDS
                </h1>
                <button
                  type="button"
                  class="relative inline-flex items-center justify-center p-0.5  me-2 overflow-hidden text-xsm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400"
                  onClick={(e) => deleteAll(e)}
                >
                  <span class="relative px-2 py-1 transition-all ease-in duration-75 bg-black rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                    DELETE ALL
                  </span>
                </button>
              </div>

              <table className="w-1/2 overflow-hidden table-auto  mx-auto rounded-md shadow-lg shadow-purple-950">
                <thead className="bg-purple-900 text-white">
                  <tr className="">
                    <th className="py-2">SITE</th>
                    <th className="py-2">USERNAME</th>
                    <th className="py-2">PASSWORD</th>
                    <th className="py-2">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="bg-purple-300 ">
                  {passwords.map((item, index) => (
                    <tr
                      key={index}
                      className="hover:bg-purple-900 hover:text-white hover:border-2 hover:font-bold transition-all duration-150 ease-out hover:border-red-200 hover:outline-none "
                    >
                      <td className="text-center p-1 ">
                        <a
                          href={
                            item.url.startsWith("http://") ||
                            item.url.startsWith("https://")
                              ? item.url
                              : `https://${item.url}`
                          }
                          className="font-semibold hover:underline hover:underline-offset-4"
                        >
                          {item.url}
                        </a>
                        <div
                          className="inline-block align-middle cursor-pointer"
                          onClick={() => copyText(item.url)}
                        >
                          <lord-icon
                            src="https://cdn.lordicon.com/fjvfsqea.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#ffffff,secondary:#ffffff"
                            style={{
                              width: "20px",
                              height: "20px",
                              paddingTop: "3px",
                              paddingLeft: "10px",
                            }}
                          ></lord-icon>
                        </div>
                      </td>
                      <td className="text-center  p-1 ">
                        <span className="font-medium">{item.username}</span>
                        <div
                          className="inline-block align-middle cursor-pointer"
                          onClick={() => copyText(item.username)}
                        >
                          <lord-icon
                            src="https://cdn.lordicon.com/shcfcebj.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#ffffff,secondary:#ffffff"
                            style={{
                              width: "20px",
                              height: "20px",
                              paddingTop: "3px",
                              paddingLeft: "10px",
                            }}
                          ></lord-icon>
                        </div>
                      </td>
                      <td className="text-center -white p-1 ">
                        <span className="tracking-widest">{item.password}</span>
                        <div
                          className="inline-block align-middle cursor-pointer"
                          onClick={() => copyText(item.username)}
                        >
                          <lord-icon
                            src="https://cdn.lordicon.com/fjvfsqea.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#ffffff,secondary:#ffffff"
                            style={{
                              width: "20px",
                              height: "20px",
                              paddingTop: "3px",
                              paddingLeft: "10px",
                            }}
                          ></lord-icon>
                        </div>
                      </td>
                      <td className="text-center  p-1">
                        <span
                          className="delete cursor-pointer"
                          onClick={() => handleDelete(item._id)}
                        >
                          <lord-icon
                            src="https://cdn.lordicon.com/jzinekkv.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#ffffff,secondary:#ffffff"
                            style={{
                              width: "25px",
                              height: "25px",
                              paddingTop: "3px",
                              paddingLeft: "10px",
                            }}
                          ></lord-icon>
                        </span>
                        <span className="pl-3.5  font-medium text-2xl text-white">
                          |
                        </span>
                        <span
                          className="edit cursor-pointer"
                          onClick={() => handleEdit(item._id)}
                        >
                          <lord-icon
                            src="https://cdn.lordicon.com/exymduqj.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#ffffff,secondary:#ffffff"
                            style={{
                              width: "25px",
                              height: "25px",
                              paddingTop: "4px",
                              paddingLeft: "4px",
                            }}
                          ></lord-icon>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <Footer />
      </div>
    </>
  );
}

export default App;
