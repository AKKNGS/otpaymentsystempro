"use client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { clearStoredUser } from "@/lib/auth"

function Item({ href, label }) {
  const pathname = usePathname()
  return <Link href={href} className={pathname === href ? "active" : ""}>{label}</Link>
}

export default function AppShell({ children, user }) {
  const router = useRouter()
  function logout() {
    clearStoredUser()
    router.replace("/login")
  }
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">System Pro++</div>
        <div className="brand-sub">School Dashboard</div>
        <div className="nav">
          <Item href="/dashboard" label="Dashboard" />
          <Item href="/students" label="Students" />
          <Item href="/teachers" label="Teachers" />
          <Item href="/payments" label="Payments" />
          <Item href="/reports" label="Reports" />
        </div>
        <div className="card" style={{marginTop:28}}>
          <div><strong>Role:</strong> {user.role}</div>
          <div className="muted" style={{marginTop:8}}>{user.email}</div>
          <button className="btn btn-danger" style={{width:"100%",marginTop:16}} onClick={logout}>Logout</button>
        </div>
      </aside>
      <main className="content">{children}</main>
    </div>
  )
}
