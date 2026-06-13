import { useEffect, useState } from "react";
import { getSubjects } from "../api/subjectApi";
import Card from "../components/Card";
import axios from "axios";

function Subjects() {

  const [subjects, setSubjects] = useState([]);

  useEffect(() => {

   getSubjects()
  .then(res => setSubjects(res.data))
  .catch(err => console.error(err));

  }, []);

  return (

    <div style={{ padding: 20 }}>

      <h2>Subjects</h2>

      {subjects.map(s => (

        <Card key={s._id}>
          <b>{s.subjectName}</b> <br />
          Difficulty: {s.difficulty} <br />
          Exam: {s.examDate}
        </Card>

      ))}

    </div>
  );
}

export default Subjects;