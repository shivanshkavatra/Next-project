import DashboardNav from '../components/Dashboard/DashboardNav'; // Adjust path if needed

export default function Home() {
  return (
    <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh'}}>
       {/* Use the component */}
       <DashboardNav />
       
       {/* The rest of your dashboard content goes here */}
    </main>
  );
}