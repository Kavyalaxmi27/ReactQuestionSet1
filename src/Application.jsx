import { useState } from "react";

function Application() {
  const [dataform, setDataForm] = useState([
    {
      day: "",
      startingTime: "",
      endingTime: "",
    },
  ]);

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updatedata = [...dataform];
    updatedata[index][name] = value;
    console.log(updatedata);
    setDataForm(updatedata);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    setDataForm([...dataform, { day: "", startingTime: "", endingTime: "" }]);
  };

  const handleclear = (e) => {
    e.preventDefault();
    setDataForm([{ day: "", startingTime: "", endingTime: "" }]);
  };

  return (
    <div>
      <form>
        {dataform.map((field, index) => (
          <div key={index}>
            <input
              type="text"
              name="day"
              placeholder="day"
              value={field.day}
              onChange={(e) => handleChange(index, e)}
            />
            <input
              type="text"
              name="startingTime"
              placeholder="Starting Time"
              value={field.startingTime}
              onChange={(e) => handleChange(index, e)}
            />
            <input
              type="text"
              name="endingTime"
              placeholder="ending Time"
              value={field.endingTime}
              onChange={(e) => handleChange(index, e)}
            />
            <button onClick={handleAdd} type="button">
              Add New
            </button>
          </div>
        ))}
        <div>
          <button onClick={handleclear} type="button">
            {" "}
            Clear All
          </button>
        </div>
      </form>
    </div>
  );
}
export default Application;
