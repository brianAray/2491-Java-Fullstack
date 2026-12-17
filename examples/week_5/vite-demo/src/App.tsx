import { useState } from 'react';
import './App.css'
import type { StudentResponse } from './types';

const BASE = "http://3.83.244.147:8080/api/v1/students"

function App() {
  const [student, setStudent] = useState<StudentResponse | null>(null);

  const [id, setId] = useState<Number>();

  async function getStudent(id: number){
    let response = await fetch(`${BASE}/${id}`);
    let responseBody: StudentResponse = await response.json();
    setStudent(responseBody);
    setId(responseBody.id);
  }

  function onSubmit(event: any){
    event.preventDefault();
    getStudent(Number(id));
  }

  return (
    <>
    <form onSubmit={onSubmit}>
      <h2>Find a student</h2>
      <h3>Student Id</h3>
      <input
        type="number"
        onChange={(e) => setId(Number(e.target.value))}
        required
      />
      <button>Find Student</button>
    </form>

    <div>
      {student ? 
        <>
          <p>Id {student.id}</p>
          <h2>{student.name}</h2>
          <p>{student.departmentName}</p>
          {student.bio && <p>{student.bio}</p>}
          <h3>Courses</h3>
          <ul>
            {student.enrolledCourseTitles.map((title) => {
              return <li key={title}>{title}</li>
            })}
          </ul>
        </>
      : <></>}
    </div>
    </>
  )
}

export default App
