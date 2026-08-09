import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import ArrowUpwardOutlinedIcon from "@mui/icons-material/ArrowUpwardOutlined";

const MyTask = () => {
  const navigate = useNavigate();

  const [addTaskData, setAddTaskData] = useState([]);
  const [showMenu, setShowMenu] = useState(null);

  useEffect(() => {
    getListData();
  }, []);

  const getListData = async () => {
    let list = await fetch("http://localhost:5000/task", {
      credentials: "include",
    });

    list = await list.json();

    if (list.success) {
      setAddTaskData(list.result);
    }

    // console.log(list);
  };

  return (
    <div className="my-task-page">
      {/* Header */}
      <header className="my-task-header">
        <div>
          <h1 className="my-task-header-title">My Tasks</h1>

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

      {/* Main container */}
      <main className="my-task-main">
        {/* Stats */}
        <section className="task-stats">
          {/* Total */}
          <div className="task-stat-card">
            <p className="task-stat-label">Total Tasks</p>

            <h2 className="task-stat-number task-total-number">
              {addTaskData.length}
            </h2>

            <p className="task-stat-description">All your tasks</p>
          </div>

          {/* Completed */}
          <div className="task-stat-card">
            <p className="task-stat-label">Completed</p>

            <h2 className="task-stat-number task-completed-number">
              {addTaskData.length * 0}
            </h2>

            <p className="task-stat-description">Tasks completed</p>
          </div>

          {/* Pending */}
          <div className="task-stat-card">
            <p className="task-stat-label">Pending</p>

            <h2 className="task-stat-number task-pending-number">
              {addTaskData.length}
            </h2>

            <p className="task-stat-description">Tasks remaining</p>
          </div>
        </section>

        {/* Task List */}
        <section className="task-list">
          {addTaskData?.map((item, index) => (
            <div key={item._id} className="task-item">
              <ul className="task-card">
                {/* Left Side */}
                <div className="task-left">
                  <div>
                    <li>
                      <input type="checkbox" className="task-checkbox" />
                    </li>
                  </div>

                  <div className="task-left-content">
                    <li className="task-title">{item.title}</li>

                    <li className="task-description">{item.description}</li>

                    <li className="task-category">Work</li>
                  </div>
                </div>

                {/* Right Side */}
                <div className="task-right">
                  {/* Level */}
                  <li className="task-level">
                    <ArrowUpwardOutlinedIcon fontSize="small" />
                    Level
                  </li>

                  {/* Date */}
                  <li className="task-date">Aug 09</li>

                  {/* More Button */}
                  <div className="task-more-wrapper">
                    <button
                      onClick={() =>
                        setShowMenu(showMenu === item._id ? null : item._id)
                      }
                      className="task-more-button"
                    >
                      <MoreVertOutlinedIcon className="task-more-icon" />
                    </button>

                    {/* Dropdown */}
                    {showMenu === item._id && (
                      <ul className="task-dropdown">
                        <li
                          onClick={() => {
                            console.log("Edit", item._id);
                            setShowMenu(null);
                          }}
                          className="task-edit"
                        >
                          Edit
                        </li>

                        <li
                          onClick={() => {
                            console.log("Delete", item._id);
                            setShowMenu(null);
                          }}
                          className="task-delete"
                        >
                          Delete
                        </li>
                      </ul>
                    )}
                  </div>
                </div>
              </ul>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default MyTask;
