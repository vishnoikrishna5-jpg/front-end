
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Expenses from "./pages/Expenses"
import Auth from "./pages/Auth"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <div className="p-4 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/expenses" element={<Expenses />} />
              <Route path="/auth" element={<Auth />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  )
}import { Link } from "react-router-dom"
import { FaChartPie, FaWallet } from "react-icons/fa"

export default function Sidebar() {
  return (
    <div className="w-64 bg-white dark:bg-gray-800 shadow-lg hidden md:block">
      <h1 className="text-xl font-bold p-4">💰 ExpenseApp</h1>
      <nav className="flex flex-col gap-2 p-4">
        <Link to="/" className="flex items-center gap-2 hover:text-blue-500">
          <FaChartPie /> Dashboard
        </Link>
        <Link to="/expenses" className="flex items-center gap-2 hover:text-blue-500">
          <FaWallet /> Expenses
        </Link>
      </nav>
    </div>
  )
}import { useState } from "react"

export default function Navbar() {
  const [dark, setDark] = useState(false)

  const toggleDark = () => {
    document.documentElement.classList.toggle("dark")
    setDark(!dark)
  }

  return (
    <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 shadow">
      <h2 className="font-semibold">Dashboard</h2>
      <button
        onClick={toggleDark}
        className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded"
      >
        {dark ? "☀️" : "🌙"}
      </button>
    </div>
  )
}import Card from "../components/Card"

export default function Dashboard() {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <Card title="Total Balance" value="₹25,000" />
      <Card title="Monthly Expense" value="₹12,000" />
      <Card title="Savings" value="₹13,000" />

      <div className="col-span-3 bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
        <h3 className="mb-2 font-semibold">Spending Overview</h3>
        <div className="h-64 flex items-center justify-center text-gray-400">
          Chart goes here
        </div>
      </div>
    </div>
  )
}import ExpenseTable from "../components/ExpenseTable"

export default function Expenses() {
  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">Expenses</h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          + Add Expense
        </button>
      </div>

      <ExpenseTable />
    </div>
  )
}export default function ExpenseTable() {
  const data = [
    { id: 1, title: "Food", amount: 200 },
    { id: 2, title: "Travel", amount: 500 },
  ]

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
      <input
        placeholder="Search..."
        className="mb-3 p-2 border rounded w-full"
      />

      <table className="w-full">
        <thead>
          <tr className="text-left border-b">
            <th>Title</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id} className="border-b">
              <td>{item.title}</td>
              <td>₹{item.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}export default function Card({ title, value }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
      <h4 className="text-gray-500">{title}</h4>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  )
}export default function Auth() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow w-80">
        <h2 className="text-xl mb-4">Login</h2>
        <input placeholder="Email" className="mb-2 p-2 border w-full" />
        <input placeholder="Password" type="password" className="mb-4 p-2 border w-full" />
        <button className="bg-blue-500 text-white w-full py-2 rounded">
          Login
        </button>
      </div>
    </div>
  )
}