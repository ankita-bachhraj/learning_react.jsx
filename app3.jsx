


import { useState } from "react";

const App = () => {

  const [iname, setname] = useState({
    name: "",
    class: "",
    rollno: "",
    sub: "",
    fees: "",
    city: "",
    pin: ""
  });

  const handle = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setname(values => ({
      ...values,
      [name]: value
    }));

    console.log(name, value);
  };

  return (
    <>
      Enter name:
      <input type="text" name="name" onChange={handle} />

      Enter class:
      <input type="text" name="class" onChange={handle} />

      Enter rollno:
      <input type="text" name="rollno" onChange={handle} />

      Enter sub:
      <input type="text" name="sub" onChange={handle} />

      Enter fees:
      <input type="text" name="fees" onChange={handle} />

      Enter city:
      <input type="text" name="city" onChange={handle} />

      Enter pin:
      <input type="text" name="pin" onChange={handle} />

      <h3>Student Data:</h3>
      <pre>{JSON.stringify(iname, null, 2)}</pre>
    </>
  );
};

export default App;