import React from "react";

export default function DailyManagerApp() {
  // --- App state (all hooks at top) ---
  const [showToast, setShowToast] = React.useState(false);
  const [toastMsg, setToastMsg] = React.useState("");

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    // show for 5 seconds (user requested)
    setTimeout(() => setShowToast(false), 5000);
  };

  // --- App state (all hooks at top) ---
  const [tasks, setTasks] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('tasks') || '[]'); } catch { return []; }
  });
  const [taskText, setTaskText] = React.useState("");
  const [taskPriority, setTaskPriority] = React.useState("Medium");

  const [timeLog, setTimeLog] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('timeLog') || '[]'); } catch { return []; }
  });
  const [activity, setActivity] = React.useState("");
  const [duration, setDuration] = React.useState("");

  const [showCover, setShowCover] = React.useState(true);
  const [openPage, setOpenPage] = React.useState("home");
  const [selectedDate, setSelectedDate] = React.useState(null);

  // persist
  React.useEffect(() => { try { localStorage.setItem('tasks', JSON.stringify(tasks)); } catch {} }, [tasks]);
  React.useEffect(() => { try { localStorage.setItem('timeLog', JSON.stringify(timeLog)); } catch {} }, [timeLog]);

  // helpers
  const addTask = () => {
    if (!taskText.trim()) return;
    const newTask = { id: Date.now(), text: taskText.trim(), status: "Pending", priority: taskPriority, category: "General" };
    setTasks(prev => [newTask, ...prev]);
    setTaskText("");
    setTaskPriority("Medium");
  };

  const toggleTaskStatus = (id) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const newStatus = t.status === "Done" ? "Pending" : "Done";
        if (newStatus === "Done") triggerToast("Task Completed!");
        return { ...t, status: newStatus };
      }
      return t; // ensure every item is returned
    }));
  };

  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));

  const addTimeLog = () => {
    if (!activity.trim() || !duration.trim()) return;
    const entry = { id: Date.now(), activity: activity.trim(), duration: duration.trim(), category: "General" };
    setTimeLog(prev => [entry, ...prev]);
    setActivity(""); setDuration("");
  };
  const deleteTimeLog = (id) => setTimeLog(prev => prev.filter(l => l.id !== id));

  // aggregates
  const tasksCount = tasks.length;
  const totalHours = timeLog.reduce((sum, e) => {
    const m = String(e.duration).match(/\d+(?:\.\d+)?/);
    return sum + (m ? parseFloat(m[0]) : 0);
  }, 0);

  // --- UI ---
  if (showCover) {
    return (
      <div
        className="h-screen w-screen flex flex-col items-center justify-start text-center p-6 pt-12"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600)', backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <h1 className="text-4xl font-bold text-white mb-4">Welcome to Organizing Your Life 101</h1>

        {/* Note: About box removed earlier by user; keep cover minimal */}

        <button
          onClick={() => setShowCover(false)}
          className="px-14 py-7 backdrop-blur-md bg-white/30 text-white rounded-2xl text-2xl font-bold mt-10 transition duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.8)] active:shadow-[0_0_35px_rgba(255,255,255,1)]"
        >
          Enter
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-sky-100 flex flex-col">
      {/* HEADER */}
      <header className="bg-white shadow p-4 flex items-center justify-between">
        <button onClick={() => setOpenPage(openPage === 'menu' ? 'home' : 'menu')} className="text-3xl font-bold">⋮</button>
        <h1 className="text-2xl font-bold text-sky-700">Daily Manager</h1>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-sky-500 text-white rounded-xl" onClick={() => setOpenPage("settings")}>Settings</button>
          <button className="px-4 py-2 bg-white rounded-xl" onClick={() => setShowCover(true)}>Cover</button>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div className="flex flex-1 overflow-hidden">
        {/* MENU PANEL */}
        {openPage === 'menu' && (
          <div className="w-64 bg-white shadow-xl border-r border-sky-100 p-6 animate-slideIn-alt">
            <h2 className="text-xl font-bold mb-4 text-sky-700">Menu</h2>
            <div className="mt-2 mb-4 p-2 rounded-xl bg-sky-50 cursor-pointer" onClick={() => setOpenPage('personal')}>Personal Customization</div>
            <ul className="space-y-3 text-sky-700 font-semibold">
              <li className="cursor-pointer" onClick={() => setOpenPage('home')}>Home</li>
              <li className="cursor-pointer" onClick={() => setOpenPage('calendar')}>Calendar</li>
              <li className="cursor-pointer" onClick={() => setOpenPage('settings')}>Settings</li>
              <li className="cursor-pointer" onClick={() => setShowCover(true)}>Cover Page</li>
            </ul>
          </div>
        )}

        {/* MAIN CONTENT */}
        <main className="flex-1 p-6 overflow-y-auto">

          {/* PERSONAL PAGE */}
          {openPage === "personal" && (
            <div className="bg-white rounded-2xl shadow p-6 border border-sky-200 animate-fadeIn">
              <h2 className="text-3xl font-bold text-sky-700 mb-4" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto" }}>Personal Customization</h2>

              <div className="grid grid-cols-3 gap-6">
                <div className="p-4 rounded-2xl bg-sky-50 shadow-inner border border-sky-100">
                  <h3 className="text-lg font-semibold text-sky-700 mb-2">Theme</h3>
                  <p className="text-sm text-gray-600 mb-3">Choose your preferred color style.</p>
                  <button className="px-4 py-2 bg-sky-600 text-white rounded-xl w-full">Change Theme</button>
                </div>

                <div className="p-4 rounded-2xl bg-sky-50 shadow-inner border border-sky-100">
                  <h3 className="text-lg font-semibold text-sky-700 mb-2">Profile Card</h3>
                  <p className="text-sm text-gray-600 mb-3">Customize your name and avatar.</p>
                  <button className="px-4 py-2 bg-sky-600 text-white rounded-xl w-full">Edit Profile</button>
                </div>

                <div className="p-4 rounded-2xl bg-sky-50 shadow-inner border border-sky-100">
                  <h3 className="text-lg font-semibold text-sky-700 mb-2">Widgets</h3>
                  <p className="text-sm text-gray-600 mb-3">Enable or disable dashboard widgets.</p>
                  <button className="px-4 py-2 bg-sky-600 text-white rounded-xl w-full">Manage Widgets</button>
                </div>
              </div>
            </div>
          )}

          {/* HOME LAYOUT */}
          {openPage === "home" && (
            <div className="space-y-6">
              {/* Quick Stats Row */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-white rounded-2xl shadow border border-sky-100">
                  <h3 className="text-sm text-gray-500">Tasks</h3>
                  <p className="text-2xl font-bold text-sky-700">{tasksCount}</p>
                </div>
                <div className="p-4 bg-white rounded-2xl shadow border border-sky-100">
                  <h3 className="text-sm text-gray-500">Time Logged</h3>
                  <p className="text-2xl font-bold text-sky-700">{totalHours}h</p>
                </div>
                <div className="p-4 bg-white rounded-2xl shadow border border-sky-100">
                  <h3 className="text-sm text-gray-500">Upcoming</h3>
                  <p className="text-2xl font-bold text-sky-700">0</p>
                </div>
              </div>

              {/* Main two-column area */}
              <div className="grid grid-cols-3 gap-6">
                {/* Left: Tasks & Time Log stacked */}
                <div className="col-span-2 space-y-6">
                  <div className="bg-white rounded-2xl shadow p-4 border border-sky-100">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold">Tasks</h3>
                      <div className="flex gap-2">
                        <input value={taskText} onChange={(e) => setTaskText(e.target.value)} className="border px-3 py-2 rounded" placeholder="New task" />
                        <select value={taskPriority} onChange={(e) => setTaskPriority(e.target.value)} className="border px-2 py-2 rounded">
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                        </select>
                        <button onClick={addTask} className="px-3 py-2 bg-sky-500 text-white rounded">Add</button>
                      </div>
                    </div>
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-sky-50">
                          <th className="p-2 border">Task</th>
                          <th className="p-2 border">Status</th>
                          <th className="p-2 border">Priority</th>
                          <th className="p-2 border">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tasks.map(t => (
                          <tr key={t.id} className={t.status === "Done" ? "opacity-60" : ""}>
                            <td className="p-2 border">{t.text} — <span className="text-xs text-gray-500">{t.category ?? 'General'}</span></td>
                            <td className="p-2 border">{t.status}</td>
                            <td className="p-2 border">{t.priority}</td>
                            <td className="p-2 border flex gap-2">
                              <button onClick={() => toggleTaskStatus(t.id)} className="text-sm text-green-600 font-bold">✓</button>
                              <button onClick={() => deleteTask(t.id)} className="text-sm text-red-500">Delete</button>
                            </td>
                          </tr>
                        ))}
                        {tasks.length === 0 && (
                          <tr>
                            <td colSpan={4} className="p-4 text-center text-gray-500">No tasks yet — add one to get started.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="bg-white rounded-2xl shadow p-4 border border-sky-100">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold">Today Time Log (with Categories)</h3>
                      <div className="flex gap-2">
                        <input value={activity} onChange={(e) => setActivity(e.target.value)} className="border px-3 py-2 rounded" placeholder="Activity" />
                        <input value={duration} onChange={(e) => setDuration(e.target.value)} className="border px-3 py-2 rounded" placeholder="Duration (e.g. 1.5)" />
                        <button onClick={addTimeLog} className="px-3 py-2 bg-green-500 text-white rounded">Add</button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {timeLog.map(l => (
                        <div key={l.id} className="flex justify-between text-sm text-gray-700 p-2 border rounded">
                          <span>{l.activity} ({l.category ?? 'General'})</span>
                          <div className="flex gap-2 items-center">
                            <span>{l.duration}</span>
                            <button onClick={() => deleteTimeLog(l.id)} className="text-red-500 text-xs">Delete</button>
                          </div>
                        </div>
                      ))}
                      {timeLog.length === 0 && <div className="text-gray-500 text-sm">No time logged yet.</div>}
                    </div>
                  </div>
                </div>

                {/* Right: Mini Calendar + Details */}
                <div className="col-span-1 space-y-6">
                  <div className="bg-white rounded-2xl shadow p-4 border border-sky-100">
                    <h3 className="text-lg font-semibold mb-3">Mini Calendar</h3>
                    <div className="grid grid-cols-7 gap-1 text-center text-sm">
                      {['S','M','T','W','T','F','S'].map((d) => (
                        <div key={d} className="font-semibold text-sky-700">{d}</div>
                      ))}
                      {Array.from({ length: 28 }).map((_, i) => (
                        <div
                          key={i}
                          onClick={() => setSelectedDate(i+1)}
                          className={`h-8 flex items-center justify-center rounded bg-sky-50 cursor-pointer ${selectedDate===i+1? 'ring-2 ring-sky-400': ''}`}
                        >
                          {i+1}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow p-4 border border-sky-100">
                    <h3 className="text-lg font-semibold mb-2">Quick Details</h3>
                    <p className="text-sm text-gray-700">Set your daily goal and personal preferences in Settings.</p>
                    <p className="text-sm text-gray-700 mt-2">Selected date: {selectedDate ?? '—'}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {openPage === "calendar" && (
            <div className="bg-white rounded-2xl shadow p-4 border border-sky-200">
              <h2 className="text-2xl font-bold text-sky-700 mb-4">Calendar</h2>
              <div className="grid grid-cols-7 gap-1 text-center text-sm">
                {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => (
                  <div key={d} className="font-semibold text-sky-700">{d}</div>
                ))}
                {Array.from({ length: 31 }).map((_, i) => (
                  <div key={i} className="h-10 flex items-center justify-center rounded bg-sky-100 hover:bg-sky-200 cursor-pointer">
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          )}

          {openPage === "settings" && (
            <div className="bg-white rounded-2xl shadow p-6 border border-sky-200">
              <h2 className="text-2xl font-bold text-sky-700 mb-4">Settings</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="p-3 rounded-xl bg-sky-50">Theme Options</li>
                <li className="p-3 rounded-xl bg-sky-50">Notification Preferences</li>
                <li className="p-3 rounded-xl bg-sky-50">Account</li>
                <li className="p-3 rounded-xl bg-sky-50">Backup & Restore</li>
                <li className="p-3 rounded-xl bg-sky-50">Security</li>
              </ul>
            </div>
          )}

        {/* Toast */}
        {showToast && (
          <div className="fixed left-1/2 transform -translate-x-1/2 bottom-6 backdrop-blur-xl bg-white/40 text-sky-900 px-6 py-3 rounded-2xl shadow-xl text-lg font-semibold animate-bounce">
            {toastMsg}
          </div>
        )}
        </main>
      </div>
    </div>
  );
}
