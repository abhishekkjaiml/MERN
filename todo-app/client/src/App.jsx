import HomePage from "./Pages/HomePage";
import Sidebar from "./Components/Sidebar";
import { Route, Routes } from "react-router-dom";
import MyTask from "./Pages/MyTask";
import AddTask from "./Pages/AddTask";
import Today from "./Pages/Today";
import Important from './Pages/Important'
import Completed from "./Pages/Completed";
import AllTasks from "./Pages/AllTasks";

const App = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <aside className="shrink-0">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/my_task" element={<MyTask />} />
          <Route path="/add_task" element={<AddTask />} />
          <Route path="/today_task" element={<Today />} />
          <Route path="/important-task" element={<Important />} />
          <Route path="/completed_task" element={<Completed />} />
          <Route path="/all_tasks" element={<AllTasks />} />
        </Routes>
      </main>

    </div>
  );
};

export default App;