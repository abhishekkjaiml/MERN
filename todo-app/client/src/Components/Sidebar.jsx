import logo from '../assets/appLogo.png'
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import TaskOutlinedIcon from '@mui/icons-material/TaskOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import GradeOutlinedIcon from '@mui/icons-material/GradeOutlined';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import AnalyticsOutlinedIcon from '@mui/icons-material/AnalyticsOutlined';
// import CircleIcon from '@mui/icons-material/Circle';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {

    const navigate = useNavigate();

  return (
    <aside  className='flex flex-col w-[17vw] min-h-screen bg-white px-4 py-3 border-r-2 border-gray-200'>
        <div    className='felx mb-5'>
            <img src={logo} alt='logo'  className='w-40'/>
        </div>
        <div    className='flex flex-col'>
            <ul>
                <li onClick={() => navigate('/my_task')} className='asideBtn'>
                    <TaskOutlinedIcon />
                    My Task
                </li>
                <li onClick={() => navigate('/today')}  className='asideBtn'>
                    <CalendarTodayOutlinedIcon />
                    Today
                </li>
                <li onClick={() => navigate('/important')} className='asideBtn'>
                    <GradeOutlinedIcon /> 
                    Important
                </li>
                <li onClick={() => navigate('/completed')} className='asideBtn'>
                    <CheckCircleOutlinedIcon />
                    Completed
                </li>
                <li onClick={() => navigate('/all_task')} className='asideBtn'>
                    <AnalyticsOutlinedIcon />
                    All Task
                </li>
            </ul>
        </div>
        <div>
            <ul>
                <li className='asideBtn'>
                    <FiberManualRecordIcon    className='text-blue-500' />
                    Work
                </li>
                <li className='asideBtn'>
                    <FiberManualRecordIcon    className='text-green-500' /> 
                    Personal
                </li>
                <li className='asideBtn'>
                    <FiberManualRecordIcon    className='text-yellow-500' /> 
                    Study
                </li>
                <li className='asideBtn'>
                    <button className='flex flex-wrap items-center gap-2'>
                        <AddOutlinedIcon />
                        Add Label
                    </button>
                </li>
            </ul>
        </div>
        <div    className='flex flex-wrap border items-center justify-center gap-3 px-3 py-3 mt-10 rounded-sm border-gray-300 shadow-2xl/10'>
            <div className='flex justify-center items-center'>
                <img    src='https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png' alt='' className='w-8 border rounded-full' />
            </div>
            <div    className='flex flex-col'>
                <p  className='text-[12px]  font-bold'>Abhishek Kumar</p>
                <p  className='text-[12px]'>abhishek@test.com</p>
            </div>
        </div>
    </aside>
  )
}

export default Sidebar