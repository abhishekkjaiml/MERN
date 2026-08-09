import AddOutlinedIcon from "@mui/icons-material/AddOutlined";

const AllTasks = () => {
  return (
    <div className="my-task-page">
      {/* Header */}
      <header className="my-task-header">
        <div>
          <h1 className="my-task-header-title">All Tasks</h1>

          <p className="my-task-header-subtitle">
            Manage and organize all your tasks
          </p>
        </div>

        <button
          onClick={() => navigate("/add_task")}
          type="button"
          className="add-task-button"
        >
          <AddOutlinedIcon fontSize="small" />
          Add Task
        </button>
      </header>
    </div>
  );
};

export default AllTasks;
