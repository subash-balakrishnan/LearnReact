import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import ConditionalRendering from './components/ConditionalRendering';
import Counter from './components/Counter';
import ListAndKeysExample from './components/ListAndKeysExample';
import Welcome from './components/Welcome';
import UseEffectExample from './hooks/UseEffectExample';
import UseStateExample from './hooks/UseStateExample';
// import Home from './react-router-dom/Home';
// import About from './react-router-dom/About';
import Navbar from './components/Navbar';
// import Contact from './react-router-dom/Contact';
// import DashBoard from './react-router-dom/DashBoard';
import ApiExample from './components/ApiExample';
import Parent from './components/contextapi/Parent';
import UserProvider from './components/contextapi/UserContext';
import Spinner from './components/spinner/Spinner';
import { lazy, Suspense, useEffect, useState } from 'react';
import StudentForm from './components/crud-application/components/StudentForm';
import { addStudent, deleteStudent, getStudents, updateStudent } from './components/crud-application/api/StudentApi';
import StudentList from './components/crud-application/components/StudentList';
import UseRefExample from './hooks/UseRefExample';
import UseLayoutEffect from './hooks/UseLayoutEffect';
import UseReducerHook from './hooks/UseReducerHook';
import UseCallbackHook from './hooks/UseCallbackHook';
import UseMemoExample from './hooks/UseMemoExample';
import useCounter from './hooks/useCounter';

// const Home = lazy(() => import('./react-router-dom/Home'))
// const About = lazy(() => import('./react-router-dom/About'))
// const Contact = lazy(() => import('./react-router-dom/Contact'))
// const DashBoard = lazy(() => import('./react-router-dom/DashBoard'))

function App() {

  //   // const userName = "Subash";

  //   const [students, setStudents] = useState([]);
  //   const [selectedStudent, setSelectedStudent] = useState(null);

  //   // READ - get all students
  //   const fetchStudents = async () => {
  //     try {
  //       const response = await getStudents();
  //       setStudents(response.data);
  //     }
  //     catch (err) {
  //       console.log("Error While fetch students", err);
  //     }
  //   }

  //   useEffect(() => {
  //     fetchStudents();
  //   }, [])

  //   // CREATE AND UPDATE
  //   const handleSubmit = async (student) => {
  //     try {
  //       if (selectedStudent) {
  //         await updateStudent(selectedStudent.id, student);
  //         alert("Student Updated Successfully");
  //         // fetchStudents();
  //         // setSelectedStudent(null);
  //       }
  //       else {
  //         await addStudent(student);
  //         alert("Student Added Successfully");
  //       }
  //       fetchStudents();
  //       setSelectedStudent(null);
  //     }
  //     catch (error) {
  //       console.log("Error while saving the student", error);
  //     }
  //   }

  //   // EDIT

  //   const handleEdit = (student) => {
  //     setSelectedStudent(student);
  //   }

  //   // DELETE

  //   const handledelete = async (id) => {
  //     const confirmDelete = window.confirm("Are you want to delete this student? ");
  //     if (confirmDelete) {
  //       try {
  //         await deleteStudent(id);
  //         alert("Student Deleted Successfully");
  //         fetchStudents();
  //       }
  //       catch (error) {
  //         console.log("Error while deleting student", error);
  //       }
  //     }
  //   }

  const { count, increase, decrease, reset } = useCounter();

  return (
    <div className="App">
      {/* <h1>My First React Application</h1> */}

      {/* <Counter />
      <Welcome
        name="Subash"
        isStudent={true}
      />

      <Welcome
        name="Arun"
        isStudent={false}
      /> */}

      {/* <UseEffectExample /> */}
      {/* <ConditionalRendering /> */}
      {/* <ListAndKeysExample /> */}
      {/* <UseStateExample /> */}

      {/* <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/welcome" element={<Welcome />} />
        </Routes>
      </BrowserRouter> */}

      {/* Lazy loading */}

      {/* <BrowserRouter>
        <Navbar />
        <Suspense fallback={<Spinner />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dashboard" element={<DashBoard />} />
            <Route path="/welcome" element={<Welcome />} />
          </Routes>
        </Suspense>
      </BrowserRouter> */}

      {/* <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={
            <Suspense fallback={<Spinner />}>
              <Home />
            </Suspense>
          } />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/welcome" element={<Welcome />} />
        </Routes>
      </BrowserRouter> */}

      {/* <ApiExample /> */}
      {/* <Parent name={userName} /> */}

      {/* <UserProvider>
        <Parent />
      </UserProvider> */}

      {/* <Spinner /> */}

      {/* <h2>Student Management Section</h2>
      <StudentForm onSubmit={handleSubmit} selectedStudent={selectedStudent} clearSelection={() => setSelectedStudent(null)} />
      <StudentList students={students} onEdit={handleEdit} onDelete={handledelete} /> */}

      {/* <UseRefExample /> */}
      {/* <UseLayoutEffect /> */}
      {/* <UseReducerHook /> */}
      {/* <UseCallbackHook /> */}
      {/* <UseMemoExample /> */}
      <h1>COUNT : {count} </h1>
      <button onClick={increase}>Increase</button>
    </div>
  );
}

export default App;
