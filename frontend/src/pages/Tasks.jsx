import { useEffect, useState } from "react";

import {
  getTasksByUser,
  createTask,
  markTaskComplete
} from "../api/taskApi";

import { getSubjects } from "../api/subjectApi";

function Tasks() {

  const userId = "698579cbefbf271b6d5933d0";

  const [tasks, setTasks] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [topic, setTopic] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [deadline, setDeadline] = useState("");
  const [estimatedHours, setEstimatedHours] = useState("");

  useEffect(() => {

    getSubjects()
      .then(res => setSubjects(res.data))
      .catch(err => console.log(err));

    getTasksByUser(userId)
      .then(res => setTasks(res.data))
      .catch(err => console.log(err));

  }, []);


  const handleCreateTask = async () => {

    try {

      const res = await createTask({

        subjectId: selectedSubject,
        topic,
        deadline,
        estimatedHours

      });

      setTasks([...tasks, res.data]);

      setTopic("");
      setSelectedSubject("");
      setDeadline("");
      setEstimatedHours("");

      alert("Task Created");

    } catch (err) {

      console.log(err);

    }

  };


  return (

    <div style={{ padding: 20 }}>

      <h2>Tasks</h2>

      <div
        style={{
          border: "1px solid #ddd",
          padding: 20,
          borderRadius: 10,
          marginBottom: 30
        }}
      >

        <h3>Create Task</h3>

        <input
          type="text"
          placeholder="Topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        <br /><br />

        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
        >

          <option value="">
            Select Subject
          </option>

          {subjects.map(subject => (

            <option
              key={subject._id}
              value={subject._id}
            >

              {subject.subjectName}

            </option>

          ))}

        </select>

        <br /><br />

        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        <br /><br />

        <input
          type="number"
          placeholder="Estimated Hours"
          value={estimatedHours}
          onChange={(e) => setEstimatedHours(e.target.value)}
        />

        <br /><br />

        <button onClick={handleCreateTask}>
          Create Task
        </button>

      </div>


      <h3>All Tasks</h3>

      {

        tasks.map(task => (

          <div

            key={task._id}

            style={{

              border: "1px solid #ddd",
              padding: 15,
              borderRadius: 10,
              marginBottom: 15

            }}

          >

            <input

              type="checkbox"

              onChange={async (e) => {

                if (e.target.checked) {

                  await markTaskComplete(task._id);

                  alert("Task Completed");

                }

              }}

            />

            {" "}

            <b>{task.topic}</b>

            <br />

            Subject:

            {" "}

            {task.subjectId?.subjectName}

            <br />

            Deadline:

            {" "}

            {task.deadline?.substring(0,10)}

            <br />

            Hours:

            {" "}

            {task.estimatedHours}

            <br />

            Status:

            {" "}

            {task.status}

          </div>

        ))

      }

    </div>

  );

}

export default Tasks;