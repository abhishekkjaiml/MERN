import logo from "../assets/appLogo.png";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import TaskOutlinedIcon from "@mui/icons-material/TaskOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import GradeOutlinedIcon from "@mui/icons-material/GradeOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import AnalyticsOutlinedIcon from "@mui/icons-material/AnalyticsOutlined";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getStyle = (path) => {
    const base = "sidebar-nav-item";

    return location.pathname === path
      ? `sidebar-nav-active ${base}`
      : `sidebar-nav-inactive ${base}`;
  };

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <img
          src={logo}
          alt="Logo"
          className="sidebar-logo-img"
        />
      </div>


      {/* Navigation */}
      <nav className="sidebar-navigation">

        <li
          onClick={() => navigate("/my_task")}
          className={getStyle("/my_task")}
        >
          <TaskOutlinedIcon fontSize="small" />
          <span>My Task</span>
        </li>

        <li
          onClick={() => navigate("/today_task")}
          className={getStyle("/today_task")}
        >
          <CalendarTodayOutlinedIcon fontSize="small" />
          <span>Today</span>
        </li>

        <li
          onClick={() => navigate("/important_task")}
          className={getStyle("/important_task")}
        >
          <GradeOutlinedIcon fontSize="small" />
          <span>Important</span>
        </li>

        <li
          onClick={() => navigate("/completed_task")}
          className={getStyle("/completed_task")}
        >
          <CheckCircleOutlinedIcon fontSize="small" />
          <span>Completed</span>
        </li>

        <li
          onClick={() => navigate("/all_tasks")}
          className={getStyle("/all_tasks")}
        >
          <AnalyticsOutlinedIcon fontSize="small" />
          <span>All Task</span>
        </li>

      </nav>


      {/* Labels */}
      <div className="sidebar-labels">

        <div className="sidebar-label-header">

          <span className="sidebar-label-title">
            Labels
          </span>

          <button className="sidebar-label-add-button">
            <AddOutlinedIcon fontSize="small" />
          </button>

        </div>


        {/* Work */}
        <div className="sidebar-label-item">

          <FiberManualRecordIcon
            className="text-orange-500"
            sx={{ fontSize: 12 }}
          />

          <span>Work</span>

        </div>


        {/* Personal */}
        <div className="sidebar-label-item">

          <FiberManualRecordIcon
            className="text-blue-500"
            sx={{ fontSize: 12 }}
          />

          <span>Personal</span>

        </div>


        {/* Study */}
        <div className="sidebar-label-item">

          <FiberManualRecordIcon
            className="text-emerald-500"
            sx={{ fontSize: 12 }}
          />

          <span>Study</span>

        </div>


        {/* Add Label */}
        <button className="sidebar-add-label">
          <AddOutlinedIcon fontSize="small" />
          Add Label
        </button>

      </div>


      {/* User */}
      <div className="sidebar-user">

        <div className="sidebar-user-avatar">
          AK
        </div>

        <div className="sidebar-user-info">

          <h3>
            Abhishek Kumar
          </h3>

          <p>
            abhishek@test.com
          </p>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;