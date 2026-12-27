export default function ProfileFooter() {
  return (
    <footer className="profile-footer">
      <p>© {new Date().getFullYear()} Max Lab <span>·</span> Shanghai Jiao Tong University</p>
      <a href="#/contact">Room A732, 800 Dongchuan Road, Shanghai</a>
    </footer>
  )
}
