import { BrowserRouter, Routes, Route } from "react-router-dom";
import Tasks from "./pages/Tasks";
import AppLayout from "./layouts/AppLayout";import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Progress from "./pages/Progress";

function App() {
  return (
    <BrowserRouter>


     <Routes>

  <Route

    path="/"

    element={

      <AppLayout>

        <Dashboard />

      </AppLayout>

    }

  />


  <Route

    path="/subjects"

    element={

      <AppLayout>

        <Subjects />

      </AppLayout>

    }

  />


  <Route

    path="/tasks"

    element={

      <AppLayout>

        <Tasks />

      </AppLayout>

    }

  />


  <Route

    path="/progress"

    element={

      <AppLayout>

        <Progress />

      </AppLayout>

    }

  />

</Routes>

    </BrowserRouter>
  );
}

export default App;