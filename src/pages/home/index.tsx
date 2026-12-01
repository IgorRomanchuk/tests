import { useEffect, useState } from "react";

const HomePage = () => {
  const [data, setData] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [value, setValue] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setData(true);
    }, 100);
    return () => {
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <h1 data-testid="home-page">Home page</h1>
      <h2>Hello World</h2>
      {data && <div style={{ color: "red" }}>data</div>}
      <button
        data-testid="toggle-button"
        onClick={() => setToggle((prev) => !prev)}
      >
        Click
      </button>
      {toggle && <div data-testid="toggle-elem">toggle</div>}
      <h1 data-testid="input-value">{value}</h1>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type="text"
        data-testid="input-elem"
      />
      <div>Check playwright heading</div>
    </>
  );
};

export default HomePage;
