import BackOrderAgingSummary from '../../components/Dashboard/BOAgingSummary/page';
import BOvP_Graph from '../../components/Dashboard/BOvP_Graph/page';
import DashboardNav from '../../components/Dashboard/DashboardNav/page';
import DashboardStats from '../../components/Dashboard/Stats/page'; // Import the new component

export default function Home() {
  return (
    <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh', paddingBottom: '40px'}}>
       {/* Top Navigation & Filters */}
       <DashboardNav />
       
       {/* The New Card Grid */}
       <DashboardStats />
       <BackOrderAgingSummary/>
       <BOvP_Graph/>
    </main>
  );
}