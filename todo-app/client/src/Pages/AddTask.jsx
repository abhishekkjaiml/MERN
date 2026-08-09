import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddTask = () => {
  const navigte = useNavigate();

  const [addTaskData, setAddTaskData] = useState();

  const handleTitleChange = (e) => {
    setAddTaskData({
      ...addTaskData,
      title: e.target.value,
    });
  };

  const handleDescriptionChange = (e) => {
    setAddTaskData({
      ...addTaskData,
      description: e.target.value,
    });
  };

  const handleAddTaskBtn = async () => {
    let result = await fetch("http://localhost:5000/add-task", {
      method: "post",
      body: JSON.stringify(addTaskData),
      headers: {
        "content-type": "application/json",
      },
    });

    result = await result.json();

    if (result) {
      navigte("/my_task");
      console.log("new task added");
    }
  };

  return (
    <div className="add-task-page">

      {/* Main Container */}
      <div className="add-task-container">

        {/* Header */}
        <div className="add-task-header">

          <h1 className="add-task-title">
            Add New Task
          </h1>

          <p className="add-task-subtitle">
            Create a new task and keep your work organized.
          </p>

        </div>


        {/* Title & Description */}
        <div className="add-task-main-fields">

          <div>

            <label className="form-label">
              Task Title
            </label>

            <input
              onChange={handleTitleChange}
              className="form-input"
              type="text"
              placeholder="Enter task title"
            />

          </div>


          <div>

            <label className="form-label">
              Description
            </label>

            <textarea
              onChange={handleDescriptionChange}
              className="form-textarea"
              placeholder="Enter task description"
            />

          </div>

        </div>


        {/* Label & Priority */}
        <div className="task-options">

          <div>

            <label className="option-label">
              Label
            </label>

            <input
              type="text"
              placeholder="Select label"
              className="option-input"
            />

          </div>


          <div>

            <label className="option-label">
              Priority
            </label>

            <input
              type="text"
              placeholder="Select priority"
              className="option-input"
            />

          </div>

        </div>


        {/* Due Date */}
        <div className="due-date-section">

          <label className="option-label">
            Due Date (Optional)
          </label>

          <input
            type="text"
            placeholder="May-10-2026"
            className="option-input"
          />

        </div>


        {/* Buttons */}
        <div className="add-task-actions">

          <button
            onClick={() => navigte("/my_task")}
            className="cancel-button"
          >
            Cancel
          </button>


          <button
            onClick={handleAddTaskBtn}
            className="add-task-button"
          >
            Add Task
          </button>

        </div>

      </div>

    </div>
  );
};

export default AddTask;