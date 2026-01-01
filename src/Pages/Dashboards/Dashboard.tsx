
import Admin from '../../AdminDeshBroad/Admin/Admin';
import { motion } from 'framer-motion';
import DailyLifeManagement from '../../AdminDeshBroad/Admin/DailyLifeManagement';


const Dashboard = () => {
  return (

    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-4 md:p-6 bg-[#F0F1F3]" 
    >
      <Admin />
      <DailyLifeManagement />
    </motion.div>
  );
};

export default Dashboard;