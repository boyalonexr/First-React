export default function Info() {
  return (
    <header>
        <img src="src/assets/profile.png" alt="profile-pic" width="100%"/>

        <nav className="nav-links">
          <h1>Chidubem Victor</h1>
          <span>Frontend Developer</span>
          <a  href="https://github.com/boyalonexr">GitHub!!</a>
        </nav>

        <div className="btn"> 
          <a href="mailto:victorugwu9772@gmail.com">
            <div className="btn-1">
                <i className="fa-solid fa-envelope"></i>
                <button>Email</button>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/chidubem-victor-969443305" target="_blank">
            <div className="btn-2">
              <i class="fa-brands fa-linkedin"></i>
              <button>Linkedln</button>
            </div>
          </a>
        </div>
      </header>
  )
}