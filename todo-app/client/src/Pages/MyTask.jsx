import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import { useNavigate } from 'react-router-dom';

const MyTask = () => {

    const navigate = useNavigate();

  return (
  <div  className='flex flex-wrap w-[82vw] min-h-screen justify-between p-5 bg-white '>
    <div    className='flex flex-wrap w-full h-screen justify-between'>
        <div>
        <h1 className='text-2xl font-bold text-gray-900'>My Tasks</h1>
        <p  className='text-[13px] text-gray-600'>Manage your tasks and stay productive</p>
    </div>
    <div>
        <button onClick={() => navigate('/add_task')} className='btn'><AddOutlinedIcon /> Add Task</button>
    </div>
    </div>

    <div>
        {/* Show List */}
    </div>
  </div>
);
}

export default MyTask