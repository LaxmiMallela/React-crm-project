import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import PublicForm from "./components/PublicForm";
import './App.css';
function App() {
  const [view, setView] = useState("publicForm");
  const [employee, setEmployee] = useState(null);

  const handleLogin = (user) => {
    setEmployee(user);
    setView("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setEmployee(null);
    setView("publicForm");
  };

  return (
    <div className="container mt-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="display-4">Fastor CRM</h1>
        <p className="lead text-muted">Manage your enquiries and leads effortlessly</p>
      </div>

      {/* Toggle Buttons for Public/Employee */}
      {!employee && (
        <div className="d-flex justify-content-center mb-4 gap-3 flex-wrap">
          <button
            className={`btn btn-lg ${
              view === "publicForm" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setView("publicForm")}
          >
            Client Enquiry Form
          </button>
          <button
            className={`btn btn-lg ${
              view === "login" || view === "register"
                ? "btn-secondary"
                : "btn-outline-secondary"
            }`}
            onClick={() => setView("login")}
          >
            Employee Login/Register
          </button>
        </div>
      )}

      {/* Public Client Form */}
      {!employee && view === "publicForm" && (
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm p-4">
              <h3 className="mb-4 text-center">Submit Your Enquiry</h3>
              <PublicForm />
            </div>
          </div>
        </div>
      )}

      {/* Employee Login */}
      {!employee && view === "login" && (
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-sm p-4">
              <h3 className="mb-4 text-center">Employee Login</h3>
              <Login onLogin={handleLogin} />
              <p className="mt-3 text-center text-muted">
                Don't have an account?{" "}
                <button
                  className="btn btn-link p-0"
                  onClick={() => setView("register")}
                >
                  Register here
                </button>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Employee Register */}
      {!employee && view === "register" && (
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-sm p-4">
              <h3 className="mb-4 text-center">Employee Registration</h3>
              <Register onRegister={() => setView("login")} />
              <p className="mt-3 text-center text-muted">
                Already have an account?{" "}
                <button
                  className="btn btn-link p-0"
                  onClick={() => setView("login")}
                >
                  Login here
                </button>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Employee Dashboard */}
      {employee && (
        <div className="row">
          <div className="col-md-3 mb-3">
            <div className="card shadow-sm p-3 text-center">
              <h5>Welcome, {employee.email}</h5>
              <button
                className="btn btn-danger w-100 my-2"
                onClick={handleLogout}
              >
                Logout
              </button>
              <button
                className={`btn w-100 ${
                  view === "dashboard" ? "btn-info" : "btn-secondary"
                }`}
                onClick={() => setView(view === "dashboard" ? "dashboard" : "dashboard")}
              >
                Dashboard
              </button>
            </div>
          </div>
          <div className="col-md-9">
            <div className="card shadow-sm p-4">
              <h4 className="mb-4">Employee Panel</h4>
              <p>Here you can manage public enquiries, claim leads, and track statistics.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
