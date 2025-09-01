import { useState } from "react";
import "./Form.css";

function Form() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    age: "",
  });
  const [submittedData, setSubmittedData] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((preval) => ({
      ...preval,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.firstname && formData.lastname && formData.age) {
      setSubmittedData((pre) => [...pre, formData]);
      setFormData({
        firstname: "",
        lastname: "",
        age: "",
      });
    }
  };

  const handleRemove = (indexToBeRemoved) => {
    setSubmittedData((prelist) =>
      prelist.filter((_, index) => index !== indexToBeRemoved)
    );
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>FirstName: </label>
        <input
          type="text"
          value={formData.firstname}
          name="firstname"
          onChange={handleChange}
        />
        <br />
        <label>LastName:</label>
        <input
          type="text"
          value={formData.lastname}
          name="lastname"
          onChange={handleChange}
        />
        <br />
        <label>Age:</label>
        <input
          type="text"
          value={formData.age}
          name="age"
          onChange={handleChange}
        />
        <br />
        <button type="submit">Submit</button>
      </form>
      {submittedData.length > 0 && (
        <div className="displaydata">
          <h3>Form Data</h3>
          <ul>
            {submittedData.map((data, index) => (
              <li
                key={index}
                className="list"
                onClick={() => handleRemove(index)}
              >
                {data.lastname}
                {data.firstname}({data.age})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
export default Form;
