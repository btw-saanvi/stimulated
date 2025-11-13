// import React from 'react';
// import Navbar from './components/layout/navbar';
// import Sidebar from './components/layout/sidebar';
// import Footer from './components/layout/footer';
// import MainLayout from './components/layout/main-layout';
// import Button from './components/global/button';
// import InputField from './components/global/input-field';
// import Card from './components/global/card';

// const App = () => (
//   <MainLayout
//     navbar={<Navbar><div>User Menu</div></Navbar>}
//     sidebar={<Sidebar role="student" />}
//     footer={<Footer />}
//   >
//     <Card>
//       <h1 className="text-2xl font-semibold mb-4">Welcome to LMS Dashboard</h1>
//       <InputField label="Search" placeholder="Search courses..." />
//       <Button>Click Me</Button>
//     </Card>
//   </MainLayout>
// );

// export default App;
import React from 'react';
import DashboardPage from './components/pages/dashboard-page';

const App = () => {
  return <DashboardPage />;
};

export default App;
