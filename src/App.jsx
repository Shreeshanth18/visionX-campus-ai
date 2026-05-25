import { useEffect, useState } from "react"
import "./App.css"
import { generateAIResponse } from "./gemini"
import { auth } from "./firebase"

import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

function App() {
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [authError, setAuthError] = useState("")

  const [activePage, setActivePage] = useState("Dashboard")
  const [domain, setDomain] = useState("")
  const [idea, setIdea] = useState("")
  const [notes, setNotes] = useState("")
  const [summary, setSummary] = useState("")
  const [fileName, setFileName] = useState("")
  const [skills, setSkills] = useState("")
  const [matchResult, setMatchResult] = useState("")
  const [taskInput, setTaskInput] = useState("")
  const [postInput, setPostInput] = useState("")

  const [tasks, setTasks] = useState([
    { text: "Build dashboard UI", done: true },
    { text: "Connect Gemini API", done: true },
    { text: "Prepare final PPT", done: false },
  ])

  const [posts, setPosts] = useState([
    "🚀 AI healthcare startup idea launched.",
    "💡 Looking for React developer for hackathon.",
    "🔥 VisionX completed AI integration.",
    "🤝 Collaboration workspace activated.",
  ])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })

    return () => unsubscribe()
  }, [])

  async function handleAuth() {
    setAuthError("")

    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
      setAuthError("Login failed. Check email/password.")
      console.log(error)
    }
  }

  async function logout() {
    await signOut(auth)
  }

  const completedTasks = tasks.filter((task) => task.done).length
  const pendingTasks = tasks.length - completedTasks
  const progress = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0

  const pieData = [
    { name: "Completed", value: completedTasks },
    { name: "Pending", value: pendingTasks },
  ]

  const COLORS = ["#06b6d4", "#9333ea"]

  const menu = [
    "Dashboard",
    "AI Idea Generator",
    "Notes Summarizer",
    "Team Matching",
    "Productivity Hub",
    "Innovation Feed",
    "Profile",
  ]

  async function generateIdea() {
    if (!domain.trim()) return setIdea("Enter a domain first.")

    setIdea("Generating AI idea...")

    try {
      const response = await generateAIResponse(`
Generate a hackathon startup idea for domain: ${domain}.
Include project title, problem statement, features, tech stack, future scope.
`)
      setIdea(response)
    } catch (error) {
      setIdea("AI error. Check API/internet.")
      console.log(error)
    }
  }

  async function summarizeNotes() {
    if (!notes.trim()) return setSummary("Enter notes first.")

    setSummary("Generating AI summary...")

    try {
      const response = await generateAIResponse(`
Summarize these notes clearly in bullet points:
${notes}
`)
      setSummary(response)
    } catch (error) {
      setSummary("AI error. Check API/internet.")
      console.log(error)
    }
  }

  function handleFileUpload(event) {
    const file = event.target.files[0]
    if (!file) return

    setFileName(file.name)

    const reader = new FileReader()

    reader.onload = (e) => {
      setNotes(e.target.result)
    }

    reader.readAsText(file)
  }

  async function findTeamMatch() {
    if (!skills.trim()) return setMatchResult("Enter your skills first.")

    setMatchResult("Finding teammates using AI...")

    try {
      const response = await generateAIResponse(`
Student skills: ${skills}
Suggest ideal hackathon teammates, role distribution, reason, and match score.
`)
      setMatchResult(response)
    } catch (error) {
      setMatchResult("AI error. Check API/internet.")
      console.log(error)
    }
  }

  function addTask() {
    if (!taskInput.trim()) return

    setTasks([...tasks, { text: taskInput, done: false }])
    setTaskInput("")
  }

  function toggleTask(index) {
    const updatedTasks = [...tasks]
    updatedTasks[index].done = !updatedTasks[index].done
    setTasks(updatedTasks)
  }

  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  function addPost() {
    if (!postInput.trim()) return

    setPosts([`📝 ${postInput}`, ...posts])
    setPostInput("")
  }

  function deletePost(index) {
    setPosts(posts.filter((_, i) => i !== index))
  }

  if (!user) {
    return (
      <div className="auth-container">
        <div className="auth-bg"></div>

        <div className="auth-card">
          <h1>
            VISION<span>X</span>
          </h1>

          <p className="auth-subtitle">
            AI Powered Campus Innovation Platform
          </p>

          <div className="auth-inputs">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="auth-btn" onClick={handleAuth}>
            Login to VisionX
          </button>

          {authError && <div className="result-box">{authError}</div>}
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>
          VISION<span>X</span>
        </h1>
        <p>Campus AI</p>

        <nav>
          {menu.map((item) => (
            <div
              key={item}
              onClick={() => setActivePage(item)}
              className={activePage === item ? "nav active" : "nav"}
            >
              {item}
            </div>
          ))}
        </nav>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="main">
        {activePage === "Dashboard" && (
          <>
            <section className="hero">
              <div>
                <p className="welcome">Welcome back, {user.email} 👋</p>
                <h2>
                  VISION<span>X</span> Campus AI
                </h2>
                <p className="sub">
                  Your live AI workspace for ideas, notes, team collaboration,
                  tasks and innovation tracking.
                </p>

                <button onClick={() => setActivePage("AI Idea Generator")}>
                  Generate Startup Idea
                </button>
              </div>

              <div className="orb">{progress}%</div>
            </section>

            <section className="stats">
              <div className="stat">
                <h3>{idea ? 1 : 0}</h3>
                <p>AI Ideas Generated</p>
              </div>

              <div className="stat">
                <h3>{summary ? 1 : 0}</h3>
                <p>Notes Summarized</p>
              </div>

              <div className="stat">
                <h3>{matchResult ? 1 : 0}</h3>
                <p>Team Matches Found</p>
              </div>

              <div className="stat">
                <h3>{posts.length}</h3>
                <p>Innovation Posts</p>
              </div>
            </section>

            <section className="dashboard-grid">
              <div className="panel chart-panel">
                <h3>Real-TimeTask Progress Analytics</h3>

                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" outerRadius={100} label>
                      {pieData.map((entry, index) => (
                        <Cell key={index} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="panel chart-panel">
                <h3>AI Feature Usage Overview</h3>

                <ResponsiveContainer width="100%" height={300}>
                  <LineChart
                    data={[
                      { name: "Ideas", value: idea ? 1 : 0 },
                      { name: "Notes", value: summary ? 1 : 0 },
                      { name: "Teams", value: matchResult ? 1 : 0 },
                      { name: "Tasks", value: completedTasks },
                      { name: "Posts", value: posts.length },
                    ]}
                  >
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={4} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="panel live-panel">
                <h3>Live Feature Status</h3>

                <div className="activity-item">
                  💡 AI Idea Generator: {idea ? "Used Successfully" : "Not Used Yet"}
                </div>

                <div className="activity-item">
                  📄 Notes Summarizer: {summary ? "Summary Created" : "Waiting for Notes"}
                </div>

                <div className="activity-item">
                  👥 Team Matching: {matchResult ? "Match Generated" : "No Match Yet"}
                </div>

                <div className="activity-item">
                  ✅ Productivity Hub: {completedTasks}/{tasks.length} tasks completed
                </div>
              </div>

              <div className="panel ai-panel">
                <h3>AI Workspace Summary</h3>

                <div className="insight-box">Project Progress: {progress}%</div>

                <div className="insight-box">
                  Latest Idea: {idea ? "Generated and ready" : "No idea generated yet"}
                </div>

                <div className="insight-box">
                  Latest Notes: {summary ? "Summarized successfully" : "No summary yet"}
                </div>

                <div className="insight-box">
                  Feed Activity: {posts.length} innovation updates
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === "AI Idea Generator" && (
          <section className="panel idea-box">
            <h2 className="title">AI Idea Generator</h2>
            <p>Enter a domain and generate a hackathon-ready startup idea.</p>

            <div className="input-row">
              <input
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="Example: healthcare, fintech, education"
              />

              <button onClick={generateIdea}>Generate Idea</button>
            </div>

            {idea && <div className="result-box">{idea}</div>}
          </section>
        )}

        {activePage === "Notes Summarizer" && (
          <section className="panel idea-box">
            <h2 className="title">AI Notes Summarizer</h2>
            <p>Paste notes or upload a .txt file and generate a summary.</p>

            <input type="file" accept=".txt" onChange={handleFileUpload} />

            {fileName && <p className="file-name">Uploaded: {fileName}</p>}

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Paste your notes here..."
              rows="8"
            ></textarea>

            <button onClick={summarizeNotes}>Generate AI Summary</button>

            {summary && <div className="result-box">{summary}</div>}
          </section>
        )}

        {activePage === "Team Matching" && (
          <section className="panel idea-box">
            <h2 className="title">Team Matching</h2>
            <p>Enter your skills and AI will suggest ideal teammates.</p>

            <textarea
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="Example: React, Firebase, UI Design, AI, Presentation"
              rows="5"
            ></textarea>

            <button onClick={findTeamMatch}>Find Team Match</button>

            {matchResult && <div className="result-box">{matchResult}</div>}
          </section>
        )}

        {activePage === "Productivity Hub" && (
          <section className="panel idea-box">
            <h2 className="title">Productivity Hub</h2>
            <p>Add tasks, mark completed and track progress.</p>

            <div className="input-row">
              <input
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                placeholder="Enter task name..."
              />

              <button onClick={addTask}>Add Task</button>
            </div>

            <section className="stats">
              <div className="stat">
                <h3>{tasks.length}</h3>
                <p>Total Tasks</p>
              </div>

              <div className="stat">
                <h3>{completedTasks}</h3>
                <p>Completed</p>
              </div>

              <div className="stat">
                <h3>{pendingTasks}</h3>
                <p>Pending</p>
              </div>

              <div className="stat">
                <h3>{progress}%</h3>
                <p>Progress</p>
              </div>
            </section>

            <div className="task-list">
              {tasks.map((task, index) => (
                <div key={index} className={task.done ? "task done" : "task"}>
                  <span onClick={() => toggleTask(index)}>
                    {task.done ? "✅" : "⭕"} {task.text}
                  </span>

                  <button className="delete-btn" onClick={() => deleteTask(index)}>
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === "Innovation Feed" && (
          <section className="panel idea-box">
            <h2 className="title">Innovation Feed</h2>
            <p>Share innovation ideas and collaboration updates.</p>

            <div className="input-row">
              <input
                value={postInput}
                onChange={(e) => setPostInput(e.target.value)}
                placeholder="Share your innovation idea..."
              />

              <button onClick={addPost}>Post</button>
            </div>

            <div className="task-list">
              {posts.map((post, index) => (
                <div className="task" key={index}>
                  <span>{post}</span>

                  <button className="delete-btn" onClick={() => deletePost(index)}>
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === "Profile" && (
          <section className="panel idea-box">
            <h2 className="title">User Profile</h2>
            <p>Email: {user.email}</p>
            <p>User ID: {user.uid}</p>

            <div className="result-box">
              Role: Student Innovator <br />
              Team: VisionX <br />
              Project: VisionX Campus AI 
              <p>Status: Active Hackathon Build 🚀</p>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App